import { ReviewChapter } from '../types';

// Grammar teaching chapter (not a textbook passage): 現在進行式. Wording follows the school's teaching as confirmed by the
// teacher (clue words in the order now / right now -> at the moment -> at present -> Look! / Listen! / Watch out!, and the
// three -ing spelling rules: plain +ing, double the last consonant after consonant-vowel-consonant, drop the silent e) and
// the rule sentences the grammar challenge shows after a wrong answer (services/grammar/presentContinuous*.ts). Built for the
// mistake-book cluster: missing be, wrong be, -ing spelling, simple vs continuous. Every question was blind-solved by a second
// model before shipping.
const chapter: ReviewChapter = {
  id: 'grammar-present-continuous',
  kind: 'grammar',
  title: '現在進行式 (Present Continuous)',
  sourceRef: '學校文法書 P.44',
  sourceText:
    'Look! The cat is sleeping. / Listen! The birds are singing. / Watch out! The car is coming.\n' +
    'Tom is eating lunch at the moment. / They are playing video games at present.\n' +
    "The boys aren't sitting under the tree. / Is Ben drawing? / Why are the people running?\n" +
    'Tom runs to the bus every morning. / Look! Tom is running to the bus.',
  notes: [
    {
      title: '📌 線索字：現在、此刻、正在發生',
      body: '老師的整理順序：now / right now → at the moment → at present → Look! / Listen! / Watch out!。看到這些字，動作「正在發生」，用 be + V-ing。',
      examples: [
        { text: 'Look! The cat is sleeping.', speak: 'Look! The cat is sleeping.' },
        { text: 'Tom is eating lunch at the moment.', speak: 'Tom is eating lunch at the moment.' },
        { text: 'They are playing video games at present.', speak: 'They are playing video games at present.' },
      ],
    },
    {
      title: '📌 be 動詞要配對',
      body: 'I → am；he / she / it / 一個人 / 一個東西 → is；you / we / they / 兩個以上 → are。後面接 V-ing。',
      examples: [
        { text: 'I am reading. / She is dancing. / The boys are jumping.', speak: 'I am reading. She is dancing. The boys are jumping.' },
      ],
    },
    {
      title: '📌 -ing 怎麼拼（學校教過三種）',
      body: '一般動詞直接加 ing：eat → eating、play → playing、dry → drying。\n字尾是 e → 去 e 再加 ing：make → making、dance → dancing、shine → shining。\n子音 + 母音 + 子音結尾的短字 → 重複最後一個子音再加 ing：run → running、sit → sitting、swim → swimming。',
      examples: [
        { text: 'make → making', speak: 'making' },
        { text: 'run → running', speak: 'running' },
        { text: 'sit → sitting', speak: 'sitting' },
      ],
    },
    {
      title: '📌 簡單式還是進行式？看線索字',
      body: 'every day / every morning / on Sundays / How often → 習慣 → 現在簡單式。\nnow / at the moment / Look! / Listen! → 正在發生 → 現在進行式。',
      examples: [
        { text: 'Tom runs to the bus every morning.', speak: 'Tom runs to the bus every morning.' },
        { text: 'Look! Tom is running to the bus.', speak: 'Look! Tom is running to the bus.' },
      ],
    },
  ],
  lesson: {
    title: '現在進行式：一步一步學',
    intro: '上完這堂課，你會知道什麼時候用現在進行式、be 動詞怎麼配、-ing 怎麼拼。',
    steps: [
      {
        id: 'pc-0',
        title: '做題前：先圈主詞、再圈線索字',
        zh: '老師的方法：做題前，先在題目上做記號。\n1. 圈主詞，旁邊寫 I / he / she / it / they / we（The cats → they）。\n2. 圈時間線索字：now、at the moment、at present、Look!、Listen! → 正在發生。\n3. 再決定 be 動詞：they → are，he / she / it → is，I → am，後面接 V-ing。',
        lines: [
          { en: 'Look! The cats are chasing a mouse.', zh: '圈 The cats → 寫 they；圈 Look! → 正在發生，所以 are chasing。' },
          { en: 'My brothers are singing next door at present.', zh: '圈 My brothers → they；圈 at present → are singing。' },
        ],
        tryIt: '拿一張考卷，找三題，先圈主詞和線索字，再作答。',
        check: {
          prompt: 'Look! (The cats) ___ a mouse.',
          options: ['are chasing', 'is chasing', 'chase'],
          answer: 'are chasing',
          hintZh: 'The cats → they；Look! → 正在發生，所以用 are + ing：are chasing。',
        },
      },
      {
        id: 'pc-1',
        title: '正在發生！看線索字',
        zh: '「現在這一刻正在做」的事，用現在進行式。\n老師的線索字順序：now / right now → at the moment → at present → Look! / Listen! / Watch out!\n看到這些字，就想到「正在發生」。',
        lines: [
          { en: 'Look! The cat is sleeping.', zh: '看！貓正在睡覺。' },
          { en: 'Listen! The birds are singing.', zh: '聽！小鳥正在唱歌。' },
          { en: 'Tom is eating lunch at the moment.', zh: 'Tom 此刻正在吃午餐。' },
        ],
        tryIt: '看看你的四周，用 Look! 開頭說一句：Look! Mom is ...ing.',
        check: {
          prompt: 'Which clue tells us it is happening now?',
          options: ['Listen!', 'every day'],
          answer: 'Listen!',
          hintZh: 'Listen!（聽！）表示現在正在發生，用現在進行式。every day（每天）是習慣，要用現在簡單式。',
        },
      },
      {
        id: 'pc-2',
        title: 'be + V-ing，be 要配對',
        zh: '現在進行式的樣子：be 動詞 + 動詞-ing。\nI 配 am；he、she、it、一個人、一個東西配 is；you、we、they、兩個以上配 are。\n只寫 dancing 是不夠的，前面一定要有 be：is dancing。',
        lines: [
          { en: 'I am reading.', zh: '我正在讀書。' },
          { en: 'She is dancing.', zh: '她正在跳舞。' },
          { en: 'The boys are jumping.', zh: '男孩們正在跳。' },
        ],
        check: {
          prompt: 'The students ___ cleaning the room now.',
          options: ['is', 'are', 'am'],
          answer: 'are',
          hintZh: 'The students 是很多個學生（複數），be 動詞用 are：are cleaning。',
        },
      },
      {
        id: 'pc-3',
        title: '-ing 怎麼拼？三種規則',
        zh: '1. 一般動詞直接加 ing：eat → eating、play → playing、dry → drying。\n2. 字尾是 e → 去 e 再加 ing：make → making、dance → dancing、shine → shining。\n3. 子音 + 母音 + 子音結尾的短字 → 重複最後一個子音再加 ing：run → running、sit → sitting、swim → swimming。',
        lines: [
          { en: 'The sun is shining.', zh: '太陽正在發光。（shine 去 e 加 ing）' },
          { en: 'The people are running to the bus.', zh: '人們正在跑向公車。（run 重複 n）' },
        ],
        check: {
          prompt: 'run → ___',
          options: ['runing', 'running'],
          answer: 'running',
          hintZh: 'run 是「子音 r + 母音 u + 子音 n」，要重複最後一個子音再加 ing：running。',
        },
      },
      {
        id: 'pc-4',
        title: '否定句和問句',
        zh: '否定：在 be 動詞後面加 not，後面還是 V-ing。isn’t、aren’t 是縮寫。\n問句：把 be 動詞搬到前面。有疑問詞的話，疑問詞排最前面。',
        lines: [
          { en: "The boys aren't sitting under the tree.", zh: '男孩們沒有坐在樹下。' },
          { en: 'Is Ben drawing?', zh: 'Ben 正在畫畫嗎？' },
          { en: 'Why are the people running?', zh: '為什麼人們在跑？' },
        ],
        check: {
          prompt: 'Why ___ the people running?',
          options: ['are', 'do', 'does'],
          answer: 'are',
          hintZh: '進行式的問句用 be 動詞（are）搬到主詞前面，後面是 running（V-ing）。do、does 是現在簡單式用的。',
        },
      },
      {
        id: 'pc-5',
        title: '簡單式還是進行式？',
        zh: '看線索字來選：\nevery day / every morning / on Sundays / How often → 習慣 → 現在簡單式。\nnow / at the moment / Look! / Listen! → 正在發生 → 現在進行式。\n同一個人、同一件事，線索字不同，句子就不同。',
        lines: [
          { en: 'Tom runs to the bus every morning.', zh: 'Tom 每天早上跑去搭公車。（習慣）' },
          { en: 'Look! Tom is running to the bus.', zh: '看！Tom 正在跑去搭公車。（正在發生）' },
          { en: 'How often do you go to the cinema?', zh: '你多常去看電影？（問習慣，用 do）' },
        ],
        check: {
          prompt: 'How often ___ you go to the cinema?',
          options: ['do', 'are'],
          answer: 'do',
          hintZh: 'How often（多常）是問習慣，用現在簡單式 do you go。are you going 是問「現在正要去」。',
        },
      },
    ],
  },
  questions: [
    {
      id: 'gpc-1',
      questionText: 'Look! The cat ___ on the sofa.',
      options: ['sleeps', 'is sleeping', 'sleeping'],
      correctAnswer: 'is sleeping',
      explanation: 'Look!（你看！）表示正在發生，用 be + V-ing：is sleeping。sleeping 少了 is；sleeps 是習慣的說法。',
      sourceSentence: 'Look! The cat is sleeping.',
      questionType: 'multiple_choice',
    },
    {
      id: 'gpc-2',
      questionText: 'Listen! The birds ___ in the tree.',
      options: ['are singing', 'is singing', 'sing'],
      correctAnswer: 'are singing',
      explanation: 'Listen! 表示正在發生。The birds 是複數，be 動詞用 are：are singing。',
      sourceSentence: 'Listen! The birds are singing.',
      questionType: 'multiple_choice',
    },
    {
      id: 'gpc-3',
      questionText: 'Tom ___ lunch at the moment.',
      options: ['eats', 'is eating', 'eating'],
      correctAnswer: 'is eating',
      explanation: 'at the moment（此刻）表示正在發生，用 be + V-ing。Tom 是一個人，用 is：is eating。',
      sourceSentence: 'Tom is eating lunch at the moment.',
      questionType: 'multiple_choice',
    },
    {
      id: 'gpc-4',
      questionText: 'They are playing video games ___.',
      options: ['at the present', 'at present', 'in present'],
      correctAnswer: 'at present',
      explanation: '「現在」的固定說法是 at present，中間沒有 the。at the moment 才有 the。',
      sourceSentence: 'They are playing video games at present.',
      questionType: 'multiple_choice',
    },
    {
      id: 'gpc-5',
      questionText: 'The sun is ___ in the sky.',
      options: ['shineing', 'shining', 'shinning'],
      correctAnswer: 'shining',
      explanation: 'shine 的字尾是 e，要去 e 再加 ing：shining。',
      sourceSentence: 'The sun is shining.',
      questionType: 'multiple_choice',
    },
    {
      id: 'gpc-6',
      questionText: 'The people are ___ to the bus.',
      options: ['runing', 'running', 'runninging'],
      correctAnswer: 'running',
      explanation: 'run 是子音 + 母音 + 子音的短字，要重複最後的 n 再加 ing：running。',
      sourceSentence: 'The people are running to the bus.',
      questionType: 'multiple_choice',
    },
    {
      id: 'gpc-7',
      questionText: 'The boys ___ under the tree now. They are standing behind it.',
      options: ["aren't sitting", "don't sit", "isn't sitting"],
      correctAnswer: "aren't sitting",
      explanation: 'now 表示正在發生，要用進行式。The boys 是複數，否定是 aren’t + V-ing；sit 要重複 t：sitting。',
      sourceSentence: "The boys aren't sitting under the tree.",
      questionType: 'multiple_choice',
    },
    {
      id: 'gpc-8',
      questionText: 'Why ___ the people running?',
      options: ['do', 'are', 'does'],
      correctAnswer: 'are',
      explanation: '進行式的問句，be 動詞（are）搬到主詞前面：Why are the people running?',
      sourceSentence: 'Why are the people running?',
      questionType: 'multiple_choice',
    },
    {
      id: 'gpc-9',
      questionText: 'Tom ___ to the bus every morning.',
      options: ['is running', 'runs', 'running'],
      correctAnswer: 'runs',
      explanation: 'every morning（每天早上）是習慣，用現在簡單式。Tom 是一個人，動詞加 s：runs。',
      sourceSentence: 'Tom runs to the bus every morning.',
      questionType: 'multiple_choice',
    },
    {
      id: 'gpc-10',
      questionText: '"Look! Tom is running to the bus" is happening now.',
      options: ['True', 'False'],
      correctAnswer: 'True',
      explanation: 'Look! 加上 is running，表示 Tom 現在正在跑。習慣的說法是 Tom runs to the bus every morning.',
      sourceSentence: 'Look! Tom is running to the bus.',
      questionType: 'true_false',
    },
  ],
};

export default chapter;
