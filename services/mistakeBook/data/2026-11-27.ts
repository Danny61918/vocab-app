import { MistakeRecord } from '../types';

// Imported from the parent's photos of the L7 Week 13 weekend homework of 2026-11-27 (Annie, 4A). No score.
// The child wrote 2024/11/27 on the paper; the parent confirmed it is 2026-11-27.
// Red circle (or red slash) plus a corrected answer = wrong and corrected; original answers not visible except A1
// (always ride, struck through in red).
//   - D2: the teacher drew an arrow and she rewrote the sentence; the parent cannot tell what the first error was.
//   - C (CLIL true/false) was all correct; the blue words beside the false items are the teacher's corrections of the
//     statements, not mistakes.
// See services/mistakeBook/types.ts for the import process.
const data: MistakeRecord[] = [
  {
    "id": "2026-11-27_qtjbzr",
    "examDate": "2026-11-27",
    "examName": "L7 Week 13 週末作業（11/27，無分數）",
    "section": "A. Circle the correct answer in each sentence.",
    "questionText": "Jane (always rides / rides always / always ride) a bike to school.",
    "options": [
      "always rides",
      "rides always",
      "always ride"
    ],
    "studentAnswer": "always ride（被紅筆劃掉）",
    "correctAnswer": "always rides",
    "errorCategory": "verb_tense",
    "rawErrorType": "現在簡單式第三人稱 -s（頻率副詞位置對了，漏了 s）",
    "skills": [
      "G.SVA.third_person_s",
      "G.ADV.frequency_position"
    ],
    "teacherExplanation": "Jane 是一個人（she），動詞要加 s：rides。always 放在動詞前面，所以是 always rides。",
    "reviewAdvice": "先圈主詞寫 she，再看動詞有沒有 s。always 放對位置，不代表 s 可以省。",
    "questionType": "multiple_choice",
    "importedAt": "2026-12-05T09:30:00.000Z"
  },
  {
    "id": "2026-11-27_pixnqn",
    "examDate": "2026-11-27",
    "examName": "L7 Week 13 週末作業（11/27，無分數）",
    "section": "B. Choose the correct answer and write the letter.",
    "questionText": "___ in class.",
    "options": [
      "(a) Not talk",
      "(b) Don't eating",
      "(c) Can't drink",
      "(d) Pay attention"
    ],
    "studentAnswer": "未知（原答案已訂正，看不到），已訂正為 (d)",
    "correctAnswer": "(d) Pay attention",
    "errorCategory": "sentence_structure",
    "rawErrorType": "祈使句：用原形動詞開頭；否定要用 Don't + 原形",
    "skills": [
      "G.IMP.base_verb"
    ],
    "teacherExplanation": "叫別人做事的句子，直接用原形動詞開頭：Pay attention in class. 不要做的事用 Don't + 原形（Don't talk），不能寫 Not talk、Don't eating；Can't drink 不是叫人做事。",
    "reviewAdvice": "記兩個樣子：原形開頭（Pay attention.）、Don't + 原形（Don't talk.）。",
    "questionType": "multiple_choice",
    "importedAt": "2026-12-05T09:30:00.000Z"
  },
  {
    "id": "2026-11-27_llxiqc",
    "examDate": "2026-11-27",
    "examName": "L7 Week 13 週末作業（11/27，無分數）",
    "section": "B. Choose the correct answer and write the letter.",
    "questionText": "A: ___ on your paper. B: Can I draw an airplane?",
    "options": [
      "(a) Draw a car",
      "(b) You draw a bike",
      "(c) Drawing a picture",
      "(d) Be drawing an apple"
    ],
    "studentAnswer": "未知（原答案已訂正，看不到），已訂正為 (a)",
    "correctAnswer": "(a) Draw a car",
    "errorCategory": "sentence_structure",
    "rawErrorType": "祈使句：原形動詞開頭，前面不加 You、不用 -ing",
    "skills": [
      "G.IMP.base_verb"
    ],
    "teacherExplanation": "叫別人做事，直接用原形動詞開頭：Draw a car. 前面不加 You，也不用 Drawing、Be drawing。",
    "reviewAdvice": "把句子念成「命令」：Draw...! Open...! 第一個字就是原形動詞。",
    "questionType": "multiple_choice",
    "importedAt": "2026-12-05T09:30:00.000Z"
  },
  {
    "id": "2026-11-27_g1g08m",
    "examDate": "2026-11-27",
    "examName": "L7 Week 13 週末作業（11/27，無分數）",
    "section": "D. Writing. Combine or rewrite the sentences using the indicated words.",
    "questionText": "Mike is saving money now. Mike plans to buy a new bike soon. (Because …)",
    "studentAnswer": "未知（原答案已訂正，看不到）（老師畫箭頭要她重寫；她已重寫，原本的錯處看不出）",
    "correctAnswer": "Because Mike plans to buy a new bike soon, he is saving money now.",
    "errorCategory": "sentence_structure",
    "rawErrorType": "用 Because 開頭合併句子（錯處不可見）",
    "skills": [
      "M.COMBINE.missing_words",
      "M.PUNCT.comma_period"
    ],
    "teacherExplanation": "Because 開頭時，原因（Mike plans to buy a new bike soon）先說，加逗號，再接結果（he is saving money now）。第二次提到 Mike 改成 he，句尾加句點。",
    "reviewAdvice": "老師寫的三種樣子：Because ①, ②。／② because ①。／①, so ②。寫完對照一次。",
    "questionType": "rewrite",
    "importedAt": "2026-12-05T09:30:00.000Z"
  }
];

export default data;
