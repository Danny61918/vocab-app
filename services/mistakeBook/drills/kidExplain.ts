import { KidExplain } from './types';

// 給小朋友的怪獸解說（答錯後由怪獸分三步講：為什麼 → 怎麼想 → 比比看）。
// 以題目 id 為 key，合併進題庫的邏輯在 drills/index.ts。沒有寫在這裡的題目，答錯時只顯示原本的一句解說。
// 寫作規則：why／how 用中文、短句、不用文法術語；example 的對、錯兩句都是英文，只差要教的那一點。
// 每一批都要請第二個模型檢查「有沒有講錯」，並由家長抽查學校的教法。
export const KID_EXPLAIN: Record<string, KidExplain> = {
  'gen.G.PS.does_question_base#v1': {
    why: '問句裡的 Does 已經幫 Mia（她）管好動詞了，所以後面的動詞不用再加 s，要變回原形。',
    how: '看到 Do 或 Does 開頭的問句，就告訴自己：後面的動詞要用「原形」，不加 s。',
    example: { right: 'Does Mia cook dinner every evening?', wrong: 'Does Mia cooks dinner every evening?' },
  },
  'retest.2026-10-23_zd2hwd#v0': {
    why: '「現在」的固定說法是 at present，中間沒有 the。at the moment 才有 the，兩個說法長得像，但不能混著用。',
    how: '把兩個片語分開記：at present（沒有 the）、at the moment（有 the）。看到 the，就想到 moment。',
    example: { right: 'They are playing video games at present.', wrong: 'They are playing video games at the present.' },
  },
  'supp3.G.ADV.frequency_position#v1': {
    why: 'late（遲到的）是形容詞，形容詞前面要先有 be 動詞 is；never 這類頻率副詞要放在 be 動詞的後面。',
    how: '口訣：be 動詞「後面」，一般動詞「前面」。先找有沒有 is／am／are，有的話，never 就放在它後面。',
    example: { right: 'Tina is never late for class.', wrong: 'Tina never is late for class.' },
  },
  'prog.pc#v1': {
    why: '看到 Look! 或 Listen!，代表事情「現在正在發生」。現在正在做的事，動詞要變成「在做的樣子」：be 動詞 + 動詞加 -ing。',
    how: '先找線索字（Look!、now、at the moment），再檢查答案裡有沒有「is／are／am」和「-ing」，兩個要一起出現。',
    example: { right: 'Look! The cat is sleeping on the sofa.', wrong: 'Look! The cat sleeping on the sofa.' },
  },
  'prog.pc#v7': {
    why: '一個人用 is，很多個人用 are，只有 I 用 am。The boys 是很多個男生，所以用 are。',
    how: '先看主詞是幾個人：一個→is，很多個→are，我→am，再接動詞加 -ing。',
    example: { right: 'The boys are playing soccer now.', wrong: 'The boys is playing soccer now.' },
  },
  'prog.pc#v14': {
    why: '現在進行式要變「不是」，只要在 be 動詞（is／are／am）後面加 not，動詞還是留著 -ing。',
    how: "公式：主詞 + is／are／am + not + 動詞-ing。很多個人用 aren't，一個人用 isn't，我用 am not。",
    example: { right: "The boys aren't sitting under the tree.", wrong: "The boys don't sitting under the tree." },
  },
  'prog.pc#v21': {
    why: '句子裡已經有 running（動詞加了 -ing），這種進行式的問句，要用 be 動詞（is／are）來問，不是用 do／does。',
    how: '看到動詞後面有 -ing，問句就找 is／are／am。疑問詞（Why、What、Where）放最前面，be 動詞接著放。',
    example: { right: 'Why are the people running?', wrong: 'Why do the people running?' },
  },
  'prog.pc#v25': {
    why: 'sit 很短，只有一個母音和一個尾巴子音。加 -ing 的時候，尾巴的 t 要多寫一個，才不會唸錯。',
    how: '短短的字（sit、run、swim）最後一個字母多寫一次，再加 -ing：sitting、running、swimming。',
    example: { right: 'The boys are sitting under the tree.', wrong: 'The boys are siting under the tree.' },
  },
  'prog.pc#v27': {
    why: 'shine 的尾巴是不發音的 e。加 -ing 的時候，e 要先拿掉，再接 -ing。',
    how: '尾巴是 e 的字（shine、make、write），把 e 拿掉再加 -ing：shining、making、writing。',
    example: { right: 'The sun is shining in the sky.', wrong: 'The sun is shinning in the sky.' },
  },
  'prog.pc#v31': {
    why: '同一件事，有「現在正在做」和「每天都做」兩種說法。線索字不一樣，答案就不一樣。',
    how: 'Look!、now、right now、at the moment → 現在進行式（is running）。every day、usually、on Sundays、How often → 現在簡單式（runs）。',
    example: { right: 'Look! Tom is running to the bus.', wrong: 'Look! Tom runs to the bus.' },
  },
  'prog.pc#v32': {
    why: 'every morning 是「每天早上都這樣」，是習慣，不是「現在正在做」。習慣用最簡單的說法，不用 be 動詞和 -ing。',
    how: '看到 every、usually、always、on Sundays 這些字，就用平常的動詞。主詞是一個人（Tom、she、he），動詞要加 s。',
    example: { right: 'Tom runs to the bus every morning.', wrong: 'Tom is running to the bus every morning.' },
  },
};
