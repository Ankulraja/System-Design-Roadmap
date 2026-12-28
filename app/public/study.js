// Topic page (links, content sections, voice explanations), library, saving, and login.
const uid = () => crypto.randomUUID();
const HEAD = { 'x-tracker': '1' };

/* ---------- saving ---------- */
let rev = 0, dirty = false, saving = false, stuck = false, timer, online = false, limit = Infinity;
const stat = (text, bad) => { $('#stat').textContent = text; $('#stat').className = bad ? 'bad' : 'soft'; };
function save() {
  if (demo || stuck) return;
  dirty = true; stat('Saving'); clearTimeout(timer); timer = setTimeout(flush, 400);
}
// Notes are sent zipped, so a long journey still fits in one request.
const zipped = v => new Response(new Blob([JSON.stringify(v)]).stream().pipeThrough(new CompressionStream('gzip'))).blob();
async function flush() {
  if (saving || !dirty || stuck || locked) return;
  saving = true; dirty = false; clearTimeout(timer);
  let wait = 0;
  try {
    const r = await fetch('/api/state', { method: 'PUT', headers: { ...HEAD, 'content-type': 'application/json' }, body: await zipped({ rev, state: S }) });
    if (r.status === 401) { dirty = locked = true; stat('Not saved yet: log in again', true); return askLogin(); }
    if (r.status === 409) { stuck = dirty = true; stat('Not saved: changed in another tab. Copy your last edit, then reload.', true); return; }
    if (!r.ok) throw 0;
    rev = (await r.json()).rev;
    if (!dirty) stat('Saved');
  } catch { dirty = true; wait = 3000; stat((online ? 'Not saved. Check your internet. Retrying' : 'Not saved. Is the tracker window still open? Retrying'), true); }
  finally { saving = false; if (dirty && !stuck && !locked) timer = setTimeout(flush, wait); }
}
async function load() {
  const r = await fetch('/api/state', { cache: 'no-store' });
  if (r.status === 401) { online = locked = true; askLogin(); }
  if (!r.ok) throw 0;
  const x = await r.json(); online = !!x.online; limit = x.limit || Infinity; $('#logout').hidden = !online; return x;
}
// Login (online version only). Edits not saved yet stay on the page and are saved after logging in.
let locked = false, ready = false;
function askLogin() { const d = $('#login'); if (!d.open) { d.showModal(); $('#pw').focus(); } }
$('#login').addEventListener('close', () => { if (locked) askLogin(); }); // Escape must not skip the login
$('#login form').addEventListener('submit', async e => {
  e.preventDefault(); e.stopPropagation(); const b = $('#login button'); b.disabled = true; $('#pwerr').textContent = '';
  try {
    const r = await fetch('/api/login', { method: 'POST', headers: { ...HEAD, 'content-type': 'application/json' }, body: JSON.stringify({ password: $('#pw').value }) });
    if (!r.ok) throw Error((await r.json()).error);
    $('#pw').value = ''; locked = false; $('#login').close();
    if (!ready) start(); else if (dirty) flush();
  } catch (x) { $('#pwerr').textContent = x instanceof TypeError ? 'Could not connect. Check your internet.' : x.message; $('#pw').select(); }
  b.disabled = false;
});
$('#logout').addEventListener('click', async () => {
  if (dirty || saving || rec || unsaved.length) return toast('Wait until everything is saved, then log out.');
  try { if ((await fetch('/api/logout', { method: 'POST', headers: HEAD })).ok) return location.reload(); } catch {}
  toast('Could not log out. Check your internet.');
});
addEventListener('beforeunload', e => { if (dirty || saving || rec || unsaved.length) e.preventDefault(); });
addEventListener('focus', async () => { // pick up changes made in another tab
  if (demo || dirty || saving || rec) return;
  try { const x = await load(); if (x.rev !== rev && !dirty && !saving && !rec) { S = migrate(x.state); rev = x.rev; keep(render); } } catch {}
});
async function upload(blob) {
  if (demo) throw Error('This is the sample. Go back to your journey to add files.');
  if (blob.size > limit && blob.type.startsWith('image/')) blob = await shrink(blob);
  if (blob.size > limit) throw Error('That file is too large.');
  let r;
  try { r = await fetch('/api/files', { method: 'POST', headers: { ...HEAD, 'content-type': blob.type }, body: blob }); }
  catch { throw Error('Could not save the file. Check ' + (online ? 'your internet.' : 'that the tracker window is still open.')); }
  if (r.status === 401) { locked = true; askLogin(); }
  const x = await r.json(); if (!r.ok) throw Error(x.error); return x.name;
}
// Makes a large picture small enough to send.
async function shrink(blob) {
  const img = await createImageBitmap(blob).catch(() => { throw Error('That picture could not be read.'); });
  for (let k = Math.min(1, 3000 / Math.max(img.width, img.height)); k > 0.1; k *= 0.7) {
    const c = document.createElement('canvas'); c.width = img.width * k; c.height = img.height * k;
    const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.drawImage(img, 0, 0, c.width, c.height);
    const out = await new Promise(ok => c.toBlob(ok, 'image/jpeg', 0.88)); if (out && out.size <= limit) return out;
  }
  throw Error('That picture is too large.');
}

/* ---------- data ---------- */
const FIXED = () => [
  { id: 'short', kind: 'short', title: 'Short descriptions', items: [] },
  { id: 'detail', kind: 'blocks', title: 'Detailed explanation', items: [] },
  { id: 'example', kind: 'blocks', title: 'Examples', items: [] },
  { id: 'qa', kind: 'qa', title: 'Most asked interview questions', items: [] }];
const HINT = {
  short: 'Two or three lines each. Add as many as you like.',
  detail: 'Paste anything here: text, images, tables, graphs, or a whole ChatGPT or Claude chat.',
  example: 'Real systems, numbers, or a small design that uses this idea.',
  qa: 'Answers stay hidden until you click, so you can test yourself.' };
const study = id => (S.topics[id] ||= {}).study ||= { links: [], sections: FIXED(), recs: [] };
const peek = t => S.topics[t.id]?.study;
const savedCount = t => { const s = peek(t); return s ? s.links.length + s.recs.length + s.sections.reduce((n, x) => n + x.items.length, 0) : 0; };
const editing = new Set();
const here = () => study(route().id);
const find = (sid, iid) => { const s = here(); const l = sid === 'links' ? s.links : sid === 'recs' ? s.recs : s.sections.find(x => x.id === sid).items; return { l, i: l.findIndex(x => x.id === iid) }; };
const keep = fn => { const y = scrollY; fn(); scrollTo(0, y); };
const redraw = focus => keep(() => { const open = [...document.querySelectorAll('details[open][id]')].map(e => e.id); render(); open.forEach(i => { const e = document.getElementById(i); if (e) e.open = true; }); if (focus) document.getElementById(focus)?.focus(); });

let toastTimer;
function toast(text, undo) {
  const t = $('#toast'); t.textContent = text; t.hidden = false; clearTimeout(toastTimer);
  if (undo) { const b = document.createElement('button'); b.textContent = 'Undo'; b.onclick = () => { t.hidden = true; undo(); }; t.append(b); }
  toastTimer = setTimeout(() => { t.hidden = true; }, 4000);
}
function removeWithUndo(l, i, text) {
  const [x] = l.splice(i, 1); save(); redraw();
  toast(text, () => { l.splice(Math.min(i, l.length), 0, x); save(); redraw(); });
}

// Moves notes and progress saved under the old, longer topic list to the new topics.
function migrate(state) {
  for (const [old, to] of Object.entries(window.MOVED)) {
    const a = state.topics[old]; if (!a) continue;
    delete state.topics[old]; const b = state.topics[to];
    if (!b) { state.topics[to] = a; continue; }
    if (a.study) {
      if (!b.study) b.study = a.study;
      else {
        b.study.links.push(...a.study.links); b.study.recs.push(...a.study.recs);
        for (const s of a.study.sections) { const same = b.study.sections.find(x => x.id === s.id); if (same) same.items.push(...s.items); else b.study.sections.push(s); }
      }
    }
    if (a.m?.every(Boolean)) b.m = a.m;
    if (a.due && (!b.due || a.due < b.due)) { b.due = a.due; b.r = a.r; }
  }
  state.log.forEach(e => { if (window.MOVED[e.id]) e.id = window.MOVED[e.id]; });
  return state;
}

/* ---------- drawing ---------- */
DOMPurify.addHook('afterSanitizeAttributes', n => { if (n.tagName === 'A') { n.target = '_blank'; n.rel = 'noopener noreferrer'; } });
const md = s => DOMPurify.sanitize(marked.parse(s || '', { breaks: true, gfm: true }), { FORBID_TAGS: ['img', 'style', 'form', 'input', 'button', 'textarea', 'select', 'svg', 'video', 'audio'], FORBID_ATTR: ['style', 'id', 'class', 'name'], ALLOW_DATA_ATTR: false });
const safeUrl = s => { try { const u = new URL(/^[a-z][a-z0-9+.-]*:/i.test(s) ? s : 'https://' + s); return /^https?:$/.test(u.protocol) && u.hostname.includes('.') ? u.href : ''; } catch { return ''; } };
const source = u => { try { const h = new URL(u).hostname.replace(/^www\.|^m\./, ''); return /(^|\.)youtube\.com$|^youtu\.be$/.test(h) ? 'YouTube' : /(^|\.)chatgpt\.com$|^chat\.openai\.com$/.test(h) ? 'ChatGPT chat' : /(^|\.)claude\.ai$/.test(h) ? 'Claude chat' : /(^|\.)notion\.(so|site|com)$/.test(h) ? 'Notion' : /(^|\.)github\.com$/.test(h) ? 'GitHub' : /(^|\.)medium\.com$/.test(h) ? 'Medium' : h; } catch { return ''; } };
const fileUrl = n => '/files/' + encodeURIComponent(n);
const PEN = 'M4 20h4L19 9l-4-4L4 16zM13 7l4 4', BIN = 'M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13';
const ACT_ICON = { up: 'M12 19V5M6 11l6-6 6 6', down: 'M12 5v14M6 13l6 6 6-6', edit: PEN, rename: PEN, del: BIN, delsec: BIN };
const iconBtn = (label, d, attrs, cls = '') => `<button class="ib ${cls}" ${attrs} aria-label="${label}" title="${label}"><svg class="lg ln" viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg></button>`;
const act = (a, label, sid, iid, cls = '') => { const at = `data-act="${a}" data-s="${esc(sid)}" data-i="${esc(iid)}"`; return ACT_ICON[a] ? iconBtn(label, ACT_ICON[a], at, cls) : `<button class="sm ${cls}" ${at}>${label}</button>`; };
const area = (sid, x, field, ph, rows, max) => `<textarea id="${field}-${esc(x.id)}" data-f="${field}" data-s="${esc(sid)}" data-i="${esc(x.id)}" rows="${rows}" placeholder="${ph}" aria-label="${ph}"${max ? ` maxlength="${max}"` : ''}>${esc(x[field])}</textarea>`;
const PH = { text: 'Write your explanation', chat: 'Paste the ChatGPT or Claude answer here', diagram: 'Paste Mermaid code, for example: flowchart LR; Client --> LoadBalancer --> Server' };

// Site logos (from Simple Icons)
const LOGO = {
  'YouTube': ['#ff0033', 'M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z'],
  'ChatGPT chat': ['currentColor', 'M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z'],
  'Claude chat': ['#d97757', 'm4.7144 15.9555 4.7174-2.6471.079-.2307-.079-.1275h-.2307l-.7893-.0486-2.6956-.0729-2.3375-.0971-2.2646-.1214-.5707-.1215-.5343-.7042.0546-.3522.4797-.3218.686.0608 1.5179.1032 2.2767.1578 1.6514.0972 2.4468.255h.3886l.0546-.1579-.1336-.0971-.1032-.0972L6.973 9.8356l-2.55-1.6879-1.3356-.9714-.7225-.4918-.3643-.4614-.1578-1.0078.6557-.7225.8803.0607.2246.0607.8925.686 1.9064 1.4754 2.4893 1.8336.3643.3035.1457-.1032.0182-.0728-.164-.2733-1.3539-2.4467-1.445-2.4893-.6435-1.032-.17-.6194c-.0607-.255-.1032-.4674-.1032-.7285L6.287.1335 6.6997 0l.9957.1336.419.3642.6192 1.4147 1.0018 2.2282 1.5543 3.0296.4553.8985.2429.8318.091.255h.1579v-.1457l.1275-1.706.2368-2.0947.2307-2.6957.0789-.7589.3764-.9107.7468-.4918.5828.2793.4797.686-.0668.4433-.2853 1.8517-.5586 2.9021-.3643 1.9429h.2125l.2429-.2429.9835-1.3053 1.6514-2.0643.7286-.8196.85-.9046.5464-.4311h1.0321l.759 1.1293-.34 1.1657-1.0625 1.3478-.8804 1.1414-1.2628 1.7-.7893 1.36.0729.1093.1882-.0183 2.8535-.607 1.5421-.2794 1.8396-.3157.8318.3886.091.3946-.3278.8075-1.967.4857-2.3072.4614-3.4364.8136-.0425.0304.0486.0607 1.5482.1457.6618.0364h1.621l3.0175.2247.7892.522.4736.6376-.079.4857-1.2142.6193-1.6393-.3886-3.825-.9107-1.3113-.3279h-.1822v.1093l1.0929 1.0686 2.0035 1.8092 2.5075 2.3314.1275.5768-.3218.4554-.34-.0486-2.2039-1.6575-.85-.7468-1.9246-1.621h-.1275v.17l.4432.6496 2.3436 3.5214.1214 1.0807-.17.3521-.6071.2125-.6679-.1214-1.3721-1.9246L14.38 17.959l-1.1414-1.9428-.1397.079-.674 7.2552-.3156.3703-.7286.2793-.6071-.4614-.3218-.7468.3218-1.4753.3886-1.9246.3157-1.53.2853-1.9004.17-.6314-.0121-.0425-.1397.0182-1.4328 1.9672-2.1796 2.9446-1.7243 1.8456-.4128.164-.7164-.3704.0667-.6618.4008-.5889 2.386-3.0357 1.4389-1.882.929-1.0868-.0062-.1579h-.0546l-6.3385 4.1164-1.1293.1457-.4857-.4554.0608-.7467.2307-.2429 1.9064-1.3114Z'],
  'Notion': ['currentColor', 'M4.459 4.208c.746.606 1.026.56 2.428.466l13.215-.793c.28 0 .047-.28-.046-.326L17.86 1.968c-.42-.326-.981-.7-2.055-.607L3.01 2.295c-.466.046-.56.28-.374.466zm.793 3.08v13.904c0 .747.373 1.027 1.214.98l14.523-.84c.841-.046.935-.56.935-1.167V6.354c0-.606-.233-.933-.748-.887l-15.177.887c-.56.047-.747.327-.747.933zm14.337.745c.093.42 0 .84-.42.888l-.7.14v10.264c-.608.327-1.168.514-1.635.514-.748 0-.935-.234-1.495-.933l-4.577-7.186v6.952L12.21 19s0 .84-1.168.84l-3.222.186c-.093-.186 0-.653.327-.746l.84-.233V9.854L7.822 9.76c-.094-.42.14-1.026.793-1.073l3.456-.233 4.764 7.279v-6.44l-1.215-.139c-.093-.514.28-.887.747-.933zM1.936 1.035l13.31-.98c1.634-.14 2.055-.047 3.082.7l4.249 2.986c.7.513.934.653.934 1.213v16.378c0 1.026-.373 1.634-1.68 1.726l-15.458.934c-.98.047-1.448-.093-1.962-.747l-3.129-4.06c-.56-.747-.793-1.306-.793-1.96V2.667c0-.839.374-1.54 1.447-1.632z'],
  'GitHub': ['currentColor', 'M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12'],
  'Medium': ['currentColor', 'M4.21 0A4.201 4.201 0 0 0 0 4.21v15.58A4.201 4.201 0 0 0 4.21 24h15.58A4.201 4.201 0 0 0 24 19.79v-1.093c-.137.013-.278.02-.422.02-2.577 0-4.027-2.146-4.09-4.832a7.592 7.592 0 0 1 .022-.708c.093-1.186.475-2.241 1.105-3.022a3.885 3.885 0 0 1 1.395-1.1c.468-.237 1.127-.367 1.664-.367h.023c.101 0 .202.004.303.01V4.211A4.201 4.201 0 0 0 19.79 0Zm.198 5.583h4.165l3.588 8.435 3.59-8.435h3.864v.146l-.019.004c-.705.16-1.063.397-1.063 1.254h-.003l.003 10.274c.06.676.424.885 1.063 1.03l.02.004v.145h-4.923v-.145l.019-.005c.639-.144.994-.353 1.054-1.03V7.267l-4.745 11.15h-.261L6.15 7.569v9.445c0 .857.358 1.094 1.063 1.253l.02.004v.147H4.405v-.147l.019-.004c.705-.16 1.065-.397 1.065-1.253V6.987c0-.857-.358-1.094-1.064-1.254l-.018-.004zm19.25 3.668c-1.086.023-1.733 1.323-1.813 3.124H24V9.298a1.378 1.378 0 0 0-.342-.047Zm-1.862 3.632c-.1 1.756.86 3.239 2.204 3.634v-3.634z'],
};
const logo = k => LOGO[k] ? `<svg class="lg" viewBox="0 0 24 24" role="img" aria-label="${k}"><title>${k}</title><path fill="${LOGO[k][0]}" d="${LOGO[k][1]}"/></svg>`
  : `<svg class="lg ln" viewBox="0 0 24 24" role="img" aria-label="${esc(k)}"><title>${esc(k)}</title><path d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3c5 5 5 13 0 18M12 3c-5 5-5 13 0 18"/></svg>`;
function linkItem(x) {
  const ed = editing.has(x.id), url = safeUrl(x.url);
  return `<div class="it li">${logo(source(url))}<div><a href="${esc(url)}" target="_blank" rel="noopener noreferrer" title="Added ${esc(nice(x.d))}">${esc(x.title || x.url)}</a>
  ${ed ? `<label for="title-${esc(x.id)}">Title</label><input id="title-${esc(x.id)}" data-f="title" data-s="links" data-i="${esc(x.id)}" value="${esc(x.title)}"><label for="text-${esc(x.id)}">Key points, in case this link stops working</label>${area('links', x, 'text', 'What did it teach you?', 4)}${act('done', 'Done', 'links', x.id, 'add')}` : x.text ? `<div class="md">${md(x.text)}</div>` : `<button class="kp" data-act="edit" data-s="links" data-i="${esc(x.id)}">Add key points</button>`}</div>
  ${ed ? '' : `<div class="ibs">${act('edit', 'Edit', 'links', x.id)}${act('del', 'Delete', 'links', x.id, 'del')}</div>`}</div>`;
}
function studyItem(sec, x, i) {
  const ed = editing.has(x.id), n = sec.items.length;
  let body;
  if (sec.kind === 'short') body = ed ? area(sec.id, x, 'text', 'Describe it in two or three lines', 3, 280) : `<p style="white-space:pre-wrap">${esc(x.text)}</p>`;
  else if (sec.kind === 'qa' || x.type === 'qa') body = ed ? `<label for="q-${esc(x.id)}">Question</label><input id="q-${esc(x.id)}" data-f="q" data-s="${esc(sec.id)}" data-i="${esc(x.id)}" value="${esc(x.q)}">${area(sec.id, x, 'text', 'Your answer', 5)}` : `<details id="ans-${esc(x.id)}"><summary>${esc(x.q || 'Question')}</summary><div class="md">${md(x.text || 'No answer yet.')}</div></details>`;
  else if (x.type === 'rich') body = ed ? `<div class="md rich ed" contenteditable="true" role="textbox" aria-multiline="true" aria-label="Write or paste anything" data-ph="Write or paste anything: text, a ChatGPT chat, images, tables, graphs" id="text-${esc(x.id)}" data-rich="${esc(x.id)}" data-s="${esc(sec.id)}">${richHtml(x.html)}</div>` : `<div class="md rich">${richHtml(x.html, true)}</div>`;
  else if (x.type === 'image') body = `<img src="${fileUrl(x.file)}" alt="${esc(x.text || 'Saved image')}" loading="lazy">${ed ? area(sec.id, x, 'text', 'Caption', 2) : x.text ? `<p class="soft" style="margin-top:8px">${esc(x.text)}</p>` : ''}`;
  else if (x.type === 'diagram') body = (ed ? area(sec.id, x, 'text', PH.diagram, 7) : '') + `<div class="dia" data-dia="${esc(x.id)}"></div>`;
  else body = ed ? area(sec.id, x, 'text', PH[x.type], 9) : `<div class="md${x.type === 'chat' ? ' chat' : ''}">${md(x.text)}</div>`;
  const acts = `<div class="acts${ed ? ' keep' : ''}">${i ? act('up', 'Move up', sec.id, x.id) : ''}${i < n - 1 ? act('down', 'Move down', sec.id, x.id) : ''}${act(ed ? 'done' : 'edit', ed ? 'Done' : x.type === 'image' ? 'Edit caption' : 'Edit', sec.id, x.id)}${act('del', 'Delete', sec.id, x.id, 'del')}</div>`;
  return `<div class="it">${ed ? body + acts : acts + body}</div>`;
}
function section(x) {
  const own = !HINT[x.id], ed = editing.has(x.id), add = (type, label) => `<button class="sm add" data-act="add" data-s="${esc(x.id)}" data-type="${type}">${label}</button>`;
  return `<section class="sec" id="sec-${esc(x.id)}"><header>${own && ed ? `<input id="sect-${esc(x.id)}" data-sect="${esc(x.id)}" value="${esc(x.title)}" aria-label="Section name" style="flex:1 1 200px">` : `<h2>${esc(x.title)}</h2>`}${own ? `<div class="acts${ed ? ' keep' : ''}">${act(ed ? 'donesec' : 'rename', ed ? 'Done' : 'Rename', x.id, x.id)}${act('delsec', 'Delete section', x.id, x.id, 'del')}</div>` : ''}</header>
  ${HINT[x.id] && !x.items.length ? `<p class="soft">${HINT[x.id]}</p>` : ''}${x.items.map((y, i) => studyItem(x, y, i)).join('')}
  <div class="adds">${x.kind === 'short' ? add('short', 'Add description') : x.kind === 'qa' ? add('qa', 'Add question') : add('rich', x.id === 'example' ? 'Add example' : 'Add description')}</div></section>`;
}
const ICON = {
  short: 'M4 7h16M4 12h16M4 17h9', detail: 'M12 6.5C10 5 7 4.5 4 5v13c3-.5 6 0 8 1.500 2-1.500 5-2 8-1.500V5c-3-.5-6 0-8 1.500zM12 6.500v13',
  example: 'M4 5h6v5H4zM14 14h6v5h-6zM7 10v6.500h7', qa: 'M9 9.500a3 3 0 1 1 4.200 2.700c-.8.400-1.200 1-1.200 1.800M12 17v.1M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z',
  voice: 'M12 4a2.500 2.500 0 0 0-2.500 2.500v5a2.500 2.500 0 0 0 5 0v-5A2.500 2.500 0 0 0 12 4zM6.500 11.500a5.500 5.500 0 0 0 11 0M12 17v3', own: 'M12 5v14M5 12h14',
  link: 'M10 14a4 4 0 0 0 5.700 0l3-3a4 4 0 0 0-5.700-5.700l-1 1M14 10a4 4 0 0 0-5.700 0l-3 3a4 4 0 0 0 5.700 5.700l1-1' };
const icon = k => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="${ICON[k]}"/></svg>`;
const TILE = { short: 'The idea in two or three lines', detail: 'Paste anything: text, chats, images, graphs', example: 'Real systems and numbers', qa: 'Test yourself with hidden answers', voice: 'Say it aloud and get the text', own: 'Anything else, with your own title' };
const shown = new Set(); // empty sections opened on this visit
function topicPage(id) {
  const t = byId.get(id), s = S.topics[id]?.study || { links: [], sections: FIXED(), recs: [] }, nx = T[T.indexOf(t) + 1], lang = localStorage.getItem('speech-lang') || 'en-IN';
  const pending = unsaved.filter(u => u.id === id), see = x => x.items.length || !HINT[x.id] || shown.has(x.id), voice = s.recs.length || pending.length || rec?.id === id || shown.has('voice');
  const tile = (k, l) => `<button class="tile" data-act="${k === 'own' ? 'newsec' : 'show'}" data-i="${k}">${icon(k)}<b>${l}</b><span>${TILE[k]}</span></button>`, sib = t.s.topics, pv = T[T.indexOf(t) - 1];
  return `<div class="band"><div class="in tpg"><nav class="sib" aria-label="${esc(t.s.title)}"><a class="up" href="#/topics/${esc(t.p.id)}">${esc(t.p.short)}</a><h2>${esc(t.s.title)}</h2><p class="soft">${mastered(sib)} of ${sib.length} done</p><div class="bar"><i style="width:${share(sib)}%"></i></div>
  <ul>${sib.map(x => `<li><a href="#/topic/${esc(x.id)}"${x === t ? ' aria-current="page"' : ''}><span class="tick${isDone(x) ? ' on' : ''}" role="img" aria-label="${isDone(x) ? 'Done' : 'Not done'}"></span><span>${esc(x.t)}</span></a></li>`).join('')}</ul></nav>
  <div class="hd"><a class="crumb" href="#/topics/${esc(t.p.id)}">${esc(t.p.short)} / ${esc(t.s.title)}</a>
  <div class="ttl"><h1>${esc(t.t)}</h1><button class="btn${isDone(t) ? ' on' : ''}" id="done" data-act="toggle" aria-pressed="${isDone(t)}"><svg class="lg ln" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.500 4.500L19 7"/></svg>${isDone(t) ? 'Done' : 'Mark as done'}</button></div>${editT === t.id ? topicForm(t, t.s.id) : ''}<div class="sub"><div class="about">${chip(t)}${t.mine && editT !== t.id ? `<span class="tacts">${iconBtn('Edit topic', PEN, `data-tedit="${esc(t.id)}"`)}${iconBtn('Delete topic', BIN, `data-tdel="${esc(t.id)}"`, 'del')}</span>` : ''}${t.covers.length ? `<span class="soft">Covers: ${t.covers.map(esc).join('; ')}</span>` : ''}</div><div class="lk">${t.lessons || s.links.length ? '' : `<div class="logos">${['YouTube', 'ChatGPT chat', 'Claude chat', 'Notion', 'Article'].map(logo).join('')}</div>`}<form id="addlink"><input id="url" aria-label="YouTube, article or chat link" placeholder="Paste a link" required autocomplete="off"><button class="plus" aria-label="Add link" title="Add link"><svg class="lg ln" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg></button></form></div></div><p class="err" id="linkerr" role="alert"></p>
  ${t.lessons || s.links.length ? `<div class="links" id="sec-links">${(t.lessons || []).map(l => `<div class="it li">${logo('Notion')}<div><a href="${esc(l.url)}" target="_blank" rel="noopener noreferrer">${esc(l.title)}</a></div></div>`).join('')}${s.links.map(linkItem).join('')}</div>` : ''}</div>
  <div class="tp">${s.sections.filter(see).map(section).join('')}
  ${voice ? `<section class="sec" id="sec-voice"><header><h2>In my own words</h2></header>
  <div class="rec"><div class="row"><button class="btn go" id="recgo">Start recording</button><select id="lang" aria-label="Language you will speak">${[['en-IN', 'English (India)'], ['hi-IN', 'Hindi'], ['en-US', 'English (US)']].map(([v, l]) => `<option value="${v}"${v === lang ? ' selected' : ''}>${l}</option>`).join('')}</select><b id="clock"></b></div>
  <p class="live" id="live" aria-live="polite"></p><p class="err" id="recerr" role="alert"></p>
  <small>Chrome sends your voice to Google to turn it into text. The recording is saved ${online ? 'in your private online storage' : 'on this Mac'}.</small></div>
  ${pending.map(u => `<div class="it"><p class="err">This recording is not saved yet.</p><p>${esc(u.text)}</p><button class="btn" data-act="retry" data-i="${u.key}">Try saving again</button></div>`).join('')}
  ${s.recs.map(x => { const ed = editing.has(x.id); return `<div class="it"><span class="kind">${esc(nice(x.d))}</span><audio controls preload="metadata" src="${fileUrl(x.file)}"></audio>${ed ? area('recs', x, 'text', 'Transcript', 7) : `<p style="white-space:pre-wrap;margin-top:8px">${esc(x.text || 'No transcript. Choose Edit to type one.')}</p>`}<div class="acts${ed ? ' keep' : ''}">${act(ed ? 'done' : 'edit', ed ? 'Done' : 'Edit', 'recs', x.id)}${act('del', 'Delete', 'recs', x.id, 'del')}</div></div>`; }).join('')}</section>` : ''}
  <div class="more"><h2>${savedCount(t) ? 'Add more' : 'Build your notes'}</h2><div class="tiles">${s.sections.filter(x => !see(x)).map(x => tile(x.id, esc(x.title))).join('')}${voice ? '' : tile('voice', 'Voice explanation')}${tile('own', 'Your own section')}</div></div>
  <div class="foot">${pv ? `<button data-t="${esc(pv.id)}"><span class="soft">Previous</span><b>${esc(pv.t)}</b></button>` : '<span></span>'}${nx ? `<button data-t="${esc(nx.id)}"><span class="soft">Next</span><b>${esc(nx.t)}</b></button>` : ''}</div></div></div></div>`;
}

/* ---------- diagrams ---------- */
let mermaidReady, diaNo = 0;
const loadMermaid = () => mermaidReady ||= new Promise((ok, no) => {
  const s = document.createElement('script'); s.src = 'vendor/mermaid.min.js'; s.onerror = () => { mermaidReady = null; no(Error('Diagram library did not load.')); };
  s.onload = () => { mermaid.initialize({ startOnLoad: false, securityLevel: 'strict', theme: 'default' }); ok(); }; document.head.append(s);
});
async function drawDiagram(el, code) {
  const key = el.dataset.run = String(++diaNo);
  code = (code || '').trim().replace(/^```(?:mermaid)?\s*|\s*```$/g, '').replace(/^mermaid\s+/, '');
  if (!code) { el.textContent = 'Your diagram appears here.'; return; }
  try { await loadMermaid(); await mermaid.parse(code); const { svg } = await mermaid.render('dia' + key, code); if (el.dataset.run === key) { el.innerHTML = svg; const v = el.querySelector('svg'); v.style.minWidth = Math.round(v.viewBox.baseVal.width * 0.65) + 'px'; } } // stay readable: wide ones scroll
  catch { document.getElementById('ddia' + key)?.remove(); if (el.dataset.run === key) { el.innerHTML = '<p>This is not valid Mermaid code yet, so it is shown as text.</p><pre style="white-space:pre-wrap"></pre>'; el.lastChild.textContent = code; } }
}
function afterTopic() {
  if (rec?.mr && rec.on) { const b = $('#recgo'); b.textContent = 'Stop and save'; b.classList.add('stop'); $('#lang').value = rec.lang; $('#lang').disabled = true; say('#live', (rec.text + ' ' + rec.interim).trim() || 'Listening'); }
  const items = new Map((peek({ id: route().id })?.sections || []).flatMap(s => s.items).map(x => [x.id, x]));
  document.querySelectorAll('.md:not(.ed) pre').forEach(el => { if (!MERMAID.test(el.textContent + '\n')) return; const d = document.createElement('div'), code = el.textContent; d.className = 'dia'; el.replaceWith(d); drawDiagram(d, code); });
  document.querySelectorAll('[data-dia]').forEach(el => drawDiagram(el, items.get(el.dataset.dia)?.text));
}

/* ---------- one box for everything ---------- */
const MERMAID = /^\s*(?:```\s*)?(?:mermaid\s+)?(?:%%.*\n\s*)*(?:flowchart|graph|sequenceDiagram|classDiagram|stateDiagram|erDiagram|gantt|pie|mindmap|timeline|gitGraph|C4\w+|quadrantChart|xychart-beta|block-beta|architecture-beta|sankey-beta|packet-beta)(?![\w ]*[.?!])[\s\S]*\n/;
const MARKDOWN = /```|^#{1,6} |^\s*[-*] |^\s*\d+\. |\*\*[^*]+\*\*|^\|.*\|\s*$/m;
const LOCAL = /^\/files\/[0-9a-f-]{36}\.(png|jpg|webp|gif)$/;
const loading = new Set(); // images still being saved
const RICH = { ALLOWED_TAGS: ['p', 'br', 'div', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'ul', 'ol', 'li', 'b', 'strong', 'i', 'em', 'u', 's', 'del', 'code', 'pre', 'blockquote', 'a', 'table', 'thead', 'tbody', 'tr', 'th', 'td', 'img', 'hr', 'sup', 'sub'], ALLOWED_ATTR: ['href', 'src', 'alt', 'colspan', 'rowspan', 'data-p', 'target', 'rel'], ALLOW_DATA_ATTR: false };
function richHtml(html, view) {
  const d = document.createElement('template'); d.innerHTML = DOMPurify.sanitize(html || '', RICH);
  d.content.querySelectorAll('img').forEach(i => {
    if (LOCAL.test(i.getAttribute('src') || '')) { i.removeAttribute('data-p'); return; }
    i.removeAttribute('src');
    if (!i.dataset.p) i.remove();
    else if (view || !loading.has(i.dataset.p)) { const n = document.createElement('em'); n.textContent = loading.has(i.dataset.p) ? 'Saving image' : '[This image was not saved. Copy the image on its own and paste it here.]'; i.replaceWith(n); }
  });
  return d.innerHTML;
}
function syncRich(box) {
  const { l, i } = find(box.dataset.s, box.dataset.rich); if (i < 0) return;
  l[i].html = richHtml(box.innerHTML); l[i].text = box.innerText.trim(); save();
}
async function saveImage(src) {
  if (/^(data|blob):/.test(src)) return upload(await (await fetch(src)).blob());
  if (demo) throw Error('This is the sample. Go back to your journey to add files.');
  const r = await fetch('/api/copy-image', { method: 'POST', headers: { ...HEAD, 'content-type': 'application/json' }, body: JSON.stringify({ url: src }) });
  if (r.status === 401) { locked = true; askLogin(); }
  const x = await r.json(); if (!r.ok) throw Error(x.error); return x.name;
}
// A graph drawn on the page (SVG) is turned into a PNG picture.
async function svgToPng(svg, w, h) {
  const img = new Image(); img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg); await img.decode();
  const c = document.createElement('canvas'); c.width = w * 2; c.height = h * 2; const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.drawImage(img, 0, 0, c.width, c.height);
  return upload(await new Promise((ok, no) => c.toBlob(b => b ? ok(b) : no(Error('Graph could not be saved.')), 'image/png')));
}
// Clean copied web content and list the pictures that need saving.
function readPaste(html) {
  const doc = new DOMParser().parseFromString(html, 'text/html'), jobs = [];
  const hold = (el, run) => { const p = uid(), i = doc.createElement('img'); i.setAttribute('data-p', p); el.replaceWith(i); jobs.push([p, run]); };
  doc.querySelectorAll('.katex').forEach(k => { const t = k.querySelector('annotation')?.textContent; if (t) { const c = doc.createElement('code'); c.textContent = t; k.replaceWith(c); } });
  doc.querySelectorAll('svg').forEach(v => {
    const b = (v.getAttribute('viewBox') || '').split(/[ ,]+/).map(Number), w = b[2] || parseFloat(v.getAttribute('width')), h = b[3] || parseFloat(v.getAttribute('height'));
    if (!(w > 80 && h > 60) || w > 8000 || h > 8000) return v.remove();
    v.setAttribute('xmlns', 'http://www.w3.org/2000/svg'); v.setAttribute('width', w); v.setAttribute('height', h);
    const text = new XMLSerializer().serializeToString(v); hold(v, () => svgToPng(text, w, h));
  });
  doc.querySelectorAll('button, style, script, title').forEach(x => x.remove());
  doc.querySelectorAll('pre').forEach(p => {
    const c = p.querySelector('code'); if (!c) p.querySelectorAll('br').forEach(x => x.replaceWith('\n')), p.querySelectorAll('div').forEach(x => x.append('\n'));
    const text = (c || p).textContent; p.textContent = ''; const n = doc.createElement('code'); n.textContent = text.replace(/\n+$/, '\n'); p.append(n);
  });
  doc.querySelectorAll('img').forEach(i => { const src = i.getAttribute('src') || ''; if (i.dataset.p || LOCAL.test(src)) return; if (/^(https:|data:image\/)/.test(src)) hold(i, () => saveImage(src)); else i.remove(); });
  jobs.forEach(([p]) => loading.add(p));
  return { html: richHtml(doc.body.innerHTML), jobs };
}
async function runJobs(jobs, id, sid, iid) {
  let bad = 0;
  await Promise.all(jobs.map(async ([p, run]) => {
    let src = ''; try { src = fileUrl(await run()); } catch { bad++; }
    loading.delete(p);
    const put = root => { const i = root.querySelector(`img[data-p="${p}"]`); if (!i) return false; if (src) { i.removeAttribute('data-p'); i.setAttribute('src', src); } return true; };
    const x = study(id).sections.find(s => s.id === sid)?.items.find(y => y.id === iid); if (!x) return;
    const box = document.querySelector(`[data-rich="${iid}"]`);
    if (box && put(box)) { if (!src) { const i = box.querySelector(`img[data-p="${p}"]`), n = document.createElement('em'); n.textContent = '[This image was not saved. Copy the image on its own and paste it here.]'; i.replaceWith(n); } syncRich(box); return; }
    const d = document.createElement('template'); d.innerHTML = x.html; if (put(d.content)) { x.html = d.innerHTML; save(); if (route().id === id) redraw(); }
  }));
  if (bad) toast(bad === 1 ? 'One image could not be saved' : `${bad} images could not be saved`);
}
const insert = html => document.execCommand('insertHTML', false, html);
function insertFiles(box, files) {
  const jobs = files.map(f => [uid(), () => upload(f)]); jobs.forEach(([p]) => loading.add(p));
  insert(jobs.map(([p]) => `<img data-p="${p}">`).join('') + '<p><br></p>'); syncRich(box); runJobs(jobs, route().id, box.dataset.s, box.dataset.rich);
}
function pasteRich(e, box) {
  e.preventDefault();
  const c = e.clipboardData, html = c.getData('text/html'), text = c.getData('text/plain'), files = [...c.files].filter(f => f.type.startsWith('image/'));
  const onlyPicture = files.length && (!html || !new DOMParser().parseFromString(html, 'text/html').body.textContent.trim());
  if (onlyPicture) return insertFiles(box, files);
  if (MERMAID.test(text + '\n') && text.trim().split('\n').length > 1 && !/<(p|h\d|li|table)\b/i.test(html)) insert(`<pre><code>${esc(text.trim().replace(/^```(?:mermaid)?\s*|\s*```$/g, ''))}\n</code></pre><p><br></p>`);
  else if (/<(p|h[1-6]|ul|ol|table|img|pre|strong|b|em|a|svg|blockquote)\b/i.test(html)) { const r = readPaste(html); insert(r.html); runJobs(r.jobs, route().id, box.dataset.s, box.dataset.rich); }
  else if (MARKDOWN.test(text)) insert(md(text));
  else document.execCommand('insertText', false, text);
  syncRich(box);
}
document.addEventListener('focusin', e => { if (e.target.dataset?.rich) document.execCommand('defaultParagraphSeparator', false, 'p'); });
document.addEventListener('dragover', e => { if (e.target.closest?.('[data-rich]') && e.dataTransfer.types.includes('Files')) e.preventDefault(); });
document.addEventListener('drop', e => {
  const box = e.target.closest?.('[data-rich]'), files = [...(e.dataTransfer?.files || [])]; if (!box || !files.length) return;
  e.preventDefault(); const ok = files.filter(f => f.type.startsWith('image/')); if (!ok.length) return toast('Only images can be dropped here'); box.focus(); insertFiles(box, ok);
});

/* ---------- library ---------- */
let lq = '';
const plainParts = t => { const s = peek(t) || { links: [], sections: [], recs: [] }; return [t.t, ...s.links.flatMap(x => [x.title, x.url, x.text]), ...s.sections.flatMap(x => [x.title, ...x.items.flatMap(y => [y.q, y.text])]), ...s.recs.map(x => x.text)].filter(Boolean); };
function snippet(t) {
  if (!lq) return ''; const hit = plainParts(t).slice(1).find(x => x.toLowerCase().includes(lq.toLowerCase())); if (!hit) return '';
  const i = hit.toLowerCase().indexOf(lq.toLowerCase()), a = Math.max(0, i - 60);
  return `<p style="margin-top:6px">${a ? '…' : ''}${esc(hit.slice(a, i))}<mark>${esc(hit.slice(i, i + lq.length))}</mark>${esc(hit.slice(i + lq.length, i + lq.length + 90))}${hit.length > i + lq.length + 90 ? '…' : ''}</p>`;
}
function libList() {
  const all = T.filter(savedCount), a = all.filter(t => !lq || plainParts(t).some(x => x.toLowerCase().includes(lq.toLowerCase())));
  if (!all.length) return `<p class="empty">Nothing saved yet. Open a topic, then add a link, notes or a recording. It will show up here.</p><a class="btn go" href="#/topic/${esc((next() || T[0]).id)}">Open my next topic</a>`;
  if (!a.length) return '<p class="empty">Nothing matches. Try a shorter word.</p>';
  return a.map(t => { const n = savedCount(t); return `<div class="lib"><h2><a href="#/topic/${esc(t.id)}">${esc(t.t)}</a></h2><p class="soft">${esc(t.p.short)}, ${n} saved item${n === 1 ? '' : 's'}</p>${snippet(t)}${peek(t).links.length ? `<ul>${peek(t).links.map(x => `<li><a href="${esc(safeUrl(x.url))}" target="_blank" rel="noopener noreferrer">${esc(x.title || x.url)}</a></li>`).join('')}</ul>` : ''}</div>`; }).join('');
}
function library() {
  return `<div class="band"><div class="page"><h1>Library</h1><input id="lq" type="search" aria-label="Search everything I saved" placeholder="Search links, notes, chats and transcripts" value="${esc(lq)}" style="margin:20px 0 24px"><div id="libres">${libList()}</div></div></div>`;
}

/* ---------- voice ---------- */
const Speech = window.SpeechRecognition || window.webkitSpeechRecognition;
let rec = null; const unsaved = [];
const say = (id, text) => { const e = $(id); if (e) e.textContent = text; };
function listen(r) {
  const s = r.sr = new Speech(); s.lang = r.lang; s.continuous = true; s.interimResults = true;
  s.onresult = e => {
    r.interim = '';
    for (let i = e.resultIndex; i < e.results.length; i++) { const x = e.results[i][0].transcript.trim(); if (e.results[i].isFinal) r.text = (r.text + ' ' + x).trim(); else r.interim = (r.interim + ' ' + x).trim(); }
    say('#live', (r.text + ' ' + r.interim).trim());
  };
  s.onerror = e => {
    if (['no-speech', 'aborted'].includes(e.error)) return;
    r.off = true; say('#recerr', e.error === 'network' ? 'Speech to text could not connect. It needs internet and works best in Google Chrome. Your voice is still being recorded.' : 'Speech to text is not available here. Use Google Chrome. Your voice is still being recorded, and you can type the text later.');
  };
  // Chrome stops listening after a pause, so start again while still recording.
  s.onend = () => { if (r.interim) { r.text = (r.text + ' ' + r.interim).trim(); r.interim = ''; } if (r.on && !r.off) setTimeout(() => { if (r.on) try { listen(r); } catch { r.off = true; } }, 150); else r.ended?.(); };
  s.start();
}
async function startRec() {
  if (rec) return; if (demo) return say('#recerr', 'This is the sample. Go back to your journey to record.');
  const id = route().id, r = rec = { id, lang: $('#lang').value, on: true, text: '', interim: '', chunks: [], t0: Date.now() };
  say('#recerr', ''); $('#recgo').disabled = true;
  try {
    r.stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    if (route().id !== id) throw Error('left');
    const type = ['audio/webm;codecs=opus', 'audio/mp4'].find(x => MediaRecorder.isTypeSupported(x));
    r.mr = new MediaRecorder(r.stream, { mimeType: type, audioBitsPerSecond: online ? 24000 : 48000 });
    r.mr.ondataavailable = e => {
      if (!e.data.size) return; r.chunks.push(e.data); r.size = (r.size || 0) + e.data.size;
      if (r.size > limit * 0.95 && r.on) { stopRec(); toast('Longest recording reached, so it was saved. Start another to continue.'); }
    }; r.mr.start(1000);
  } catch (e) {
    r.stream?.getTracks().forEach(x => x.stop()); rec = null; if ($('#recgo')) $('#recgo').disabled = false;
    return say('#recerr', e.name === 'NotAllowedError' ? 'The microphone is blocked. Click the icon next to the address, allow the microphone, and try again.' : e.name === 'NotFoundError' ? 'No microphone was found.' : 'Recording could not start.');
  }
  r.t0 = Date.now(); say('#live', 'Listening'); $('#lang').disabled = true;
  const b = $('#recgo'); b.disabled = false; b.textContent = 'Stop and save'; b.classList.add('stop');
  const tick = () => { const n = Math.floor((Date.now() - r.t0) / 1000); say('#clock', Math.floor(n / 60) + ':' + String(n % 60).padStart(2, '0')); }; tick(); r.tick = setInterval(tick, 500);
  if (Speech) try { listen(r); } catch { r.off = true; } else say('#recerr', 'This browser has no speech to text. Use Google Chrome. Your voice is still being recorded.');
}
async function stopRec() {
  const r = rec; if (!r?.mr || !r.on) return; r.on = false; clearInterval(r.tick);
  if ($('#recgo')) { $('#recgo').disabled = true; $('#recgo').textContent = 'Saving'; }
  const recorded = new Promise(ok => { r.mr.onstop = ok; r.mr.stop(); });
  // Give speech to text a moment to return its last words.
  if (r.sr && !r.off) await Promise.race([new Promise(ok => { r.ended = ok; try { r.sr.stop(); } catch { ok(); } }), new Promise(ok => setTimeout(ok, 3000))]);
  await recorded; r.stream.getTracks().forEach(x => x.stop());
  const u = { key: uid(), id: r.id, lang: r.lang, d: day(), text: (r.text + ' ' + r.interim).trim(), blob: new Blob(r.chunks, { type: r.mr.mimeType.split(';')[0] }) };
  unsaved.push(u); rec = null; await storeRec(u);
}
async function storeRec(u) {
  try {
    const file = await upload(u.blob); unsaved.splice(unsaved.indexOf(u), 1);
    study(u.id).recs.unshift({ id: uid(), file, text: u.text, d: u.d, lang: u.lang }); save(); toast('Recording saved');
  } catch (e) { toast(e.message); }
  redraw();
}

/* ---------- actions ---------- */
async function addImages(files, sid) {
  const id = route().id;
  for (const f of files) try {
    const file = await upload(f), s = study(id).sections.find(x => x.id === sid) || study(id).sections.find(x => x.id === 'detail');
    s.items.push({ id: uid(), type: 'rich', html: `<p><img src="${fileUrl(file)}"></p>`, text: '' }); save(); toast(`Image added to ${s.title}`);
  } catch (e) { toast(e.message); }
  redraw();
}
document.addEventListener('click', e => {
  const j = e.target.closest('[data-jump]'); if (j) { e.preventDefault(); document.getElementById(j.dataset.jump)?.scrollIntoView(); return; }
  const b = e.target.closest('button'); if (!b) return;
  if (b.id === 'recgo') return rec ? stopRec() : startRec();
  const { act: a, s: sid, i: iid, type } = b.dataset; if (!a) return;
  if (a === 'add') {
    const x = { id: uid(), type, text: '' }; if (type === 'qa') x.q = ''; if (type === 'rich') x.html = '';
    here().sections.find(s => s.id === sid).items.push(x); editing.add(x.id); save(); redraw((type === 'qa' ? 'q-' : 'text-') + x.id);
  } else if (a === 'show') {
    shown.add(iid);
    if (iid !== 'voice') { const x = iid === 'short' || iid === 'qa' ? { id: uid(), type: iid, text: '' } : { id: uid(), type: 'rich', text: '', html: '' }; if (iid === 'qa') x.q = ''; here().sections.find(s => s.id === iid).items.push(x); editing.add(x.id); redraw((iid === 'qa' ? 'q-' : 'text-') + x.id); }
    else redraw();
    document.getElementById('sec-' + iid)?.scrollIntoView({ block: 'nearest' });
  } else if (a === 'toggle') {
    const id = route().id, o = S.topics[id] ||= {}, on = !isDone(byId.get(id));
    o.m = Array(4).fill(on);
    if (on) { S.log.push({ d: day(), id, done: true }); o.r = 0; o.due = day(1); }
    else { const k = S.log.findLastIndex(l => l.id === id && l.done); if (k >= 0) S.log.splice(k, 1); delete o.due; }
    save(); redraw('done');
  } else if (a === 'edit') { const { l, i } = find(sid, iid), x = l[i]; if (x.type === 'text' || x.type === 'chat') { x.html = md(x.text); x.type = 'rich'; save(); } editing.add(iid); redraw((sid === 'qa' ? 'q-' : 'text-') + iid); }
  else if (a === 'done') {
    editing.delete(iid); const { l, i } = find(sid, iid), x = l[i];
    if (sid !== 'links' && sid !== 'recs' && x.type !== 'image' && !/<(img|table|pre|hr)/.test(x.html || '') && !x.text.trim() && !(x.q || '').trim()) { l.splice(i, 1); save(); }
    redraw();
  } else if (a === 'del') { const { l, i } = find(sid, iid); removeWithUndo(l, i, 'Deleted'); }
  else if (a === 'up' || a === 'down') { const { l, i } = find(sid, iid), k = i + (a === 'up' ? -1 : 1); [l[i], l[k]] = [l[k], l[i]]; save(); redraw(); }
  else if (a === 'newsec') { const x = { id: uid(), kind: 'blocks', title: 'New section', items: [] }; here().sections.push(x); editing.add(x.id); save(); redraw('sect-' + x.id); $('#sect-' + CSS.escape(x.id))?.select(); }
  else if (a === 'rename') { editing.add(iid); redraw('sect-' + iid); }
  else if (a === 'donesec') { editing.delete(iid); redraw(); }
  else if (a === 'delsec') { const l = here().sections; removeWithUndo(l, l.findIndex(x => x.id === iid), 'Section deleted'); }
  else if (a === 'retry') { const u = unsaved.find(x => x.key === iid); if (u) { b.disabled = true; storeRec(u); } }
});
document.addEventListener('input', e => {
  if (e.target.dataset.rich) return syncRich(e.target);
  const x = e.target, { f: field, s: sid, i: iid, sect } = x.dataset;
  if (field) { const { l, i } = find(sid, iid); l[i][field] = x.value; save(); if (l[i].type === 'diagram') { clearTimeout(x.t); x.t = setTimeout(() => { const el = document.querySelector(`[data-dia="${iid}"]`); if (el) drawDiagram(el, l[i].text); }, 500); } }
  else if (sect) { here().sections.find(s => s.id === sect).title = x.value || 'New section'; save(); }
  else if (x.id === 'lq') { lq = x.value.trim(); $('#libres').innerHTML = libList(); }
});
document.addEventListener('change', e => {
  if (e.target.id === 'lang') localStorage.setItem('speech-lang', e.target.value);
});
document.addEventListener('paste', e => {
  if (route().v !== 'topic') return;
  const box = e.target.closest?.('[data-rich]'); if (box) return pasteRich(e, box);
  const f = [...(e.clipboardData?.files || [])].filter(x => x.type.startsWith('image/')); if (!f.length || e.clipboardData.getData('text/plain')) return;
  e.preventDefault(); addImages(f, e.target.closest?.('.sec')?.id.slice(4));
});
document.addEventListener('submit', async e => {
  if (e.target.id !== 'addlink') return;
  const id = route().id, url = safeUrl($('#url').value.trim());
  if (!url) return say('#linkerr', 'That does not look like a web link. Copy the full address and try again.');
  const x = { id: uid(), url, title: '', text: '', d: day() }; study(id).links.push(x); editing.add(x.id); save(); redraw('title-' + x.id);
  if (source(url) === 'YouTube' && !demo) try {
    const r = await fetch('/api/youtube-title?url=' + encodeURIComponent(url)); if (!r.ok) return;
    const { title } = await r.json(); if (x.title) return; x.title = title; save();
    const box = document.getElementById('title-' + x.id); if (box) { box.value = title; box.closest('.it').querySelector('a').textContent = title; }
  } catch {}
});

/* ---------- new version ---------- */
// A tab can stay open for days. When a newer version is online, load it as soon as nothing is being written.
const appStamp = async () => (await Promise.all(['app.css', 'app.js', 'study.js', 'roadmap-data.js'].map(async f => { const r = await fetch(f, { method: 'HEAD', cache: 'no-store' }); if (!r.ok) throw Error(f); return r.headers.get('etag') || ''; }))).join();
const busy = () => dirty || saving || stuck || locked || rec || unsaved.length || loading.size || editing.size || adding || editT || [...document.querySelectorAll('#main input:not([type=search]), #main textarea')].some(e => e.value !== e.defaultValue);
let stamp, checked = 0;
async function checkVersion() {
  if (demo || !stamp || Date.now() - checked < 30000) return;
  checked = Date.now();
  try { if (await appStamp() === stamp) return; if (busy()) { checked = 0; return; } sessionStorage.setItem('spot', JSON.stringify([location.hash, scrollY])); location.reload(); } catch {}
}
addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') checkVersion(); });
addEventListener('focus', checkVersion);
appStamp().then(x => { stamp = x; }, () => {});

/* ---------- start ---------- */
const spots = new Map(); let last = location.hash, wasTopic = false;
addEventListener('scroll', () => spots.set(last, scrollY), { passive: true });
addEventListener('hashchange', () => {
  if (rec) stopRec(); q = adding = editT = ''; const from = wasTopic; last = location.hash; wasTopic = route().v === 'topic'; editing.clear(); shown.clear(); const y = spots.get(last) || 0; render(); scrollTo(0, from && !wasTopic ? y : 0); checkVersion();
});
addEventListener('resize', drawMap);
async function start() {
  $('#sample').hidden = !demo;
  if (!demo) try { const x = await load(), old = Object.keys(x.state.topics).some(k => window.MOVED[k]); S = migrate(x.state); rev = x.rev; if (old) save(); }
  catch { if (locked) return; $('#main').innerHTML = `<div class="band"><div class="in"><p class="empty">Your saved data could not be loaded, so nothing is shown to avoid overwriting it. ${online ? 'Check your internet, then reload this page.' : 'If you use it on your Mac, open start.command. Then reload this page.'}</p></div></div>`; return; }
  ready = true; render(); wasTopic = route().v === 'topic'; document.fonts?.ready.then(drawMap);
  try { const [h, y] = JSON.parse(sessionStorage.getItem('spot') || '[]'); sessionStorage.removeItem('spot'); if (h === location.hash) scrollTo(0, y); } catch {}
}
start();
