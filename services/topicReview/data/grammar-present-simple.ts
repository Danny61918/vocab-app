import { ReviewChapter } from '../types';

// Grammar teaching chapter (not a textbook passage): 現在簡單式. Wording follows the school's teaching as confirmed by the
// teacher (clue words every.../usually, adverbs of frequency on a 100% to 0% scale, grammar book P.44 and P.47) and the
// same rule sentences the grammar challenge shows after a wrong answer (services/grammar/presentSimple*.ts, frequencyAdverb.ts),
// so the lesson and the battles never say different things. Built for the mistake-book clusters: third-person -s,
// does/doesn't + base verb, frequency-adverb position. Every question was blind-solved by a second model before shipping.
const chapter: ReviewChapter = {
  id: 'grammar-present-simple',
  kind: 'grammar',
  title: '現在簡單式 (Present Simple)',
  sourceRef: '學校文法書 P.44、P.47',
  sourceText:
    'I walk to school every morning. / Tom plays soccer on Sundays.\n' +
    'My parents drive to work. / My dad drives to work.\n' +
    'She watches TV. / He studies English. / Grandpa has a garden.\n' +
    "She doesn't like milk. / Does Peter swim on Sundays? / Yes, he does. / No, he doesn't.\n" +
    'She always eats breakfast. / He is never late.',
  notes: [
    {
      title: '📌 什麼時候用現在簡單式？',
      body: '習慣、每天都會做的事、一直是這樣的事實。線索字：every day、every morning、on Sundays。usually 屬於「頻率副詞」，老師會另外整理。',
      examples: [
        { text: 'I walk to school every morning.', speak: 'I walk to school every morning.' },
        { text: 'Tom plays soccer on Sundays.', speak: 'Tom plays soccer on Sundays.' },
      ],
    },
    {
      title: '📌 主詞是 he / she / it / 一個人 → 動詞加 s',
      body: 'I、you、we、they 和「兩個以上」(Mom and Dad、my parents) 用原形；he、she、it 和「一個人、一個東西」(Tom、my cat) 動詞要加 s 或 es。',
      examples: [
        { text: 'I like apples. / She likes apples.', speak: 'I like apples. She likes apples.' },
        { text: 'My parents drive to work. / My dad drives to work.', speak: 'My parents drive to work. My dad drives to work.' },
      ],
    },
    {
      title: '📌 does / doesn’t 後面，動詞永遠用原形',
      body: 'doesn’t 和 does 已經表示「第三人稱單數」了，後面的動詞不再加 s。主詞是 I、you、we、they 時用 don’t / do。',
      examples: [
        { text: "She doesn't like milk.", speak: "She doesn't like milk." },
        { text: 'Does Peter swim on Sundays?', speak: 'Does Peter swim on Sundays?' },
      ],
    },
    {
      title: '📌 頻率副詞：次數由多到少（100% → 0%）',
      body: 'always（每次）→ usually → often → sometimes → rarely / seldom（很少）→ never（從不）。放在一般動詞的前面、be 動詞的後面。',
      examples: [
        { text: 'She always eats breakfast.', speak: 'She always eats breakfast.' },
        { text: 'He is never late.', speak: 'He is never late.' },
      ],
    },
  ],
  lesson: {
    title: '現在簡單式：一步一步學',
    intro: '上完這堂課，你會知道什麼時候用現在簡單式、動詞什麼時候要加 s、does 後面要怎麼寫。',
    steps: [
      {
        id: 'ps-0',
        title: '做題前：先圈主詞、再圈線索字',
        zh: '老師的方法：做題前，先在題目上做記號。\n1. 圈主詞，旁邊寫 he / she / it / they / we（My sister → she）。\n2. 圈時間線索字：every day、usually、always → 習慣。\n3. 再決定動詞：she、he、it 加上「習慣」→ 動詞加 s。',
        lines: [
          { en: 'My sister usually eats breakfast at home.', zh: '圈 My sister → 寫 she；圈 usually → 習慣，所以 eats。' },
          { en: 'The dog is hungry, so it eats its food quickly.', zh: 'it 是一隻狗 → eats 要加 s。' },
        ],
        tryIt: '拿一張考卷，找三題，先圈主詞、寫 he / she / it / they，再作答。',
        check: {
          prompt: '(The dog) ___ its food quickly every day.',
          options: ['eat', 'eats'],
          answer: 'eats',
          hintZh: 'The dog → it，every day → 習慣，所以動詞加 s：eats。',
        },
      },
      {
        id: 'ps-1',
        title: '什麼時候用？習慣！',
        zh: '「每天都會做」「常常這樣」的事，用現在簡單式。\n看到 every day（每天）、every morning（每天早上）、on Sundays（每個星期天）這些字，就想到「習慣」。',
        lines: [
          { en: 'I walk to school every morning.', zh: '我每天早上走路去學校。' },
          { en: 'Tom plays soccer on Sundays.', zh: 'Tom 每個星期天踢足球。' },
        ],
        tryIt: '請說說看你每天早上都做的一件事，用 I ... every morning. 來說。',
        check: {
          prompt: 'Which clue tells us it is a habit?',
          options: ['every morning', 'right now'],
          answer: 'every morning',
          hintZh: 'every morning（每天早上）是習慣，用現在簡單式。right now（現在這一刻）是「正在發生」，要用現在進行式。',
        },
      },
      {
        id: 'ps-2',
        title: 'he / she / it → 動詞加 s',
        zh: '看主詞是「幾個人」：\n只有一個人或一個東西（he、she、it、Tom、my cat）→ 動詞加 s。\nI、you、we、they，或兩個以上（Mom and Dad、my parents）→ 動詞用原形，不加 s。',
        lines: [
          { en: 'I like apples.', zh: '我喜歡蘋果。' },
          { en: 'She likes apples.', zh: '她喜歡蘋果。' },
          { en: 'My parents drive to work.', zh: '我的爸媽開車上班（兩個人，原形）。' },
          { en: 'My dad drives to work.', zh: '我爸爸開車上班（一個人，加 s）。' },
        ],
        tryIt: '一家人輪流說：Mom ___ (cook) dinner. / Mom and Dad ___ (cook) dinner. 空格要加 s 嗎？',
        check: {
          prompt: 'The boys ___ soccer every day.',
          options: ['play', 'plays'],
          answer: 'play',
          hintZh: 'The boys 是「很多個男孩」，是複數，動詞用原形 play。只有一個男孩才說 The boy plays soccer.',
        },
      },
      {
        id: 'ps-3',
        title: '加 s 的幾種變化',
        zh: '大部分的字直接加 s：plays、likes。\n字尾是 ch、sh、x、o（還有 s）→ 加 es：watches、washes、fixes、goes。\n字尾是「子音 + y」→ 去 y 加 ies：study → studies、carry → carries。\nhave 很特別，要變成 has。',
        lines: [
          { en: 'She watches TV.', zh: '她看電視。（watch + es）' },
          { en: 'He studies English.', zh: '他讀英文。（study → studies）' },
          { en: 'Grandpa has a garden.', zh: '爺爺有一個花園。（have → has）' },
        ],
        check: {
          prompt: 'Jenny ___ English every day. (study)',
          options: ['studies', 'studys', 'study'],
          answer: 'studies',
          hintZh: 'study 的字尾是「子音 d + y」，要去 y 加 ies：studies。studys 是不存在的字；Jenny 是一個人，也不能用原形 study。',
        },
      },
      {
        id: 'ps-4',
        title: '否定句和問句：does / doesn’t + 原形',
        zh: '用 does 或 doesn’t 的時候，「s」已經交給 does 了，後面的動詞要回到原形，不能再加 s。\nI、you、we、they 用 do / don’t。\n回答要用 does 或 doesn’t：Yes, he does. / No, he doesn’t.',
        lines: [
          { en: "She doesn't like milk.", zh: '她不喜歡牛奶。' },
          { en: 'Does Peter swim on Sundays?', zh: 'Peter 星期天會游泳嗎？' },
          { en: "No, he doesn't.", zh: '不會，他不會。' },
        ],
        tryIt: '把 Tom plays soccer. 改成問句，再改成「不踢」的句子。（Does Tom play soccer? / Tom doesn’t play soccer.）',
        check: {
          prompt: 'Does Tom ___ to school?',
          options: ['walk', 'walks', 'walking'],
          answer: 'walk',
          hintZh: 'Does 後面的動詞用原形：Does Tom walk to school? 「加 s」已經由 Does 負責了。',
        },
      },
      {
        id: 'ps-5',
        title: '頻率副詞：多常做？放哪裡？',
        zh: '用來說「多常」的字，次數由多到少（100% → 0%）：\nalways（每次）→ usually → often → sometimes → rarely / seldom（很少）→ never（從不）。\n放的位置：一般動詞的前面，be 動詞（am / is / are）的後面。\nnever 和 seldom 本身就有「不」的意思，不能再加 don’t / doesn’t。\nHow often...? 是問「多常」，要用 do / does 來問。',
        lines: [
          { en: 'She always eats breakfast.', zh: '她總是吃早餐。（放在動詞 eats 前面）' },
          { en: 'He is never late.', zh: '他從來不遲到。（放在 is 後面）' },
          { en: 'How often do you go to the cinema?', zh: '你多常去看電影？' },
        ],
        check: {
          prompt: 'He ___ late.',
          options: ['is never', 'never is', 'does never'],
          answer: 'is never',
          hintZh: '頻率副詞放在 be 動詞（is）的後面：He is never late.',
        },
      },
    ],
  },
  questions: [
    {
      id: 'gps-1',
      questionText: 'My cat ___ fish every day.',
      options: ['eat', 'eats', 'eating'],
      correctAnswer: 'eats',
      explanation: 'every day 是習慣，用現在簡單式。My cat 是一隻貓（單數），動詞要加 s：eats。',
      sourceSentence: 'I like apples. / She likes apples.',
      questionType: 'multiple_choice',
    },
    {
      id: 'gps-2',
      questionText: 'Mom and Dad ___ to work by bus.',
      options: ['goes', 'go', 'going'],
      correctAnswer: 'go',
      explanation: 'Mom and Dad 是兩個人（複數），動詞用原形 go。一個人才說 Dad goes to work.',
      sourceSentence: 'My parents drive to work. / My dad drives to work.',
      questionType: 'multiple_choice',
    },
    {
      id: 'gps-3',
      questionText: 'She ___ TV after dinner.',
      options: ['watchs', 'watch', 'watches'],
      correctAnswer: 'watches',
      explanation: 'watch 的字尾是 ch，she 是一個人，要加 es：watches。',
      sourceSentence: 'She watches TV.',
      questionType: 'multiple_choice',
    },
    {
      id: 'gps-4',
      questionText: 'Grandpa ___ a small garden.',
      options: ['has', 'have', 'haves'],
      correctAnswer: 'has',
      explanation: 'have 遇到 he / she / it 或一個人（Grandpa），要變成 has。haves 是不存在的字。',
      sourceSentence: 'Grandpa has a garden.',
      questionType: 'multiple_choice',
    },
    {
      id: 'gps-5',
      questionText: "My sister doesn't ___ milk.",
      options: ['drinks', 'drink', 'drinking'],
      correctAnswer: 'drink',
      explanation: "doesn't 後面的動詞用原形，不能加 s：doesn't drink。",
      sourceSentence: "She doesn't like milk.",
      questionType: 'multiple_choice',
    },
    {
      id: 'gps-6',
      questionText: 'Does Peter ___ on Sundays?',
      options: ['swims', 'swimming', 'swim'],
      correctAnswer: 'swim',
      explanation: 'Does 後面的動詞用原形：Does Peter swim on Sundays?',
      sourceSentence: 'Does Peter swim on Sundays?',
      questionType: 'multiple_choice',
    },
    {
      id: 'gps-7',
      questionText: '"Does Tom walk to school?" "No, he ___."',
      options: ["don't", "doesn't", "isn't"],
      correctAnswer: "doesn't",
      explanation: '問句用 Does，回答也用 does 或 doesn’t：No, he doesn’t.',
      sourceSentence: "No, he doesn't.",
      questionType: 'multiple_choice',
    },
    {
      id: 'gps-8',
      questionText: 'Amy ___ eats breakfast at home.',
      options: ['always', 'is always', 'does always'],
      correctAnswer: 'always',
      explanation: 'eats 是一般動詞，頻率副詞 always 放在它的前面：Amy always eats breakfast.',
      sourceSentence: 'She always eats breakfast.',
      questionType: 'multiple_choice',
    },
    {
      id: 'gps-9',
      questionText: 'My brother ___ late for school.',
      options: ['never is', 'is never', "doesn't never"],
      correctAnswer: 'is never',
      explanation: '頻率副詞放在 be 動詞（is）的後面：is never。never 本身已經是「不」的意思，不能再加 doesn’t。',
      sourceSentence: 'He is never late.',
      questionType: 'multiple_choice',
    },
    {
      id: 'gps-10',
      questionText: '"Mom usually cooks dinner" is a habit.',
      options: ['True', 'False'],
      correctAnswer: 'True',
      explanation: 'usually（通常）是頻率副詞，表示常常這樣，是習慣，所以用現在簡單式 cooks。',
      sourceSentence: 'I walk to school every morning. / Tom plays soccer on Sundays.',
      questionType: 'true_false',
    },
  ],
};

export default chapter;
