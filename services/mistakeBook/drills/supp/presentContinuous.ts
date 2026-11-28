import { DrillItem, DrillOption } from '../types';

// Present-continuous practice bank (2026-11-28), written after the 11/24 weekly test showed the skill is a recurring weak spot
// (also 10/13, 10/22, 10/28, 11/20). Design (reviewed by the advisor model):
//   * 36 items = 6 sub-areas x 6 (difficulty 1,1,2,2,3,3 in each), about 2 weeks of daily practice at 2-3 items a day.
//   * 12 items (a third) have a SIMPLE-present answer on purpose: the child's C3 mistake was choosing "are you going" where
//     "How often" needs the simple present, so a bank where every answer is be + V-ing would teach the wrong habit.
//   * Every stem carries an explicit cue (Look! / Listen! / now / right now / at the moment, or every... / usually / How often)
//     so exactly one answer fits. No stative verbs (like, want, know) are used in the continuous.
//   * Every distractor carries the misconception it stands for. Stems are short and use names and places from her papers.
// Sub-areas: A complete form, B be agreement (plural / compound subjects), C negatives, D questions, E -ing spelling,
//            F simple vs continuous by time cue (matched pairs).
// The primary skill (skillIds[0]) must stay G.PROG.present_continuous: the scheduler groups items by it.
// Every item must still be blind-solved by a second model and spot-checked by the parent (TASKS.md GATE-A).

const o = (text: string, misconception: string): DrillOption => ({ text, misconception });
const S = ['G.PROG.present_continuous'];

const items: DrillItem[] = [
  // ---- A. complete form: be + V-ing (and a simple-present contrast) ----
  {
    id: 'prog.pc#v1', skillIds: S, kind: 'mc', stem: 'Look! The cat ___ on the sofa.', answer: 'is sleeping',
    distractors: [o('sleeping', 'missing_be'), o('is sleep', 'missing_ing'), o('sleeps', 'simple_for_now')],
    difficulty: 1, variation: ['context'],
    explanation: 'Look!（你看！）表示「現在正在發生」，要用現在進行式 be + V-ing：is sleeping。sleeping 少了 is，is sleep 少了 -ing，sleeps 是平常的習慣。',
  },
  {
    id: 'prog.pc#v2', skillIds: S, kind: 'mc', stem: 'Listen! The birds ___ in the tree.', answer: 'are singing',
    distractors: [o('singing', 'missing_be'), o('are sing', 'missing_ing'), o('sing', 'simple_for_now')],
    difficulty: 1, variation: ['context'],
    explanation: 'Listen!（聽！）表示現在正在發生，用 be + V-ing。birds 是複數，所以 are singing。',
  },
  {
    id: 'prog.pc#v3', skillIds: S, kind: 'mc', stem: 'Mia ___ her homework at the moment.', answer: 'is doing',
    distractors: [o('doing', 'missing_be'), o('is do', 'missing_ing'), o('does', 'simple_for_now')],
    difficulty: 2, variation: ['context'],
    explanation: 'at the moment（此刻）要用現在進行式。Mia 是單數，用 is doing。does 是平常會做的事，doing 前面少了 is。',
  },
  {
    id: 'prog.pc#v4', skillIds: S, kind: 'mc', stem: 'Mia ___ her homework every evening.', answer: 'does',
    distractors: [o('is doing', 'continuous_for_habit'), o('do', '3sg_s_missing'), o('doing', 'missing_be')],
    difficulty: 2, variation: ['context'],
    explanation: 'every evening（每天晚上）是習慣，用現在簡單式。Mia 是第三人稱單數，do 要變成 does。is doing 是「正在做」，不是每天的習慣。',
  },
  {
    id: 'prog.pc#v5', skillIds: S, kind: 'mc', stem: 'The students ___ a test in the classroom right now.', answer: 'are taking',
    distractors: [o('is taking', 'wrong_be'), o('are take', 'missing_ing'), o('take', 'simple_for_now')],
    difficulty: 3, variation: ['context'],
    explanation: 'right now（現在）用現在進行式。students 是複數，用 are taking。',
  },
  {
    id: 'prog.pc#v6', skillIds: S, kind: 'mc', stem: 'The students ___ a test every Friday.', answer: 'take',
    distractors: [o('takes', '3sg_s_on_plural'), o('are taking', 'continuous_for_habit'), o('taking', 'missing_be')],
    difficulty: 3, variation: ['context'],
    explanation: 'every Friday（每個星期五）是固定的習慣，用現在簡單式。students 是複數，動詞用原形 take，不加 s。',
  },

  // ---- B. be agreement with plural / compound subjects (and simple-present contrast) ----
  {
    id: 'prog.pc#v7', skillIds: S, kind: 'mc', stem: 'The boys ___ soccer in the park now.', answer: 'are playing',
    distractors: [o('is playing', 'wrong_be'), o('am playing', 'wrong_be'), o('be playing', 'bare_be')],
    difficulty: 1, variation: ['subject'],
    explanation: 'The boys 是複數（很多個男生），be 動詞用 are：are playing。',
  },
  {
    id: 'prog.pc#v8', skillIds: S, kind: 'mc', stem: 'Tom and Ben ___ a movie at the moment.', answer: 'are watching',
    distractors: [o('is watching', 'wrong_be'), o('am watching', 'wrong_be'), o('watching', 'missing_be')],
    difficulty: 1, variation: ['subject'],
    explanation: 'Tom and Ben 是兩個人，要用 are：are watching。',
  },
  {
    id: 'prog.pc#v9', skillIds: ['G.PROG.present_continuous', 'G.BE.agreement'], kind: 'mc', stem: 'My sister and I ___ the dishes right now.', answer: 'are washing',
    distractors: [o('is washing', 'wrong_be'), o('am washing', 'wrong_be'), o('are wash', 'missing_ing')],
    difficulty: 2, variation: ['subject'],
    explanation: 'My sister and I 是「我和姐姐」兩個人，要用 are。right now 表示現在，所以 are washing。',
  },
  {
    id: 'prog.pc#v10', skillIds: ['G.PROG.present_continuous', 'G.SVA.compound_subject'], kind: 'mc', stem: 'My sister and I ___ the dishes every night.', answer: 'wash',
    distractors: [o('washes', '3sg_s_on_plural'), o('are washing', 'continuous_for_habit'), o('washing', 'missing_be')],
    difficulty: 2, variation: ['subject'],
    explanation: 'every night（每天晚上）是習慣，用現在簡單式。My sister and I 是兩個人，動詞用原形 wash，不加 es。',
  },
  {
    id: 'prog.pc#v11', skillIds: S, kind: 'mc', stem: 'I ___ my room at the moment.', answer: 'am cleaning',
    distractors: [o('is cleaning', 'wrong_be'), o('are cleaning', 'wrong_be'), o('cleaning', 'missing_be')],
    difficulty: 3, variation: ['subject'],
    explanation: '主詞是 I，be 動詞固定用 am：am cleaning。',
  },
  {
    id: 'prog.pc#v12', skillIds: S, kind: 'mc', stem: 'The children ___ to school by bus every day.', answer: 'go',
    distractors: [o('goes', '3sg_s_on_plural'), o('are going', 'continuous_for_habit'), o('going', 'missing_be')],
    difficulty: 3, variation: ['subject'],
    explanation: 'every day（每天）是習慣，用現在簡單式。children 是複數，動詞用原形 go，不加 es。',
  },

  // ---- C. negatives ----
  {
    id: 'prog.pc#v13', skillIds: S, kind: 'mc', stem: 'The baby ___ now. She is awake.', answer: "isn't sleeping",
    distractors: [o("isn't sleep", 'missing_ing'), o("doesn't sleeping", 'wrong_aux'), o('not sleeping', 'missing_be')],
    difficulty: 1, variation: ['polarity'],
    explanation: "now（現在）要用現在進行式，否定是 be + not + V-ing：isn't sleeping。isn't sleep 少了 -ing，doesn't sleeping 助動詞用錯，not sleeping 前面缺 is。",
  },
  {
    id: 'prog.pc#v14', skillIds: S, kind: 'mc', stem: 'The boys ___ under the tree now. They are standing behind it.', answer: "aren't sitting",
    distractors: [o("aren't sit", 'missing_ing'), o("don't sitting", 'wrong_aux'), o("isn't sitting", 'wrong_be')],
    difficulty: 1, variation: ['polarity'],
    explanation: "boys 是複數，否定用 aren't；sit 要重複字尾 t 再加 -ing：sitting。所以是 aren't sitting。",
  },
  {
    id: 'prog.pc#v15', skillIds: S, kind: 'mc', stem: 'I ___ my bike at the moment. It is in the garage.', answer: 'am not riding',
    distractors: [o('am not ride', 'missing_ing'), o("don't riding", 'wrong_aux'), o('not riding', 'missing_be')],
    difficulty: 2, variation: ['polarity'],
    explanation: 'at the moment 要用現在進行式，主詞 I 用 am，否定是 am not + V-ing：am not riding。',
  },
  {
    id: 'prog.pc#v16', skillIds: ['G.PROG.present_continuous', 'G.NEG.dont_doesnt'], kind: 'mc', stem: 'Mia ___ lunch at school every day. She eats at home.', answer: "doesn't eat",
    distractors: [o("isn't eating", 'continuous_for_habit'), o("don't eat", '3sg_dont'), o("doesn't eating", 'wrong_aux')],
    difficulty: 2, variation: ['polarity'],
    explanation: "every day（每天）是習慣，用現在簡單式。Mia 是單數，否定用 doesn't + 動詞原形：doesn't eat。",
  },
  {
    id: 'prog.pc#v17', skillIds: S, kind: 'mc', stem: 'My parents ___ at home now. They are at the museum.', answer: "aren't staying",
    distractors: [o("isn't staying", 'wrong_be'), o("don't staying", 'wrong_aux'), o("aren't stay", 'missing_ing')],
    difficulty: 3, variation: ['polarity'],
    explanation: "parents 是複數，否定用 aren't；now 表示現在，動詞加 -ing：aren't staying。",
  },
  {
    id: 'prog.pc#v18', skillIds: ['G.PROG.present_continuous', 'G.NEG.dont_doesnt'], kind: 'mc', stem: 'Peter ___ to school by bike. He takes the bus every day.', answer: "doesn't ride",
    distractors: [o("isn't riding", 'continuous_for_habit'), o("don't ride", '3sg_dont'), o("doesn't riding", 'wrong_aux')],
    difficulty: 3, variation: ['polarity'],
    explanation: "every day（每天）是習慣，用現在簡單式。Peter 是單數，否定用 doesn't + 動詞原形：doesn't ride。",
  },

  // ---- D. questions ----
  {
    id: 'prog.pc#v19', skillIds: S, kind: 'mc', stem: '___ they listening to music at the moment?', answer: 'Are',
    distractors: [o('Do', 'do_with_ing'), o('Is', 'wrong_be'), o('Does', 'do_with_ing')],
    difficulty: 1, variation: ['question'],
    explanation: '現在進行式的問句，把 be 動詞放到最前面：Are they listening…? they 是複數，用 Are。',
  },
  {
    id: 'prog.pc#v20', skillIds: S, kind: 'mc', stem: '___ Mia reading a book right now?', answer: 'Is',
    distractors: [o('Does', 'do_with_ing'), o('Are', 'wrong_be'), o('Do', 'do_with_ing')],
    difficulty: 1, variation: ['question'],
    explanation: '後面是 reading（有 -ing），表示現在進行式，問句用 be 動詞開頭。Mia 是單數，用 Is。',
  },
  {
    id: 'prog.pc#v21', skillIds: S, kind: 'mc', stem: 'Look! Why ___ the people running?', answer: 'are',
    distractors: [o('do', 'do_with_ing'), o('is', 'wrong_be'), o('does', 'do_with_ing')],
    difficulty: 2, variation: ['question'],
    explanation: '疑問詞 Why 後面接 be 動詞，再接主詞和 -ing：Why are the people running? people 是複數，用 are。',
  },
  {
    id: 'prog.pc#v22', skillIds: S, kind: 'mc', stem: 'What ___ Ben doing now?', answer: 'is',
    distractors: [o('does', 'do_with_ing'), o('are', 'wrong_be'), o('do', 'do_with_ing')],
    difficulty: 2, variation: ['question'],
    explanation: 'doing 有 -ing，用 be 動詞問：What is Ben doing? Ben 是單數，用 is。',
  },
  {
    id: 'prog.pc#v23', skillIds: ['G.PROG.present_continuous', 'G.PS.does_question_base'], kind: 'mc', stem: '___ Mia usually walk to school?', answer: 'Does',
    distractors: [o('Is', 'be_with_base_verb'), o('Do', '3sg_do'), o('Are', 'be_with_base_verb')],
    difficulty: 3, variation: ['question'],
    explanation: 'usually（通常）是習慣，用現在簡單式。後面 walk 沒有 -ing，問句用 Do／Does；Mia 是單數，用 Does。',
  },
  {
    id: 'prog.pc#v24', skillIds: ['G.PROG.present_continuous', 'G.PS.does_question_base'], kind: 'mc', stem: 'How often ___ your friends play basketball?', answer: 'do',
    distractors: [o('are', 'be_with_base_verb'), o('does', '3sg_does_on_plural'), o('is', 'be_with_base_verb')],
    difficulty: 3, variation: ['question'],
    explanation: 'How often（多久一次）問的是習慣，用現在簡單式。friends 是複數，用 do：How often do your friends play basketball?',
  },

  // ---- E. -ing spelling ----
  {
    id: 'prog.pc#v25', skillIds: ['G.PROG.present_continuous', 'M.SPELL.ing_form'], kind: 'mc', stem: 'The boys are ___ under the tree now.', answer: 'sitting',
    distractors: [o('siting', 'no_double_consonant'), o('sit', 'missing_ing'), o('sited', 'wrong_ending')],
    difficulty: 1, variation: ['verb'],
    explanation: 'sit 的字尾是「短母音 + 一個子音」，加 -ing 要把 t 寫兩次：sitting。',
  },
  {
    id: 'prog.pc#v26', skillIds: ['G.PROG.present_continuous', 'M.SPELL.ing_form'], kind: 'mc', stem: 'Look! The people are ___ to the bus.', answer: 'running',
    distractors: [o('runing', 'no_double_consonant'), o('run', 'missing_ing'), o('ranning', 'wrong_ending')],
    difficulty: 1, variation: ['verb'],
    explanation: 'run 要把 n 寫兩次再加 -ing：running。',
  },
  {
    id: 'prog.pc#v27', skillIds: ['G.PROG.present_continuous', 'M.SPELL.ing_form'], kind: 'mc', stem: 'The sun is ___ in the sky now.', answer: 'shining',
    distractors: [o('shinning', 'wrongly_doubled'), o('shineing', 'no_drop_e'), o('shine', 'missing_ing')],
    difficulty: 2, variation: ['verb'],
    explanation: 'shine 最後是 e，加 -ing 要先去掉 e：shining。不用把 n 寫兩次。',
  },
  {
    id: 'prog.pc#v28', skillIds: ['G.PROG.present_continuous', 'M.SPELL.ing_form'], kind: 'mc', stem: 'I am ___ my hair at the moment.', answer: 'drying',
    distractors: [o('driing', 'wrong_y_rule'), o('dryng', 'dropped_i'), o('dry', 'missing_ing')],
    difficulty: 2, variation: ['verb'],
    explanation: 'dry 最後是 y，直接加 -ing 就好：drying。y 不用變 i。',
  },
  {
    id: 'prog.pc#v29', skillIds: ['G.PROG.present_continuous', 'M.SPELL.ing_form'], kind: 'mc', stem: 'Mom is ___ a cake right now.', answer: 'making',
    distractors: [o('makeing', 'no_drop_e'), o('makking', 'wrongly_doubled'), o('make', 'missing_ing')],
    difficulty: 3, variation: ['verb'],
    explanation: 'make 最後是 e，要先去掉 e 再加 -ing：making。',
  },
  {
    id: 'prog.pc#v30', skillIds: ['G.PROG.present_continuous', 'M.SPELL.ing_form'], kind: 'mc', stem: 'Peter is ___ a letter at the moment.', answer: 'writing',
    distractors: [o('writeing', 'no_drop_e'), o('writting', 'wrongly_doubled'), o('write', 'missing_ing')],
    difficulty: 3, variation: ['verb'],
    explanation: 'write 最後是 e，要先去掉 e 再加 -ing：writing。',
  },

  // ---- F. simple present vs present continuous, decided by the time cue (matched pairs) ----
  {
    id: 'prog.pc#v31', skillIds: S, kind: 'mc', stem: 'Look! Tom ___ to the bus.', answer: 'is running',
    distractors: [o('runs', 'simple_for_now'), o('running', 'missing_be'), o('is run', 'missing_ing')],
    difficulty: 1, variation: ['context'],
    explanation: 'Look!（你看！）表示現在正在發生，用 is running。',
  },
  {
    id: 'prog.pc#v32', skillIds: S, kind: 'mc', stem: 'Tom ___ to the bus every morning.', answer: 'runs',
    distractors: [o('is running', 'continuous_for_habit'), o('run', '3sg_s_missing'), o('running', 'missing_be')],
    difficulty: 1, variation: ['context'],
    explanation: 'every morning（每天早上）是習慣，用現在簡單式。Tom 是單數，run 要加 s：runs。',
  },
  {
    id: 'prog.pc#v33', skillIds: ['G.PROG.present_continuous', 'G.PS.does_question_base'], kind: 'mc', stem: 'How often ___ you go to the library?', answer: 'do',
    distractors: [o('are', 'continuous_for_habit'), o('does', '3sg_does_on_you'), o('is', 'continuous_for_habit')],
    difficulty: 2, variation: ['context'],
    explanation: 'How often（多久一次）問的是習慣，用現在簡單式：How often do you go…? 不是 are you going。',
  },
  {
    id: 'prog.pc#v34', skillIds: S, kind: 'mc', stem: 'Mia ___ her teeth every night.', answer: 'brushes',
    distractors: [o('is brushing', 'continuous_for_habit'), o('brush', '3sg_s_missing'), o('brushing', 'missing_be')],
    difficulty: 2, variation: ['context'],
    explanation: 'every night（每天晚上）是習慣，用現在簡單式。Mia 是單數，brush 結尾是 sh，要加 es：brushes。',
  },
  {
    id: 'prog.pc#v35', skillIds: S, kind: 'mc', stem: 'Right now, my dad ___ the car.', answer: 'is washing',
    distractors: [o('washes', 'simple_for_now'), o('wash', 'simple_for_now'), o('washing', 'missing_be')],
    difficulty: 3, variation: ['context'],
    explanation: 'Right now（現在）表示正在做，用現在進行式：is washing。',
  },
  {
    id: 'prog.pc#v36', skillIds: S, kind: 'mc', stem: 'My dad ___ the car on Sundays.', answer: 'washes',
    distractors: [o('is washing', 'continuous_for_habit'), o('wash', '3sg_s_missing'), o('washing', 'missing_be')],
    difficulty: 3, variation: ['context'],
    explanation: 'on Sundays（每個星期天）是習慣，用現在簡單式。dad 是單數，wash 結尾是 sh，要加 es：washes。',
  },
];

export default items;
