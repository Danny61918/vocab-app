// Two small helpers for the grammar battle's wrong-answer dialog:
//  1. shortReminder(): the first sentence(s) of a rule, so a wrong answer shows a few words instead of a paragraph.
//  2. recordGrammarAnswer(): remembers wrong answers per rule across battles; the second wrong answer on the same rule
//     without a right one in between means she is stuck, and the dialog then offers the full explanation and the lesson.

const KEY = 'vocab_grammar_stuck';
const STALE_MS = 7 * 24 * 3600 * 1000;
export const STUCK_AFTER = 2;

type Store = Record<string, { n: number; t: number }>;

const load = (): Store => {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? '{}') as Store;
  } catch {
    return {};
  }
};

const save = (s: Store) => {
  try {
    localStorage.setItem(KEY, JSON.stringify(s));
  } catch {
    /* storage unavailable: just no stuck detection */
  }
};

// Returns true when this wrong answer is the STUCK_AFTER-th on the same rule (and then starts counting again).
export const recordGrammarAnswer = (ruleKey: string, correct: boolean, now = Date.now()): boolean => {
  const store = load();
  const cur = store[ruleKey];
  const n = cur && now - cur.t < STALE_MS ? cur.n : 0;
  if (correct) {
    if (cur) {
      delete store[ruleKey];
      save(store);
    }
    return false;
  }
  if (n + 1 >= STUCK_AFTER) {
    delete store[ruleKey];
    save(store);
    return true;
  }
  store[ruleKey] = { n: n + 1, t: now };
  save(store);
  return false;
};

// Keep whole sentences while the total stays short; the first sentence is always kept.
export const SHORT_LIMIT = 70;
export const shortReminder = (text: string): { short: string; hasMore: boolean } => {
  const parts = text.match(/[^。！？.!?]+[。！？.!?]?/g)?.map((s) => s.trim()).filter(Boolean) ?? [text];
  let short = parts[0] ?? text;
  let used = 1;
  while (used < parts.length && (short + parts[used]).length <= SHORT_LIMIT) {
    short += parts[used];
    used += 1;
  }
  return { short, hasMore: used < parts.length };
};
