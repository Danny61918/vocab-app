// Builds services/examAdventure/exam-2026-12-30.ts from the word library and example sentences.
// Usage: node scripts/examAdventure/build.cjs  (prints a report of words that need a hand-written sentence)
// The output is static data that is reviewed (Opus blind-solve) before use; see .doc/v2.0/phase-12-exam-adventure.
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..', '..');

const load = (file, decl) => {
  const src = fs.readFileSync(path.join(root, file), 'utf8');
  const start = src.indexOf('=', src.indexOf(decl)) + 1;
  const end = src.lastIndexOf(file.includes('serverData') ? '];' : '};') + 1;
  return eval('(' + src.slice(start, end) + ')');
};
const serverData = load('services/serverData.ts', 'const serverData');
const EXTRA = load('services/exampleSentencesData.ts', 'EXTRA_SENTENCES');
const overrides = require('./overrides.cjs');

const byId = new Map(serverData.map((w) => [w.id, w]));
const norm = (s) => s.toLowerCase().replace(/\(s\)$/, '').trim();
const latestId = (english) => {
  const ids = serverData.filter((w) => norm(w.english) === norm(english)).map((w) => w.id);
  if (!ids.length) throw new Error('not in library: ' + english);
  return Math.max(...ids);
};

// Islands follow the sheet's topics. Each entry is an english key (newest id) or a number (exact id).
const ISLANDS = [
  { id: 'health', title: '健康島', emoji: '🏥', words: ['earache', 'stomachache', 'cough', 'cold', 'toothache', 'sore throat', 'headache', 'feel', 'sick', 'matter', 'dizzy', 'wait', 'still', 'traffic jam', 'sweets', 'on the way to', 'give a lift / ride', 'excited', 'healthy', 'health', 'important', 'portion', 'junk food', 'adult', 'fizzy', 'fizzy drink', 'enough', 'rest', 'exercise', 'heart', 'blood', 'finger(s)', 'thumb', 'wrist', 'pulse', 'pump', 'beat', 'measure', 'increase', 'multiply', 'pulse rate', 'heartbeat', 'press', 'gently', 'BPM', 'stay in bed', 'go out in the rain'] },
  { id: 'school', title: '學校島', emoji: '🏫', words: ['poster', 'classroom', 'P.E.', 'Science', 'Spanish', 'History', 'Music', 'Math', 'Geography', 'Art', 'English', 'prefer', 'be good at', 'topic', 'calculator', 'terrible', 'strict', 'medal', 'Sports day', 'runner', 'true', 'uniform', 'projector', 'keyboard', 'music lesson', 'modern', 'photograph', 'description'] },
  { id: 'egypt', title: '埃及島', emoji: '🏺', words: ['ancient', 'Egypt', 'culture', 'mummy', 'pyramid', 'god', 'goddess', 'pharaoh', 1281, 'Egyptian', 'headdress', 'the River Nile', 'farming', 'king', 'queen', 'die', 'bury', 'tomb', 'body', 'wrap', 'bandage', 'believe in', 387, 'feather'] },
  { id: 'town', title: '小鎮島', emoji: '🎡', words: ['travel', 'tunnel', 'idea', 'allow', 'airport', 'agree', 'popular', 'holiday', 'scare', 'danger', 'scare away', 'grow', 'become', 'cause', 'stick', 'remember', 'absent', 'break', 'steal', 'museum', 'act', 'politely', 'polite', 'beauty', 'together', 'pick', 'news', 'watch the news', 'agree on', 'report', 'event', 'repeat', 'guest', 'ticket', 'ride', 'answer', 'award', 'spend'] },
  { id: 'phrase', title: '片語島', emoji: '🔗', words: ['at first', 'be about to', 'be anxious to', 'be divided into', 'at last', 'be absent from', 'be covered with', 'be dressed in', 'at least', 'be afraid of', 'be crowded with', 'be excited about', 'at once', 'be angry with', 'be different from', 'be familiar with', 'at the top of', 'be anxious about', 'be disappointed with', 'be famous for'] },
];

const LEVEL_SIZE = 10;
const PREPS = ['of', 'with', 'about', 'from', 'in', 'for', 'at', 'into', 'to', 'on'];

// Seeded per item (word id / box id) so fixing one word never reshuffles the options of every other question.
const seededRng = (key) => { let seed = 20261230; for (const ch of String(key)) seed = (seed * 31 + ch.charCodeAt(0)) % 2147483648; return () => ((seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648); };
const shuffle = (a, key) => { const rng = seededRng(key); const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };

const surface = (w) => w.english.replace(/\(s\)$/, '').split(' / ')[0].trim();
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const sentencesFor = (id) => {
  const w = byId.get(id);
  const list = [...(EXTRA[id] ?? [])];
  if (w.example && !list.includes(w.example)) list.push(w.example);
  return list;
};
// Blank the exact base form (whole word, case-insensitive). Returns null if it is not there.
const blank = (sentence, text) => {
  const re = new RegExp(`(^|[^A-Za-z])${esc(text)}(?![A-Za-z])`, 'i');
  if (!re.test(sentence)) return null;
  return sentence.replace(re, '$1___');
};
const isBePhrase = (e) => /^be [a-z]+ [a-z]+$/.test(e) && PREPS.includes(e.split(' ')[2]);

const report = [];
const posOf = (w) => (w.part_of_speech || '').replace(/[^a-z./]/gi, '').split('/')[0];

function questionsFor(id, island) {
  const w = byId.get(id);
  const text = surface(w);
  const ov = overrides[id] || {};
  // prep question for "be X prep"
  if (isBePhrase(w.english)) {
    const [, adj, prep] = w.english.split(' ');
    const ss = ov.sentences ?? sentencesFor(id);
    const hits = ss.map((s) => { const re = new RegExp(`\\b${esc(adj)} ${esc(prep)}\\b`, 'i'); return re.test(s) ? s.replace(re, `${adj} ___`) : null; }).filter(Boolean);
    if (hits.length < 2) report.push(`${id} ${w.english}: only ${hits.length} prep sentence(s)`);
    const distract = ov.prepDistractors ?? shuffle(PREPS.filter((p) => p !== prep), id).slice(0, 2);
    return {
      box: null,
      mc: { id: `${id}-p1`, wordId: id, kind: 'prep', stem: hits[0] ?? '', answer: prep, options: [prep, ...distract] },
      mc2: hits[1] ? { id: `${id}-p2`, wordId: id, kind: 'prep', stem: hits[1], answer: prep, options: [prep, ...distract] } : null,
    };
  }
  const ss = ov.sentences ?? sentencesFor(id);
  const all = ss.map((s) => blank(s, ov.match ?? text)).filter(Boolean);
  // A blank at the very start would need a capital letter the lowercase answer does not have: avoid those.
  const mid = all.filter((b) => !b.startsWith('___'));
  const blanks = mid.length >= 2 ? mid : [...mid, ...all.filter((b) => b.startsWith('___'))];
  if (blanks.length < 2) report.push(`${id} ${w.english}: only ${blanks.length} usable sentence(s)`);
  const one = (sentence) => { const b = blank(sentence, ov.match ?? text); if (!b) throw new Error(`override for ${id} does not contain the word: ${sentence}`); return b; };
  return {
    box: ov.box ? one(ov.box) : blanks[0] ?? '',
    mcStem: ov.mc ? one(ov.mc) : blanks[1] ?? blanks[0] ?? '',
    answer: ov.answer ?? text,
  };
}

const islands = [];
for (const isl of ISLANDS) {
  const ids = isl.words.map((x) => (typeof x === 'number' ? x : latestId(x)));
  const nLevels = Math.ceil(ids.length / LEVEL_SIZE);
  const per = Math.ceil(ids.length / nLevels);
  const levels = [];
  const allQ = new Map(ids.map((id) => [id, questionsFor(id, isl.id)]));
  for (let L = 0; L < nLevels; L++) {
    const lids = ids.slice(L * per, (L + 1) * per);
    const level = { id: `${isl.id}-${L + 1}`, wordIds: lids, boxA: null, boxB: null, mc: [] };
    if (isl.id === 'phrase') {
      for (const id of lids) {
        const q = allQ.get(id);
        if (q.mc) { level.mc.push(q.mc); if (q.mc2) level.mc.push(q.mc2); }
        else level.mc.push(mcFor(id, q, lids, ids));
      }
    } else {
      const boxIds = lids.filter((id) => !allQ.get(id).mc); // "be X prep" words are asked as preposition questions only
      const half = Math.ceil(boxIds.length / 2);
      const mk = (part, tag) => ({
        id: `${level.id}-${tag}`,
        bank: shuffle(part.map((id) => allQ.get(id).answer), `${level.id}-${tag}`),
        items: part.map((id) => ({ id: `${id}-box`, wordId: id, kind: 'box', stem: allQ.get(id).box, answer: allQ.get(id).answer })),
      });
      level.boxA = mk(boxIds.slice(0, half), 'A');
      level.boxB = mk(boxIds.slice(half), 'B');
      for (const id of lids) { const q = allQ.get(id); level.mc.push(q.mc ?? mcFor(id, q, lids, ids)); }
    }
    levels.push(level);
  }
  islands.push({ id: isl.id, title: isl.title, emoji: isl.emoji, levels });
}

function mcFor(id, q, levelIds, islandIds) {
  const w = byId.get(id);
  const ov = overrides[id] || {};
  if (ov.distractors) return { id: `${id}-mc`, wordId: id, kind: 'mc', stem: q.mcStem, answer: q.answer, options: [q.answer, ...ov.distractors] };
  const pos = posOf(w);
  const isBoxWord = (x) => !isBePhrase(byId.get(x).english);
  const pool = islandIds.filter((x) => x !== id && isBoxWord(x) && posOf(byId.get(x)) === pos).map((x) => (overrides[x]?.answer ?? surface(byId.get(x))));
  const fallback = islandIds.filter((x) => x !== id && isBoxWord(x)).map((x) => overrides[x]?.answer ?? surface(byId.get(x)));
  const cands = [...new Set((pool.length >= 2 ? pool : fallback).filter((t) => t.toLowerCase() !== q.answer.toLowerCase()))];
  return { id: `${id}-mc`, wordId: id, kind: 'mc', stem: q.mcStem, answer: q.answer, options: [q.answer, ...shuffle(cands, id).slice(0, 2)] };
}

const out = `// GENERATED by scripts/examAdventure/build.cjs from the word library and example sentences, then reviewed.
// Do not edit by hand: change scripts/examAdventure/overrides.cjs and rebuild.
import type { AdventureSet } from './types';

const adventure: AdventureSet = ${JSON.stringify({ setId: 'exam-2026-12-24', islands }, null, 2)};

export default adventure;
`;
fs.writeFileSync(path.join(root, 'services/examAdventure/exam-2026-12-30.ts'), out);
console.log(report.length ? 'NEEDS ATTENTION:\n' + report.join('\n') : 'all words have 2+ sentences');
console.log('islands', islands.map((i) => `${i.id}:${i.levels.length} levels`).join(', '));
