import { MistakeRecord } from '../types';

// Imported from the parent's photos of the L7 Weekend Homework, Week 14, 2026-12-04 (Annie, 4A, unscored).
// The parent confirmed (2026-12-12) that every wrong item is in section D (Writing): D1, D2 and D4.
// A (11 prepositions) and B/C are all correct (red ticks).
// What is visible on the paper: the first written answer of D1/D2/D4 carries the teacher's red circles, and the
// answer was then rewritten on the second line (green tick). Red circles sit on "books." (D1 prompt), "Anna can't"
// (D1 rewrite), "wants" (D2 prompt and first answer) and "were" (D4 prompt and first answer). The original wrong
// words are NOT readable, so studentAnswer is "未知" and the likely cause (copying a plural -s / third-person -s /
// were wrongly from the prompt) is only an inference from the circle positions and the teacher's notes
// 「有沒有發現一直錯不該錯的！」「寫完要養成檢查的習慣！」. Please confirm with the child's paper.
// correctAnswer is the child's own corrected sentence (D3 was correct).
const data: MistakeRecord[] = [
  {
    "id": "2026-12-04_1m7fz8o",
    "examDate": "2026-12-04",
    "examName": "L7 Weekend Homework Week 14（12/4）",
    "section": "D. Writing（combine or rewrite）",
    "questionText": "① The backpack is very heavy and full of books. ② Anna can't carry it to school by herself. (…because…)",
    "studentAnswer": "未知（第一次寫的答案被老師圈出，已重寫訂正；紅圈在題目的 books. 與重寫的 Anna can't 附近）",
    "correctAnswer": "Anna can't carry the backpack to school by herself because it is very heavy and full of books.",
    "errorCategory": "sentence_structure",
    "rawErrorType": "because 合併句：結果放前面、because 接原因；抄題目的字（books、it is）要逐字核對",
    "skills": [
      "G.CONJ.so_because",
      "M.SPELL.careful_copy"
    ],
    "teacherExplanation": "② 是結果（Anna 自己背不動），① 是原因（背包很重、裝滿書），所以用 ② because ①：Anna can't carry the backpack to school by herself because it is very heavy and full of books. 老師另寫了可用的三種排法：Because ①, ②.／② because ①.／①, so ②.",
    "reviewAdvice": "先分原因和結果，再抄題目的字。寫完後把題目裡的複數（books）和動詞逐字對一次。老師提醒：寫完要養成檢查的習慣。",
    "questionType": "rewrite",
    "importedAt": "2026-12-12T10:00:00.000Z"
  },
  {
    "id": "2026-12-04_73cfq2",
    "examDate": "2026-12-04",
    "examName": "L7 Weekend Homework Week 14（12/4）",
    "section": "D. Writing（combine or rewrite）",
    "questionText": "① Sarah is studying hard every day. ② She wants to pass the big exam next month. (Because …)",
    "studentAnswer": "未知（第一次寫的答案被老師圈出，已重寫訂正；紅圈在 wants 附近）",
    "correctAnswer": "Because she wants to pass the big exam next month, Sarah is studying hard every day.",
    "errorCategory": "sentence_structure",
    "rawErrorType": "Because 開頭的合併句：Because 後面接原因（她想通過考試），逗號後接結果；wants 的第三人稱單數 s 不能漏",
    "skills": [
      "G.CONJ.so_because",
      "M.SPELL.careful_copy"
    ],
    "teacherExplanation": "題目要用 Because 開頭，Because 後面接原因（② She wants to pass the big exam next month），逗號後面接結果（① Sarah is studying hard every day）：Because ②, ①。原因子句裡 she 是一個人，動詞 wants 要加 s。",
    "reviewAdvice": "Because 開頭的句子要有逗號，逗號前面是原因。抄原因子句時看一下主詞：she 配 wants，不要漏掉 s。",
    "questionType": "rewrite",
    "importedAt": "2026-12-12T10:00:00.000Z"
  },
  {
    "id": "2026-12-04_1hvesoy",
    "examDate": "2026-12-04",
    "examName": "L7 Weekend Homework Week 14（12/4）",
    "section": "D. Writing（combine or rewrite）",
    "questionText": "① The roads were icy and dangerous. ② Cars moved slowly to stay safe. (…so…)",
    "studentAnswer": "未知（第一次寫的答案被老師圈出，已重寫訂正；紅圈在 were 附近）",
    "correctAnswer": "The roads were icy and dangerous, so cars moved slowly to stay safe.",
    "errorCategory": "sentence_structure",
    "rawErrorType": "so 合併句：原因放前面加逗號、so 接結果；roads 是複數，過去式 be 動詞用 were",
    "skills": [
      "G.CONJ.so_because",
      "M.SPELL.careful_copy"
    ],
    "teacherExplanation": "so 前面是原因（路面結冰又危險），so 後面是結果（車子開得很慢才安全）：①, so ②。roads 是複數，過去式用 were，不是 was。",
    "reviewAdvice": "題目指定 so，就把原因放前面、逗號後加 so 接結果。抄動詞時看主詞單複數：roads 配 were。",
    "questionType": "rewrite",
    "importedAt": "2026-12-12T10:00:00.000Z"
  }
];

export default data;
