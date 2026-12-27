// Runs the tracker on this Mac. Everything is saved in the data/ folder next to app/.
import http from 'node:http';
import { promises as fs, createReadStream } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHandler, fail, sendFile } from './core.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const PUBLIC = path.join(here, 'public');
const DATA = process.env.DATA_DIR || path.join(here, '..', 'data');
const FILES = path.join(DATA, 'files'), BACKUPS = path.join(DATA, 'backups'), STATE = path.join(DATA, 'state.json');
const PORT = +(process.env.PORT || 4321);
const PAGE = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png' };

await fs.mkdir(FILES, { recursive: true });
await fs.mkdir(BACKUPS, { recursive: true });

async function readState() {
  try { return JSON.parse(await fs.readFile(STATE, 'utf8')); }
  catch (e) { if (e.code === 'ENOENT') return { rev: 0, state: { topics: {}, log: [] } }; throw e; }
}
async function writeState({ rev, state }) {
  const old = await readState();
  if (old.rev !== rev) throw fail(409, 'Changed in another tab.');
  const d = new Date(), stamp = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  // First save of each day keeps a copy of how things were before it.
  if (old.rev) await fs.copyFile(STATE, path.join(BACKUPS, `state-${stamp}.json`), fs.constants.COPYFILE_EXCL).catch(e => { if (e.code !== 'EEXIST') throw e; });
  // Write to a temporary file, then swap, so a crash can never leave a half-written file.
  await fs.writeFile(STATE + '.tmp', JSON.stringify({ rev: rev + 1, state }, null, 1));
  await fs.rename(STATE + '.tmp', STATE);
  return rev + 1;
}
const openFile = async file => ({ size: (await fs.stat(file)).size, read: (start, end) => createReadStream(file, { start, end: Math.max(end, 0) }) });
let queue = Promise.resolve(); // one save at a time
const store = {
  async readState() { await queue; return readState(); },
  writeState(next) { const job = queue.then(() => writeState(next)); queue = job.catch(() => {}); return job; },
  saveFile: (name, data) => fs.writeFile(path.join(FILES, name), data, { flag: 'wx' }),
  openFile: name => openFile(path.join(FILES, name)),
};
// Only this computer's own tracker page may talk to this server.
const guard = req => { if (![`localhost:${PORT}`, `127.0.0.1:${PORT}`].includes(req.headers.host)) throw fail(403, 'Not allowed.'); };
async function page(req, res, p) {
  const file = path.join(PUBLIC, p === '/' ? 'index.html' : path.normalize(decodeURIComponent(p)));
  if (!file.startsWith(PUBLIC + path.sep) || !PAGE[path.extname(file)]) throw fail(404, 'Not found.');
  return sendFile(req, res, await openFile(file), PAGE[path.extname(file)], 'no-cache');
}

const server = http.createServer(createHandler({ store, guard, other: page }));
server.on('error', e => {
  if (e.code === 'EADDRINUSE') { console.log(`The tracker is already running at http://localhost:${PORT}`); process.exit(0); }
  throw e;
});
server.listen(PORT, '127.0.0.1', () => console.log(`System design journey: http://localhost:${PORT}\nSaving to: ${path.resolve(DATA)}\nKeep this window open while you study.`));
