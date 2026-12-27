// Copies the notes, images and recordings saved on this Mac to the online tracker. Nothing on the Mac is changed.
// Run: node scripts/move-online.mjs https://your-address.vercel.app
import { readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { gzipSync } from 'node:zlib';
import { isDeepStrictEqual } from 'node:util';

const stop = m => { console.error(m); process.exit(1); };
let site; try { site = new URL(process.argv[2]).origin; } catch { stop('Add your address, like: node scripts/move-online.mjs https://your-address.vercel.app'); }
if (!site.startsWith('https://') && !/^http:\/\/localhost(:|$)/.test(site)) stop('The address must start with https://');
const DATA = process.env.DATA_DIR || path.join(import.meta.dirname, '..', 'data');
const TYPE = { '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.gif': 'image/gif', '.webm': 'audio/webm', '.m4a': 'audio/mp4', '.ogg': 'audio/ogg' };

async function askPassword() {
  if (!process.stdin.isTTY) return readFileSync(0, 'utf8').replace(/\r?\n$/, '');
  process.stdout.write('Tracker password (hidden while you type): ');
  process.stdin.setRawMode(true); process.stdin.setEncoding('utf8');
  let s = '';
  for await (const part of process.stdin) for (const c of part) {
    if (c === '\r' || c === '\n') { process.stdin.setRawMode(false); process.stdin.pause(); console.log(); return s; }
    if (c === '\u0003') { process.stdin.setRawMode(false); process.exit(1); }
    s = c === '\u007f' ? s.slice(0, -1) : s + c;
  }
  return s;
}
const local = JSON.parse(readFileSync(path.join(DATA, 'state.json'), 'utf8')).state;
const files = readdirSync(path.join(DATA, 'files')).filter(n => TYPE[path.extname(n)]);
const password = await askPassword();
let cookie = '';
const call = (p, o = {}) => fetch(site + p, { ...o, redirect: 'error', headers: { 'x-tracker': '1', cookie, ...o.headers } });
const problem = async r => (await r.json().catch(() => ({}))).error || 'error ' + r.status;

const login = await call('/api/login', { method: 'POST', body: JSON.stringify({ password }) });
if (!login.ok) stop('Could not log in: ' + await problem(login));
cookie = login.headers.get('set-cookie').split(';')[0];
const before = await (await call('/api/state')).json();
if (before.rev !== 0) stop('The online tracker already has saved data, so nothing was copied.');

for (const name of files) {
  const data = readFileSync(path.join(DATA, 'files', name));
  const matches = async () => { const r = await call('/files/' + name); return r.ok && data.equals(Buffer.from(await r.arrayBuffer())); };
  if (await matches()) continue; // copied by an earlier run
  if (data.length > 4.4e6) stop(`${name} is over 4.4 MB, which is too large to send. Notes were not copied yet.`);
  const r = await call('/api/files?name=' + name, { method: 'POST', body: data, headers: { 'content-type': TYPE[path.extname(name)] } });
  if (!r.ok) stop(`Could not copy ${name}: ${await problem(r)}`);
  if (!await matches()) stop(`${name} did not arrive correctly. Notes were not copied yet.`);
}
const put = await call('/api/state', { method: 'PUT', body: gzipSync(JSON.stringify({ rev: 0, state: local })) });
if (!put.ok) stop('Could not copy your notes: ' + await problem(put));
if (!isDeepStrictEqual((await (await call('/api/state')).json()).state, local)) stop('The online notes do not match this Mac. Your Mac copy is safe.');
console.log(`Done. Copied and checked ${Object.keys(local.topics).length} topics with saved data and ${files.length} files. From now on, use ${site}`);
