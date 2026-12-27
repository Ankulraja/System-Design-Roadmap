// The tracker's API. The Mac version (server.mjs) and the online version (online.mjs) both use this,
// and each passes in its own `store` (where data is kept) and `guard` (who may use it).
import { randomUUID } from 'node:crypto';
import { lookup } from 'node:dns/promises';
import { BlockList, isIPv6 } from 'node:net';
import { promisify } from 'node:util';
import { gzip, gunzip } from 'node:zlib';

const MEDIA = { 'image/png': '.png', 'image/jpeg': '.jpg', 'image/webp': '.webp', 'image/gif': '.gif', 'audio/webm': '.webm', 'audio/mp4': '.m4a', 'audio/ogg': '.ogg' };
const MEDIA_TYPE = Object.fromEntries(Object.entries(MEDIA).map(([type, ext]) => [ext, type]));
const LIMIT = 200 * 1024 * 1024, FILE = /^[0-9a-f-]{36}(\.[a-z0-9]+)$/;
const zip = promisify(gzip), unzip = promisify(gunzip);

export const fail = (code, message) => Object.assign(new Error(message), { code });
export async function json(req, res, code, value) {
  let out = Buffer.from(JSON.stringify(value));
  const head = { 'content-type': 'application/json', 'cache-control': 'no-store' };
  if (out.length > 2000 && /\bgzip\b/.test(req.headers['accept-encoding'] || '')) { out = await zip(out); head['content-encoding'] = 'gzip'; }
  res.writeHead(code, head); res.end(out);
}
export async function body(req) {
  const parts = []; let size = 0;
  for await (const part of req) { size += part.length; if (size > LIMIT) throw fail(413, 'That file is too large (limit 200 MB).'); parts.push(part); }
  return Buffer.concat(parts);
}
export async function bodyJson(req) {
  try {
    let b = await body(req);
    if (b[0] === 0x1f && b[1] === 0x8b) b = await unzip(b, { maxOutputLength: LIMIT }); // notes are sent zipped
    return JSON.parse(b);
  } catch (e) { throw Number.isInteger(e.code) ? e : fail(400, 'Not valid data.'); }
}
// Copies an image from a public website, so it stays after the original link expires.
const PRIVATE = new BlockList();
for (const [ip, bits] of [['0.0.0.0', 8], ['10.0.0.0', 8], ['100.64.0.0', 10], ['127.0.0.0', 8], ['169.254.0.0', 16], ['172.16.0.0', 12], ['192.0.0.0', 24], ['192.168.0.0', 16], ['198.18.0.0', 15], ['224.0.0.0', 3]]) PRIVATE.addSubnet(ip, bits, 'ipv4');
for (const [ip, bits] of [['::', 128], ['::1', 128], ['fc00::', 7], ['fe80::', 10], ['ff00::', 8], ['64:ff9b::', 96]]) PRIVATE.addSubnet(ip, bits, 'ipv6');
async function copyImage(address) {
  for (let hop = 0; hop < 4; hop++) {
    let url; try { url = new URL(address); } catch { throw fail(400, 'Not a web address.'); }
    if (url.protocol !== 'https:') throw fail(400, 'Only https images can be copied.');
    const ips = await lookup(url.hostname.replace(/^\[|\]$/g, ''), { all: true }).catch(() => { throw fail(404, 'Image not found.'); });
    if (ips.some(({ address: ip }) => PRIVATE.check(ip.replace(/^::ffff:(?=\d+\.)/i, ''), isIPv6(ip.replace(/^::ffff:(?=\d+\.)/i, '')) ? 'ipv6' : 'ipv4'))) throw fail(400, 'Only public images can be copied.');
    const r = await fetch(url, { redirect: 'manual', signal: AbortSignal.timeout(15000) }).catch(() => { throw fail(404, 'Image could not be downloaded.'); });
    if (r.status >= 300 && r.status < 400 && r.headers.get('location')) { address = new URL(r.headers.get('location'), url).href; continue; }
    const ext = MEDIA[(r.headers.get('content-type') || '').split(';')[0]];
    if (!r.ok || !ext || !r.headers.get('content-type').startsWith('image/')) throw fail(404, 'Image could not be downloaded.');
    const parts = []; let size = 0;
    for await (const part of r.body) { size += part.length; if (size > 25 * 1024 * 1024) throw fail(413, 'Image is too large.'); parts.push(part); }
    return { ext, data: Buffer.concat(parts) };
  }
  throw fail(404, 'Image could not be downloaded.');
}

// Sends a saved file. Audio players ask for parts of it, so ranges are supported.
export function sendFile(req, res, { size, read }, type, cache) {
  const head = { 'content-type': type, 'x-content-type-options': 'nosniff', 'cache-control': cache, 'accept-ranges': 'bytes' };
  const m = /^bytes=(\d+)-(\d*)$/.exec(req.headers.range || '');
  if (m && +m[1] < size) {
    const start = +m[1], end = m[2] ? Math.min(+m[2], size - 1) : size - 1;
    res.writeHead(206, { ...head, 'content-range': `bytes ${start}-${end}/${size}`, 'content-length': end - start + 1 });
    return read(start, end).pipe(res);
  }
  res.writeHead(200, { ...head, 'content-length': size });
  read(0, size - 1).pipe(res);
}

// store: readState(), writeState({rev, state}) -> new rev, saveFile(name, data, type), openFile(name) -> {size, read(start, end)}
// guard(req, url, res): throws if not allowed; returns true if it already answered. info: extra facts for the page.
export function createHandler({ store, guard, info = {}, other }) {
  async function handle(req, res) {
    const url = new URL(req.url, 'http://tracker'), p = url.pathname, is = (method, path) => req.method === method && p === path;
    if (!['GET', 'HEAD'].includes(req.method) && req.headers['x-tracker'] !== '1') throw fail(403, 'Not allowed.');
    if (await guard(req, url, res)) return;

    if (is('GET', '/api/state')) return json(req, res, 200, { ...await store.readState(), ...info });
    if (is('PUT', '/api/state')) {
      const next = await bodyJson(req), { rev, state } = next || {};
      if (!Number.isInteger(rev) || !state || typeof state.topics !== 'object' || !state.topics || !Array.isArray(state.log)) throw fail(400, 'Not valid tracker data.');
      return json(req, res, 200, { rev: await store.writeState({ rev, state }) });
    }
    if (is('POST', '/api/files')) {
      const type = (req.headers['content-type'] || '').split(';')[0], ext = MEDIA[type];
      if (!ext) throw fail(415, 'Use a PNG, JPG, WebP or GIF image.');
      const name = url.searchParams.get('name') || randomUUID() + ext; // a name is given only when moving saved files
      if (FILE.exec(name)?.[1] !== ext) throw fail(400, 'Not a valid file name.');
      await store.saveFile(name, await body(req), type);
      return json(req, res, 200, { name });
    }
    if (is('POST', '/api/copy-image')) {
      const { ext, data } = await copyImage((await bodyJson(req)).url), name = randomUUID() + ext;
      await store.saveFile(name, data, MEDIA_TYPE[ext]);
      return json(req, res, 200, { name });
    }
    if (is('GET', '/api/youtube-title')) {
      const r = await fetch('https://www.youtube.com/oembed?format=json&url=' + encodeURIComponent(url.searchParams.get('url') || ''), { signal: AbortSignal.timeout(6000) });
      if (!r.ok) throw fail(404, 'No title found.');
      const v = await r.json();
      return json(req, res, 200, { title: [v.title, v.author_name].filter(Boolean).join(', by ') });
    }
    if (req.method !== 'GET') throw fail(405, 'Not allowed.');
    if (p.startsWith('/files/')) {
      const name = p.slice(7), ext = FILE.exec(name)?.[1];
      if (!ext) throw fail(404, 'Not found.');
      return sendFile(req, res, await store.openFile(name), MEDIA_TYPE[ext] || 'application/octet-stream', 'private, max-age=31536000, immutable');
    }
    if (other) return other(req, res, p);
    throw fail(404, 'Not found.');
  }
  return (req, res) => handle(req, res).catch(e => {
    const code = Number.isInteger(e.code) ? e.code : e.code === 'ENOENT' ? 404 : 500;
    if (code === 500) console.error(e);
    if (!res.headersSent) return json(req, res, code, { error: code === 500 ? 'Something went wrong on the server.' : e.message });
  });
}
