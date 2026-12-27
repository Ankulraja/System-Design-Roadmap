// Builds the app's topic data.
//   docs/TOPICS.md   the topics, with levels (edit this one)
//   docs/ROADMAP.md  the full original list; phase details and lesson links come from here
// Run after editing: node scripts/build-data.mjs
import { readFileSync, writeFileSync } from 'node:fs';
const root = new URL('../', import.meta.url), read = f => readFileSync(new URL(f, root), 'utf8').split('\n');
const SHORT = ['Foundations', 'Databases', 'Distributed systems', 'Messaging & Kafka', 'Core components', 'Scalable patterns',
  'Reliability & recovery', 'Security & privacy', 'Infrastructure & operations', 'Advanced architecture', 'Design problems', 'Mock interviews'];
const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''), plain = s => s.replace(/\*\*/g, '');

// Phase details from the original roadmap
const info = new Map(), lessons = [], original = [];
let phase = null, list = null, m;
for (const raw of read('docs/ROADMAP.md')) {
  const line = raw.trim(); if (!line) continue;
  if ((m = line.match(/^- \[(Lesson \d+ .*?)\]\((.*)\)$/))) { lessons.push({ title: m[1], url: m[2] }); continue; }
  if ((m = line.match(/^## (.*)/))) { const p = m[1].match(/^Phase (\d+)/); phase = p ? { extras: [] } : null; list = null; if (p) info.set(p[1], phase); continue; }
  if ((m = line.match(/^- \[[ x]\] (.*)/))) { original.push(plain(m[1])); continue; }
  if (!phase) continue;
  if (line.startsWith('#')) list = null;
  else if (line.startsWith('**Priority:**')) { const [a, b] = plain(line).split(' Prerequisites: '); phase.priority = a.replace('Priority: ', '').replace(/\.$/, ''); phase.prerequisites = (b || '').replace(/\.$/, ''); }
  else if ((m = line.match(/^- (.*)/)) && list) list.items.push(plain(m[1]));
  else if (/^\*\*.*\*\*$/.test(line) || line.endsWith(':')) { list = { title: plain(line).replace(/:$/, ''), items: [] }; phase.extras.push(list); }
  else if (list && !list.items.length) { list.items.push(plain(line)); list = null; }
}
const lessonFor = new Map(lessons.map((l, i) => [original[i], l]));

// Topics
const phases = []; let section, topic;
for (const line of read('docs/TOPICS.md')) {
  if ((m = line.match(/^## Phase (\d+) — (.*)/))) phases.push({ id: m[1], title: m[2], short: SHORT[m[1] - 1], ...info.get(m[1]), sections: [] });
  else if ((m = line.match(/^### (\d+\.\d+) (.*)/))) phases.at(-1).sections.push(section = { id: m[1], title: m[2], topics: [] });
  else if ((m = line.match(/^- \[(Beginner|Intermediate|Advanced)\] (.*)/))) section.topics.push(topic = { id: slug(m[2]), t: m[2], level: m[1], covers: [] });
  else if ((m = line.match(/^  - (Split from: )?(.*)/)) && topic) {
    const l = lessonFor.get(m[2]); if (l) (topic.lessons ||= []).push(l);
    if (!m[1] && slug(m[2]) !== topic.id) topic.covers.push(m[2]);
  } else if (/^- /.test(line)) throw new Error('No level on: ' + line);
}
// Keep a "covers" line only if it adds a word the title and earlier lines do not have
const SMALL = new Set(['and', 'or', 'the', 'a', 'an', 'of', 'to', 'in', 'on', 'for', 'by', 'with', 'versus', 'their', 'its', 'fundamentals', 'concepts', 'design', 'use', 'cases', 'pattern', 'patterns', 'trade', 'offs', 'basics']);
const words = s => slug(s).split('-').map(w => w.replace(/s$/, '')).filter(w => w && !SMALL.has(w) && !SMALL.has(w + 's'));
for (const t of phases.flatMap(p => p.sections.flatMap(s => s.topics))) {
  const seen = new Set(words(t.t));
  t.covers = t.covers.filter(c => { const w = words(c), adds = w.some(x => !seen.has(x)); w.forEach(x => seen.add(x)); return adds; });
}
// In every section: Beginner first, then Intermediate, then Advanced (otherwise the order in TOPICS.md)
const ORDER = ['Beginner', 'Intermediate', 'Advanced'];
for (const s of phases.flatMap(p => p.sections)) s.topics.sort((a, b) => ORDER.indexOf(a.level) - ORDER.indexOf(b.level));
const all = phases.flatMap(p => p.sections.flatMap(s => s.topics)), ids = new Set(all.map(t => t.id));
if (ids.size !== all.length) throw new Error('Two topics have the same name');
// Old topic ids, so notes saved before the list was shortened still find their topic
const moved = Object.fromEntries(Object.entries(JSON.parse(read('scripts/moved-ids.json').join('\n'))).filter(([, to]) => ids.has(to)));
writeFileSync(new URL('app/public/roadmap-data.js', root), `window.ROADMAP = ${JSON.stringify(phases, null, 1)};\nwindow.MOVED = ${JSON.stringify(moved)};\n`);
console.log(all.length, 'topics:', ['Beginner', 'Intermediate', 'Advanced'].map(l => `${all.filter(t => t.level === l).length} ${l}`).join(', '), '| lessons linked', all.reduce((n, t) => n + (t.lessons?.length || 0), 0));
