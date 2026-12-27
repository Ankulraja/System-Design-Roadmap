// The online version: notes in Postgres, images and recordings in private file storage, one password login.
import { createHash, createHmac, timingSafeEqual } from 'node:crypto';
import { Readable } from 'node:stream';
import { createHandler, fail, json, bodyJson } from './core.mjs';

const DAYS = 30, TRIES = 5, COOKIE = '__Host-tracker';
const same = (a, b) => timingSafeEqual(createHash('sha256').update(a).digest(), createHash('sha256').update(b).digest());

// query(sql, params) -> rows. blob: { put, get } from @vercel/blob.
export function createOnline({ query, blob, password = '', secret = '' }) {
  let setup;
  const db = async (sql, params) => {
    setup ||= (async () => {
      await query('CREATE TABLE IF NOT EXISTS tracker (id int PRIMARY KEY, rev int NOT NULL, state text NOT NULL)');
      await query('CREATE TABLE IF NOT EXISTS tracker_backups (day date PRIMARY KEY, rev int NOT NULL, state text NOT NULL)');
      await query('CREATE TABLE IF NOT EXISTS login_tries (ip text NOT NULL, at timestamptz NOT NULL DEFAULT now())');
    })().catch(e => { setup = null; throw e; });
    await setup; return query(sql, params);
  };

  // Turns a file storage problem into a message that says what to fix. Only a logged-in person sees it.
  const files = job => job.catch(e => {
    console.error(e); const m = String(e?.message || e);
    if (/credentials|storeId|BLOB_STORE_ID/i.test(m)) throw fail(503, 'File storage is not connected. In Vercel, open Storage, connect a private Blob store to this project, then redeploy.');
    if (/public (store|access)|private (store|access)/i.test(m)) throw fail(503, 'The Blob store is public. Create a new one with Private access, connect it to this project, then redeploy.');
    throw fail(502, 'File storage error: ' + m.replace(/^Vercel Blob: /, '').slice(0, 300));
  });
  const store = {
    async readState() {
      const [r] = await db('SELECT rev, state FROM tracker WHERE id = 1');
      return r ? { rev: r.rev, state: JSON.parse(r.state) } : { rev: 0, state: { topics: {}, log: [] } };
    },
    async writeState({ rev, state }) {
      const text = JSON.stringify(state);
      // The first save of each day keeps a copy of how things were before it (last 14 days with changes).
      const rows = rev === 0
        ? await db('INSERT INTO tracker (id, rev, state) VALUES (1, 1, $1) ON CONFLICT DO NOTHING RETURNING rev', [text])
        : await db(`WITH old AS (INSERT INTO tracker_backups SELECT (now() AT TIME ZONE 'Asia/Kolkata')::date, rev, state FROM tracker WHERE id = 1 AND rev = $1 ON CONFLICT DO NOTHING)
            UPDATE tracker SET rev = rev + 1, state = $2 WHERE id = 1 AND rev = $1 RETURNING rev`, [rev, text]);
      if (!rows.length) throw fail(409, 'Changed in another tab.');
      await db('DELETE FROM tracker_backups WHERE day NOT IN (SELECT day FROM tracker_backups ORDER BY day DESC LIMIT 14)').catch(e => console.error(e));
      return rows[0].rev;
    },
    saveFile: (name, data, type) => files(blob.put('files/' + name, data, { access: 'private', contentType: type, addRandomSuffix: false, allowOverwrite: false })),
    async openFile(name) {
      const r = await files(blob.get('files/' + name, { access: 'private' }));
      if (r?.statusCode !== 200) throw fail(404, 'Not found.');
      const data = Buffer.from(await new Response(r.stream).arrayBuffer());
      return { size: data.length, read: (start, end) => Readable.from([data.subarray(start, end + 1)]) };
    },
  };

  // The cookie holds only its end time and a signature. Changing the password logs out every device.
  const sign = until => createHmac('sha256', createHmac('sha256', secret).update(password).digest()).update(String(until)).digest('hex');
  const cookie = (value, age) => `${COOKIE}=${value}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${age}`;
  function loggedIn(req) {
    const m = new RegExp(`(?:^|; )${COOKIE}=(\\d+)\\.([0-9a-f]{64})(?:;|$)`).exec(req.headers.cookie || '');
    return !!m && +m[1] > Date.now() && same(m[2], sign(m[1]));
  }
  async function guard(req, url, res) {
    if (password.length < 12 || secret.length < 32) throw fail(503, 'Setup is not finished: APP_PASSWORD needs 12 or more characters and SESSION_SECRET 32 or more.');
    if (req.method === 'POST' && url.pathname === '/api/login') {
      const given = String((await bodyJson(req))?.password ?? ''), ip = String(req.headers['x-real-ip'] || 'unknown');
      await db("DELETE FROM login_tries WHERE at < now() - interval '15 minutes'");
      await db('INSERT INTO login_tries (ip) VALUES ($1)', [ip]);
      const [{ n }] = await db('SELECT count(*)::int AS n FROM login_tries WHERE ip = $1', [ip]);
      if (n > TRIES) throw fail(429, 'Too many tries. Wait 15 minutes and try again.');
      if (!same(given, password)) throw fail(401, 'Wrong password.');
      await db('DELETE FROM login_tries WHERE ip = $1', [ip]);
      const until = Date.now() + DAYS * 864e5;
      res.setHeader('set-cookie', cookie(`${until}.${sign(until)}`, DAYS * 86400));
      await json(req, res, 200, { ok: true }); return true;
    }
    if (req.method === 'POST' && url.pathname === '/api/logout') { res.setHeader('set-cookie', cookie('', 0)); await json(req, res, 200, { ok: true }); return true; }
    if (!loggedIn(req)) throw fail(401, 'Please log in.');
  }
  // Vercel refuses requests over 4.5 MB, so the page keeps each file under `limit`.
  return createHandler({ store, guard, info: { online: true, limit: 4e6 } });
}
