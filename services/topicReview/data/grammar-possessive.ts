import { ReviewChapter } from '../types';

// Grammar teaching chapter (not a textbook passage): 所有格. Built for the two biggest recurring mistake-book clusters:
// their / its / theirs / it's (G.POSS.their_its, 19 records over 7 exams) and 's / s' / of (G.POSS.apostrophe_s, 11 records
// over 8 exams). Every example sentence is taken from her real exam papers (see possessive-forms-review.ts for the
// same sentences with their source dates). The rules are the standard ones and the same ones the possessive boss shows
// after a wrong answer (services/grammar/possessive*.ts). Every question was blind-solved by a second model before shipping.
const chapter: ReviewChapter = {
  id: 'grammar-possessive',
  kind: 'grammar',
  title: '所有格 (Possessives)',
  sourceRef: '作業與考卷的所有格題（9/8 至 10/28）',
  sourceText:
    'The poor cubs have lost their mother. / My teacher has checked theirs.\n' +
    'Look at the cat! Its tail is very long. / It’s a cat.\n' +
    'They are hers. / You can borrow ours.\n' +
    "These are the actor's jackets. / The pigs' tails are cute and curly. / My children's rooms are neat.",
  notes: [
    {
      title: '📌 後面有名詞，還是沒有名詞？',
      body: '後面還有名詞 → my / your / his / her / its / our / their。\n後面沒有名詞，句子就結束了 → mine / yours / his / hers / ours / theirs。',
      examples: [
        { text: 'The poor cubs have lost their mother.', speak: 'The poor cubs have lost their mother.' },
        { text: 'My teacher has checked theirs.', speak: 'My teacher has checked theirs.' },
      ],
    },
    {
      title: '📌 所有格代名詞永遠沒有撇號',
      body: 'hers、theirs、ours、yours、its 都沒有撇號。her’s、their’s、its’ 都是不存在的字。',
      examples: [
        { text: 'They are hers.', speak: 'They are hers.' },
        { text: 'You can borrow ours if you want to read.', speak: 'You can borrow ours if you want to read.' },
      ],
    },
    {
      title: '📌 its 和 it’s 不一樣',
      body: 'its（沒有撇號）= 它的、牠的，後面接名詞。\nit’s（有撇號）= it is 的縮寫。',
      examples: [
        { text: 'Look at the cat! Its tail is very long.', speak: 'Look at the cat! Its tail is very long.' },
        { text: 'It’s a cat.', speak: 'It is a cat.' },
      ],
    },
    {
      title: '📌 名詞的所有格：加 \'s 還是只加 \'？',
      body: '一個人、一隻動物 → 加 \'s：the actor\'s jackets、the woman\'s baskets。\n規則複數（字尾已經是 s）→ 只加 \'：the pigs\' tails、the bees\' hive、the boys\' bikes。\n不規則複數（children、women、men）→ 一樣加 \'s：children\'s、women\'s。',
      examples: [
        { text: "These are the actor's jackets.", speak: 'These are the actor’s jackets.' },
        { text: "The pigs' tails are cute and curly.", speak: 'The pigs’ tails are cute and curly.' },
        { text: "My children's rooms are very neat and clean.", speak: 'My children’s rooms are very neat and clean.' },
      ],
    },
  ],
  lesson: {
    title: '所有格：一步一步學',
    intro: '上完這堂課，你會知道 their 和 theirs 怎麼分、its 和 it’s 怎麼分、撇號要放在哪裡。',
    steps: [
      {
        id: 'po-1',
        title: '所有格是「誰的」',
        zh: '說「誰的東西」要用所有格。\n名字後面加 \'s：Tom\'s book（Tom 的書）。\n代名詞有自己的樣子：my（我的）、your（你的）、his（他的）、her（她的）、its（它的）、our（我們的）、their（他們的）。\n這些字的後面，都要接一個名詞。',
        lines: [
          { en: 'The poor cubs have lost their mother.', zh: '可憐的小熊失去了牠們的媽媽。（their 後面接 mother）' },
          { en: 'My father and I are having our dinner.', zh: '我爸爸和我正在吃我們的晚餐。（our 後面接 dinner）' },
          { en: 'The men aren’t doing their work.', zh: '那些男人沒有做他們的工作。（their 後面接 work）' },
        ],
        tryIt: '指著你身邊的東西，說一句：This is my ... / That is Mom’s ...。',
        check: {
          prompt: 'My father and I are having ___ dinner.',
          options: ['our', 'ours'],
          answer: 'our',
          hintZh: '空格後面還有名詞 dinner，要用 our。ours 後面不能再接名詞。',
        },
      },
      {
        id: 'po-2',
        title: '後面沒有名詞：theirs、ours、hers',
        zh: '如果「東西」已經說過了，後面就不用再說一次，要改成所有格代名詞：mine、yours、his、hers、ours、theirs。\n判斷方法：看空格後面。\n後面還有名詞 → their、our、her。\n後面沒有名詞，句子就結束了 → theirs、ours、hers。',
        lines: [
          { en: 'My teacher has checked theirs.', zh: '我的老師已經改好他們的了。（theirs = their compositions）' },
          { en: 'You can borrow ours if you want to read.', zh: '你想看的話可以借我們的。（ours = our comic books）' },
          { en: 'They are Jill and Bruce. Their eyes are big and brown.', zh: '他們是 Jill 和 Bruce。他們的眼睛又大又棕。（後面有 eyes，用 Their）' },
        ],
        tryIt: '想一想：Their eyes 和 theirs，哪一個後面可以接名詞？',
        check: {
          prompt: 'Tony and Peter are brothers. ___ father is a doctor.',
          options: ['Their', 'Theirs'],
          answer: 'Their',
          hintZh: '空格後面有名詞 father，要用 Their。Theirs 後面不能再接名詞。',
        },
      },
      {
        id: 'po-3',
        title: '沒有撇號！hers、theirs、its',
        zh: '所有格代名詞和 its，全部都不加撇號。\nher’s、their’s、its’ 都是不存在的字，考試最常在這裡掉分。\n只有名字或名詞才加撇號：Tom’s、the actor’s。',
        lines: [
          { en: 'Mrs. Wilson has one red car and one white car. They are hers.', zh: 'Wilson 太太有一台紅車和一台白車。它們是她的。' },
          { en: 'Tony and Peter are brothers. Their father is a doctor.', zh: 'Tony 和 Peter 是兄弟。他們的爸爸是醫生。' },
        ],
        check: {
          prompt: 'Which one is correct?',
          options: ['They are hers.', 'They are her’s.'],
          answer: 'They are hers.',
          hintZh: 'hers 是所有格代名詞，沒有撇號。her’s 是不存在的字。',
        },
      },
      {
        id: 'po-4',
        title: 'its 和 it’s 不一樣',
        zh: 'its（沒有撇號）= 它的、牠的，後面接名詞：its tail（牠的尾巴）。\nit’s（有撇號）= it is：It’s a cat.\n小方法：把 it’s 換成 it is，念得通就是 it’s；念不通就是 its。',
        lines: [
          { en: 'Look at the cat! Its tail is very long.', zh: '看那隻貓！牠的尾巴好長。（Its tail = 牠的尾巴）' },
          { en: 'It’s a cat.', zh: '牠是一隻貓。（It’s = It is）' },
        ],
        tryIt: '把 Its tail 換成 It is tail，念得通嗎？不通，所以是 its。',
        check: {
          prompt: 'Look at the dog! ___ ears are big.',
          options: ['Its', 'It’s'],
          answer: 'Its',
          hintZh: '換成 It is ears 念不通，所以不是 It’s。這裡是「牠的耳朵」，用 Its。',
        },
      },
      {
        id: 'po-5',
        title: '名詞的所有格：\'s 和 s\'',
        zh: '一個人、一隻動物 → 加 \'s：the actor’s jackets、the woman’s baskets。\n規則複數（字尾已經是 s）→ 只加 \'：the pigs’ tails、the boys’ bikes、the bees’ hive。\n不規則複數（children、women、men）→ 一樣加 \'s：children’s、women’s。\n小方法：先看是「一個」還是「很多個」，句子裡常有線索，像 her 是一個女生。',
        lines: [
          { en: 'These are the actor’s jackets.', zh: '這些是那位演員的外套。（一位演員，加 \'s）' },
          { en: 'The pigs’ tails are cute and curly.', zh: '那些豬的尾巴又可愛又捲。（pigs 字尾已有 s，只加 \'）' },
          { en: 'My children’s rooms are very neat and clean.', zh: '我孩子們的房間很整齊。（children 不規則，加 \'s）' },
        ],
        check: {
          prompt: 'These are the ___ bikes.',
          options: ['boys’', 'boy’s'],
          answer: 'boys’',
          hintZh: 'boys 是規則複數，字尾已經是 s，只要再加一個撇號：boys’。',
        },
      },
    ],
  },
  questions: [
    {
      id: 'gpo-1',
      questionText: 'The men aren’t doing ___ work.',
      options: ['their', 'theirs', 'they’re'],
      correctAnswer: 'their',
      explanation: '空格後面有名詞 work，要用 their。theirs 後面不能再接名詞；they’re 是 they are。',
      sourceSentence: 'The men aren’t doing their work.',
      questionType: 'multiple_choice',
    },
    {
      id: 'gpo-2',
      questionText: 'We have lots of comic books. You can borrow ___ if you want to read.',
      options: ['our', 'ours', 'we’re'],
      correctAnswer: 'ours',
      explanation: '空格後面沒有名詞了，句子就結束，要用 ours。our 後面一定要接名詞。',
      sourceSentence: 'You can borrow ours if you want to read.',
      questionType: 'multiple_choice',
    },
    {
      id: 'gpo-3',
      questionText: 'Mrs. Wilson has one red car and one white car. They are ___.',
      options: ['her’s', 'hers', 'she’s'],
      correctAnswer: 'hers',
      explanation: '所有格代名詞是 hers，沒有撇號。her’s 是不存在的字；she’s 是 she is。',
      sourceSentence: 'Mrs. Wilson has one red car and one white car. They are hers.',
      questionType: 'multiple_choice',
    },
    {
      id: 'gpo-4',
      questionText: 'Look at the cat! ___ tail is very long.',
      options: ['It’s', 'Its', 'Its’'],
      correctAnswer: 'Its',
      explanation: '「牠的尾巴」用 Its，沒有撇號。It’s 是 it is；Its’ 是不存在的字。',
      sourceSentence: 'Look at the cat! Its tail is very long.',
      questionType: 'multiple_choice',
    },
    {
      id: 'gpo-5',
      questionText: '___ a big dog. It is very friendly.',
      options: ['Its', 'It’s', 'Their'],
      correctAnswer: 'It’s',
      explanation: '這裡要說「牠是一隻大狗」，It’s = It is。Its 是「牠的」，後面要接名詞。',
      sourceSentence: 'It’s a cat.',
      questionType: 'multiple_choice',
    },
    {
      id: 'gpo-6',
      questionText: 'These are the ___ jackets.',
      options: ['actor’s', 'actors’s', 'actors'],
      correctAnswer: 'actor’s',
      explanation: '一位演員（單數）的外套，名詞後面加 ’s：the actor’s jackets。',
      sourceSentence: 'These are the actor’s jackets.',
      questionType: 'multiple_choice',
    },
    {
      id: 'gpo-7',
      questionText: 'A lot of bees live here. Stay away from the ___ hive, or you may get bee stings.',
      options: ['bee’s', 'bees’', 'bees’s'],
      correctAnswer: 'bees’',
      explanation: '蜜蜂有很多隻（bees），字尾已經是 s，只要加一個撇號：bees’。',
      sourceSentence: 'Stay away from the bees’ hive.',
      questionType: 'multiple_choice',
    },
    {
      id: 'gpo-8',
      questionText: 'My ___ rooms are very neat and clean.',
      options: ['childrens’', 'children’s', 'childrens'],
      correctAnswer: 'children’s',
      explanation: 'children 是不規則複數，字尾沒有 s，所以像單數一樣加 ’s：children’s。',
      sourceSentence: 'My children’s rooms are very neat and clean.',
      questionType: 'multiple_choice',
    },
    {
      id: 'gpo-9',
      questionText: 'Those are the ___ baskets. They are her baskets.',
      options: ['woman’s', 'women’s'],
      correctAnswer: 'woman’s',
      explanation: '句尾的 her 表示只有一位女生，所以用單數 woman’s。women’s 是很多位女生。',
      sourceSentence: 'Those are the woman’s baskets. They are her baskets.',
      questionType: 'multiple_choice',
    },
    {
      id: 'gpo-10',
      questionText: '“Their’s” is a correct English word.',
      options: ['True', 'False'],
      correctAnswer: 'False',
      explanation: '所有格代名詞沒有撇號，正確的是 theirs。Their’s 不存在。',
      sourceSentence: 'My teacher has checked theirs.',
      questionType: 'true_false',
    },
  ],
};

export default chapter;
