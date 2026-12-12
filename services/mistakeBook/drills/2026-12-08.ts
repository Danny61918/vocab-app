import { DrillItem } from './types';
import mistakes from '../data/2026-12-08';

// Practice items grown from the 2026-12-08 weekly test (data/2026-12-08.ts; seeds are looked up by array index, so
// that file's order must not change). One seed per mistake:
//   [0] A Q9   Every morning ... but today ... (present simple vs present continuous)
//   [1] A Q18  Sam's brother ___ (third-person -s when the subject is "X's Y")
//   [2] C Q5   You ___ (always/ lose) your car keys (always before the verb, base verb after You)
//   [3] E-1 Q4 measuring the pulse (10 seconds x 6, BPM = beats per minute)
//   [4] Reading 2 Q2  "all" = the only thing
//   [5] G Q1   so vs because
//   [6] G Q4   copying the name Lucy (not Luck)
// The ambiguous originals (C Q5 "are always losing", E-1 Q4 option (c)) are NOT reused: the drills below only ask
// the plain textbook patterns. Every item was written so that exactly ONE option is acceptable.

const S = {
  habitNow: mistakes[0].id,
  possessiveSubject: mistakes[1].id,
  alwaysBase: mistakes[2].id,
  pulse: mistakes[3].id,
  allMeaning: mistakes[4].id,
  soBecause: mistakes[5].id,
  copyName: mistakes[6].id,
};

const opt = (text: string, misconception?: string) => (misconception ? { text, misconception } : { text });

const drills: DrillItem[] = [
  // ---- [0] 習慣（簡單式）和這一刻／今天正在做（進行式）放在同一句 ----
  {
    id: `${S.habitNow}#v1`, seedMistakeId: S.habitNow, skillIds: ['G.PROG.present_continuous'], kind: 'mc',
    stem: 'Every morning, I ___ my bike to school, but today my dad is driving me.',
    answer: 'ride', distractors: [opt('am riding', 'continuous_for_habit'), opt('rides', '3sg_s_on_I')],
    difficulty: 1, variation: ['context'],
    explanation: 'Every morning（每天早上）是習慣，用現在簡單式；I 配動詞原形 ride。but today my dad is driving me 才是今天這一次，用進行式。',
  },
  {
    id: `${S.habitNow}#v2`, seedMistakeId: S.habitNow, skillIds: ['G.PROG.present_continuous'], kind: 'mc',
    stem: 'Mia usually reads at night, but right now she ___ a book on the bus.',
    answer: 'is reading', distractors: [opt('reads', 'simple_for_now'), opt('read', 'simple_for_now')],
    difficulty: 1, variation: ['context'],
    explanation: 'right now（現在這一刻）表示正在發生，用現在進行式 be + V-ing；she 是一個人，be 動詞用 is：is reading。',
  },
  {
    id: `${S.habitNow}#v3`, seedMistakeId: S.habitNow, skillIds: ['G.PROG.present_continuous'], kind: 'mc',
    stem: 'My grandma ___ tea every afternoon, but right now she is drinking juice.',
    answer: 'drinks', distractors: [opt('is drinking', 'continuous_for_habit'), opt('drink', '3sg_no_s')],
    difficulty: 1, variation: ['context', 'subject'],
    explanation: 'every afternoon（每天下午）是習慣，用現在簡單式；My grandma 是一個人（she），動詞要加 s：drinks。',
  },
  {
    id: `${S.habitNow}#v4`, seedMistakeId: S.habitNow, skillIds: ['G.PROG.present_continuous'], kind: 'mc',
    stem: 'The twins usually play football after school, but at the moment they ___ video games.',
    answer: 'are playing', distractors: [opt('plays', 'simple_for_now'), opt('play', 'simple_for_now')],
    difficulty: 2, variation: ['context', 'subject'],
    explanation: 'at the moment（現在這一刻）要用現在進行式 be + V-ing；The twins 是兩個人（they），be 動詞用 are：are playing。',
  },

  // ---- [1] Sam's brother = he：所有格後面的名詞才是主詞 ----
  {
    id: `${S.possessiveSubject}#v1`, seedMistakeId: S.possessiveSubject, skillIds: ['G.SVA.third_person_s'], kind: 'mc',
    stem: "Lily's brother ___ to school by bike every day.",
    answer: 'goes', distractors: [opt('go', '3sg_no_s_after_possessive'), opt('gos', 'spelling_es')],
    difficulty: 1, variation: ['subject'],
    explanation: "Lily's brother 是一個男生（he），every day 是習慣，用現在簡單式，動詞要加 -es：goes（go 的第三人稱是 goes，不是 gos）。",
  },
  {
    id: `${S.possessiveSubject}#v2`, seedMistakeId: S.possessiveSubject, skillIds: ['G.SVA.third_person_s'], kind: 'mc',
    stem: "My mom's friend ___ English at a school on Mondays.",
    answer: 'teaches', distractors: [opt('teach', '3sg_no_s_after_possessive'), opt('teachs', 'spelling_es')],
    difficulty: 2, variation: ['subject'],
    explanation: "My mom's friend 是一個人（he 或 she），動詞加 -es：teach 結尾是 ch，要加 es，變成 teaches。",
  },
  {
    id: `${S.possessiveSubject}#v3`, seedMistakeId: S.possessiveSubject, skillIds: ['G.SVA.third_person_s'], kind: 'mc',
    stem: "Jack's dog ___ in the yard every morning.",
    answer: 'runs', distractors: [opt('run', '3sg_no_s_after_possessive'), opt('is runs', 'be_plus_verb')],
    difficulty: 1, variation: ['subject'],
    explanation: "Jack's dog 是一隻狗（it），every morning 表示習慣，用現在簡單式，動詞加 s：runs。一句話只能有一個動詞，is 和 runs 不能放在一起。",
  },
  {
    id: `${S.possessiveSubject}#v4`, seedMistakeId: S.possessiveSubject, skillIds: ['G.SVA.third_person_s'], kind: 'mc',
    stem: "Anna's parents ___ at a bank.",
    answer: 'work', distractors: [opt('works', '3sg_s_on_plural'), opt('is work', 'be_plus_base')],
    difficulty: 2, variation: ['subject'],
    explanation: "Anna's parents 是兩個人（they），複數主詞配動詞原形：work，不加 s。主詞是 parents，不是 Anna。",
  },

  // ---- [2] always 放在一般動詞前面，You 後面用原形 ----
  {
    id: `${S.alwaysBase}#v1`, seedMistakeId: S.alwaysBase, skillIds: ['G.ADV.frequency_position', 'G.SVA.I_you_base'], kind: 'mc',
    stem: 'Not again! You ___ your umbrella at home.',
    answer: 'always leave', distractors: [opt('leave always', 'adverb_after_verb'), opt('always leaves', '3sg_s_on_you')],
    difficulty: 1, variation: ['subject'],
    explanation: 'always 要放在一般動詞前面：always leave；主詞是 You，動詞用原形 leave，不加 s。',
  },
  {
    id: `${S.alwaysBase}#v2`, seedMistakeId: S.alwaysBase, skillIds: ['G.ADV.frequency_position', 'G.SVA.third_person_s'], kind: 'mc',
    stem: 'My brother is so messy. He ___ his socks on the floor.',
    answer: 'always leaves', distractors: [opt('leaves always', 'adverb_after_verb'), opt('always leave', '3sg_no_s')],
    difficulty: 2, variation: ['subject'],
    explanation: 'always 放在一般動詞前面；主詞 He 是一個人，動詞要加 s：always leaves。',
  },
  {
    id: `${S.alwaysBase}#v3`, seedMistakeId: S.alwaysBase, skillIds: ['G.ADV.frequency_position', 'G.SVA.plural_subject'], kind: 'mc',
    stem: 'Ben and Tom are good friends. They ___ lunch together.',
    answer: 'always eat', distractors: [opt('eat always', 'adverb_after_verb'), opt('always eats', '3sg_s_on_plural')],
    difficulty: 1, variation: ['subject'],
    explanation: 'always 放在一般動詞前面；They 是複數，動詞用原形，不加 s：always eat。',
  },

  // ---- [3] 量脈搏：10 秒 × 6 = 每分鐘 ----
  {
    id: `${S.pulse}#v1`, seedMistakeId: S.pulse, skillIds: ['R.CLIL.science'], kind: 'mc',
    stem: 'To find your BPM, count your pulse for 10 seconds and multiply the number by ___.',
    answer: '6', distractors: [opt('10', 'confuse_seconds'), opt('60', 'confuse_seconds')],
    difficulty: 1, variation: ['context'],
    explanation: '1 分鐘有 60 秒，10 秒是 1 分鐘的六分之一，所以 10 秒的心跳數要乘以 6（10 × 6 = 60 秒）。',
  },
  {
    id: `${S.pulse}#v2`, seedMistakeId: S.pulse, skillIds: ['R.CLIL.science'], kind: 'mc',
    stem: 'BPM stands for beats per ___.',
    answer: 'minute', distractors: [opt('month', 'bpm_month'), opt('second', 'bpm_second')],
    difficulty: 1, variation: ['context'],
    explanation: 'BPM 是 Beats Per Minute 的縮寫，意思是「每分鐘幾下」，不是每個月（month），也不是每秒（second）。',
  },
  {
    id: `${S.pulse}#v3`, seedMistakeId: S.pulse, skillIds: ['R.CLIL.science'], kind: 'mc',
    stem: 'Tom counts 12 beats in 10 seconds. His pulse rate is ___ BPM.',
    answer: '72', distractors: [opt('22', 'add_instead'), opt('120', 'times_10')],
    difficulty: 2, variation: ['context'],
    explanation: '10 秒數到 12 下，乘以 6：12 × 6 = 72，所以每分鐘 72 下（72 BPM）。',
  },
  {
    id: `${S.pulse}#v4`, seedMistakeId: S.pulse, skillIds: ['R.CLIL.science'], kind: 'mc',
    stem: 'Mia counts 15 beats in 10 seconds. Her pulse rate is ___ BPM.',
    answer: '90', distractors: [opt('25', 'add_instead'), opt('150', 'times_10')],
    difficulty: 2, variation: ['context'],
    explanation: '10 秒數到 15 下，乘以 6：15 × 6 = 90，所以每分鐘 90 下（90 BPM）。',
  },

  // ---- [4] all she needs is butter = 她唯一需要的是奶油 ----
  {
    id: `${S.allMeaning}#v1`, seedMistakeId: S.allMeaning, skillIds: ['V.POLYSEMY'], kind: 'mc',
    stem: 'The sentence "All I want for lunch is a sandwich" means "I ___ want a sandwich for lunch."',
    answer: 'only', distractors: [opt('also', 'all_as_also'), opt('never', 'all_as_never')],
    difficulty: 2, variation: ['context'],
    explanation: 'All I want is ... 的 all 是「唯一的東西」：我唯一想要的是三明治，也就是「我只想要三明治」（only）。',
  },
  {
    id: `${S.allMeaning}#v2`, seedMistakeId: S.allMeaning, skillIds: ['V.POLYSEMY'], kind: 'mc',
    stem: 'The sentence "All we need now is a map" means "We ___ need a map now."',
    answer: 'only', distractors: [opt('also', 'all_as_also'), opt('never', 'all_as_never')],
    difficulty: 2, variation: ['context'],
    explanation: 'All we need is a map：我們現在唯一需要的就是一張地圖，意思是「只需要地圖」（only）。',
  },
  {
    id: `${S.allMeaning}#v3`, seedMistakeId: S.allMeaning, skillIds: ['V.POLYSEMY'], kind: 'mc',
    stem: 'In the sentence "All Lucy wants is a rest", the word "all" means ___.',
    answer: 'the only thing', distractors: [opt('everyone', 'all_as_everyone'), opt('every day', 'all_as_every_day')],
    difficulty: 2, variation: ['context'],
    explanation: '"All Lucy wants is a rest" 是「Lucy 唯一想要的是休息」，all 在這裡是「唯一的東西」（the only thing）。',
  },

  // ---- [5] so 接結果、because 接原因 ----
  {
    id: `${S.soBecause}#v1`, seedMistakeId: S.soBecause, skillIds: ['G.CONJ.so_because'], kind: 'mc',
    stem: 'Mia has a bad cold, ___ she stays at home.',
    answer: 'so', distractors: [opt('because', 'because_for_result'), opt('but', 'but_for_result')],
    difficulty: 1, variation: ['context'],
    explanation: '感冒是原因，待在家是結果。so 的後面接結果：Mia has a bad cold, so she stays at home.',
  },
  {
    id: `${S.soBecause}#v2`, seedMistakeId: S.soBecause, skillIds: ['G.CONJ.so_because'], kind: 'mc',
    stem: 'Mia stays at home ___ she has a bad cold.',
    answer: 'because', distractors: [opt('so', 'so_for_reason'), opt('but', 'but_for_reason')],
    difficulty: 1, variation: ['context'],
    explanation: 'because 的後面接原因：she has a bad cold 是 Mia 待在家的原因。',
  },
  {
    id: `${S.soBecause}#v3`, seedMistakeId: S.soBecause, skillIds: ['G.CONJ.so_because'], kind: 'mc',
    stem: 'It was raining hard, ___ we played inside.',
    answer: 'so', distractors: [opt('because', 'because_for_result'), opt('but', 'but_for_result')],
    difficulty: 1, variation: ['context'],
    explanation: '下大雨是原因，我們在裡面玩是結果，so 的後面接結果：It was raining hard, so we played inside.',
  },
  {
    id: `${S.soBecause}#v4`, seedMistakeId: S.soBecause, skillIds: ['G.CONJ.so_because'], kind: 'mc',
    stem: "Anna can't go to the party ___ she is sick.",
    answer: 'because', distractors: [opt('so', 'so_for_reason'), opt('but', 'but_for_reason')],
    difficulty: 1, variation: ['context'],
    explanation: "she is sick（生病）是 Anna 不能去派對的原因，because 的後面接原因。",
  },
  {
    id: `${S.soBecause}#v5`, seedMistakeId: S.soBecause, skillIds: ['G.CONJ.so_because'], kind: 'mc',
    stem: 'The test was very easy, ___ everyone got a high score.',
    answer: 'so', distractors: [opt('because', 'because_for_result'), opt('but', 'but_for_result')],
    difficulty: 2, variation: ['context'],
    explanation: '考試很簡單是原因，大家都考高分是結果，所以用 so：The test was very easy, so everyone got a high score.',
  },

  {
    id: `${S.soBecause}#v6`, seedMistakeId: S.soBecause, skillIds: ['G.CONJ.so_because'], kind: 'mc',
    stem: 'Jack went to bed early ___ he was very tired.',
    answer: 'because', distractors: [opt('so', 'so_for_reason'), opt('but', 'but_for_reason')],
    difficulty: 2, variation: ['context'],
    explanation: 'he was very tired（很累）是 Jack 早睡的原因，because 的後面接原因。',
  },

  // ---- [6] 抄人名要逐字母對 ----
  {
    id: `${S.copyName}#v1`, seedMistakeId: S.copyName, skillIds: ['M.SPELL.careful_copy'], kind: 'mc',
    stem: 'The new girl in our class is called Lucy. I like ___ very much.',
    answer: 'Lucy', distractors: [opt('Luck', 'copy_wrong_word'), opt('Lusy', 'copy_wrong_letter')],
    difficulty: 1, variation: ['context'],
    explanation: '題目說這個女生叫 Lucy，抄的時候要一個字母一個字母對：L-u-c-y。Luck（運氣）是另一個字，Lusy 是拼錯的。',
  },
  {
    id: `${S.copyName}#v2`, seedMistakeId: S.copyName, skillIds: ['M.SPELL.careful_copy'], kind: 'mc',
    stem: 'I wish you good ___ on the test!',
    answer: 'luck', distractors: [opt('Lucy', 'copy_wrong_word'), opt('lock', 'copy_wrong_letter')],
    difficulty: 1, variation: ['context'],
    explanation: 'good luck 是「祝你好運」；Lucy 是人名，lock 是「鎖」。luck 和 Lucy 只差最後一個字母，抄寫時要看清楚。',
  },
];

export default drills;
