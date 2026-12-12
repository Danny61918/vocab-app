import { MistakeRecord } from '../types';

// Imported from the parent's photos of the L7 Week 15 weekly test of 2026-12-08 (Annie, 4A; Incredible English 4 U3,
// New Round-Up 2 U6-8, Writing TB A1 U6-7). Paper score 88 (12 points lost).
// Score check (reconciled from the red totals): A -2 (page 1) and -2 (page 2), C -2, E-1 -1, Reading 2 -1, G -4 = 12 -> 88.
//   - A page 1 -2 = Q9; A page 2 -2 = Q18 (the two red-circled, corrected answers). Q16 sits next to the "-2" but its
//     answer (d) Be is correct; the "-2" is the page total written beside it.
//   - Q9: the blue circle is on (b) feed/ feeds, so the original answer is inferred to be (b); corrected to (c).
//   - C Q5: the blue "always lose" is the corrected answer (green tick); the original is not visible.
//   - E-1 Q4 and Reading 2 Q2: red circle on the corrected answer, 1 point each; the original answers are not visible.
//   - G: Q1 (teacher: 這題考 so，怎麼寫 because) and Q4 (teacher: 又犯 spelling mistake Lucy -> Luck) are the two wrong
//     items, -2 each; both were rewritten on the second line.
// Teacher's note on page 1: 很棒！有進步，但若再好好檢查，就會更棒喔～ (circle the subject and the time words).
// Ambiguity (not reused as drills verbatim): C Q5 ("are always losing" is also possible English) and
// E-1 Q4 ((c) counting for 60 seconds is also a real way to measure a pulse; the book's answer is (a)).
const data: MistakeRecord[] = [
  {
    "id": "2026-12-08_zu0fvk",
    "examDate": "2026-12-08",
    "examName": "L7 Week 15 週考（12/8，88 分）",
    "section": "A. Choose the correct answer（38%）",
    "questionText": "Every morning, I ___ the dogs before going to school, but today my mom ___ them.",
    "options": [
      "(a) am feeding/ is feeding",
      "(b) feed/ feeds",
      "(c) feed/ is feeding",
      "(d) am feeding/ feeds"
    ],
    "studentAnswer": "(b) feed/ feeds（推測：選項 b 被圈起，原答案不確定），已訂正為 (c)",
    "correctAnswer": "(c) feed/ is feeding",
    "errorCategory": "verb_tense",
    "rawErrorType": "現在簡單式 vs 現在進行式：Every morning（習慣）用 feed，but today（今天這一次）用 is feeding",
    "skills": [
      "G.PROG.present_continuous"
    ],
    "teacherExplanation": "Every morning 表示每天的習慣，用現在簡單式，I 配原形 feed。but today（今天、這一次）表示這件事正在做，用現在進行式 is feeding。老師在 Every morning 旁寫 P.S.（Present Simple），在 today 旁寫 P.C.（Present Continuous）。",
    "reviewAdvice": "老師要她圈時間線索字：Every morning → 習慣（簡單式），today → 現在這一次（進行式）。同一句裡兩個空格可能是不同時態，要各看各的線索字。",
    "questionType": "multiple_choice",
    "importedAt": "2026-12-12T09:00:00.000Z"
  },
  {
    "id": "2026-12-08_1aa5w4d",
    "examDate": "2026-12-08",
    "examName": "L7 Week 15 週考（12/8，88 分）",
    "section": "A. Choose the correct answer（38%）",
    "questionText": "Sam's brother ___ in the library every morning.",
    "options": [
      "(a) studies",
      "(b) workes",
      "(c) isn't sleep",
      "(d) doesn't reads"
    ],
    "studentAnswer": "未知（原答案已訂正，看不到），已訂正為 (a)",
    "correctAnswer": "(a) studies",
    "errorCategory": "verb_tense",
    "rawErrorType": "第三人稱單數現在簡單式：Sam's brother 是一個人（he），動詞要加 -s／-es；並且要逐項檢查四個選項",
    "skills": [
      "G.SVA.third_person_s",
      "FMT.choose_correct"
    ],
    "teacherExplanation": "Sam's brother 是一個人（he），every morning 表示習慣，用現在簡單式，動詞加 -s／-es：studies（study 去 y 加 ies）。(b) workes 拼字錯（work 加 s 就好）；(c) isn't sleep、(d) doesn't reads 的文法都不對（isn't 後面不能接原形動詞、doesn't 後面動詞不加 s）。",
    "reviewAdvice": "先把 Sam's brother 換成 he，再逐項檢查四個選項：有拼字錯、助動詞配錯的，都可以先刪掉。",
    "questionType": "multiple_choice",
    "importedAt": "2026-12-12T09:00:00.000Z"
  },
  {
    "id": "2026-12-08_nbm8r6",
    "examDate": "2026-12-08",
    "examName": "L7 Week 15 週考（12/8，88 分）",
    "section": "C. Put the verbs into the present simple, the present continuous or the imperative（10%）",
    "questionText": "A: I couldn't find my car keys. B: Not again! You ___ (always/ lose) your car keys.",
    "studentAnswer": "未知（原答案看不到；藍筆寫的 always lose 是訂正後的，老師打勾）",
    "correctAnswer": "always lose",
    "errorCategory": "verb_tense",
    "rawErrorType": "現在簡單式：You 配動詞原形；頻率副詞 always 放在一般動詞前面",
    "skills": [
      "G.ADV.frequency_position",
      "G.SVA.I_you_base"
    ],
    "teacherExplanation": "You 配動詞原形 lose；always（總是）是頻率副詞，放在一般動詞前面：always lose。注意：老師接受的答案是 always lose；英文裡抱怨時也可以說 are always losing，但這一題是照課本的現在簡單式，不拿這句原樣當練習題。",
    "reviewAdvice": "看到 You + (always / 動詞)：先寫 always，再寫原形動詞。不要把 always 放到動詞後面，也不要在 You 後面加 s。",
    "questionType": "fill_blank",
    "importedAt": "2026-12-12T09:00:00.000Z"
  },
  {
    "id": "2026-12-08_1n5uew6",
    "examDate": "2026-12-08",
    "examName": "L7 Week 15 週考（12/8，88 分）",
    "section": "E-1. CLIL Choose the correct answer（5%）",
    "questionText": "We measure our pulse ___.",
    "options": [
      "(a) by counting for 10 seconds and then we multiply the number by 6",
      "(b) in beats per month (BPM)",
      "(c) by counting the beats for 60 seconds"
    ],
    "studentAnswer": "未知（原答案已訂正，看不到），已訂正為 (a)",
    "correctAnswer": "(a) by counting for 10 seconds and then we multiply the number by 6",
    "errorCategory": "content_comprehension",
    "rawErrorType": "科普：量脈搏的課本方法——數 10 秒再乘以 6；BPM 是 beats per minute",
    "skills": [
      "R.CLIL.science"
    ],
    "teacherExplanation": "課本教的量脈搏方法：數 10 秒的心跳，再把數字乘以 6，就是一分鐘的心跳數（10 秒 × 6 = 60 秒）。(b) BPM 是 beats per minute（每分鐘），不是 month（月）。(c) 數整整 60 秒在現實中也能量，但課本這一課的答案是 (a)，所以不拿 (a) 和 (c) 這個選擇原樣當練習題。",
    "reviewAdvice": "記住公式：10 秒心跳數 × 6 = BPM。自己按手腕數一次 10 秒，再乘以 6，看看是多少。",
    "questionType": "multiple_choice",
    "importedAt": "2026-12-12T09:00:00.000Z"
  },
  {
    "id": "2026-12-08_9bqe6e",
    "examDate": "2026-12-08",
    "examName": "L7 Week 15 週考（12/8，88 分）",
    "section": "Reading 2（5%）",
    "questionText": "What does \"all\" mean in the story? (Now all she needs is butter.)",
    "options": [
      "(a) Everything",
      "(b) Everyone",
      "(c) All parts of",
      "(d) The only thing"
    ],
    "studentAnswer": "未知（原答案已訂正，看不到），已訂正為 (d)",
    "correctAnswer": "(d) The only thing",
    "errorCategory": "content_comprehension",
    "rawErrorType": "一字多義／上下文：all she needs is butter = 她唯一還需要的東西是奶油",
    "skills": [
      "V.POLYSEMY"
    ],
    "teacherExplanation": "Now all she needs is butter 的意思是「現在她唯一還需要的是奶油」。前面已經有麵粉、蛋、糖、牛奶，只差奶油，所以 all = the only thing（唯一的東西）。",
    "reviewAdvice": "遇到常見字在句子裡怪怪的（all 不是「全部」），就回上下文：前面已經有哪些東西？還缺什麼？",
    "questionType": "reading_comprehension",
    "importedAt": "2026-12-12T09:00:00.000Z"
  },
  {
    "id": "2026-12-08_2fljr3",
    "examDate": "2026-12-08",
    "examName": "L7 Week 15 週考（12/8，88 分）",
    "section": "G. Combine or rewrite（15%）",
    "questionText": "① My father has a very hard job. ② My father has to work late every night. (…so…)",
    "studentAnswer": "未知（原答案已訂正，看不到）；老師批註「這題考 so，怎麼寫 because」，推測原本用 because 連接",
    "correctAnswer": "My father has a very hard job, so he has to work late every night.",
    "errorCategory": "sentence_structure",
    "rawErrorType": "so／because：so 接「結果」，because 接「原因」；題目指定 so，要把原因放前面、結果放後面",
    "skills": [
      "G.CONJ.so_because"
    ],
    "teacherExplanation": "題目要求用 so。so 的前面是原因（①父親的工作很辛苦），so 的後面是結果（②他每晚要工作到很晚）：①, so ②。老師在旁邊寫了三種寫法：Because ①, ②.／② because ①.／①, so ②.，這題要用最後一種。",
    "reviewAdvice": "先問：哪一句是原因，哪一句是結果？用 so 的時候，原因放前面（前面加逗號），結果放後面。題目括號寫哪個連接詞就用哪個。",
    "questionType": "rewrite",
    "importedAt": "2026-12-12T09:00:00.000Z"
  },
  {
    "id": "2026-12-08_qb4poa",
    "examDate": "2026-12-08",
    "examName": "L7 Week 15 週考（12/8，88 分）",
    "section": "G. Combine or rewrite（15%）",
    "questionText": "① Lucy is late for school. ② She missed the bus. (…because…)",
    "studentAnswer": "Luck is late for school because she missed the bus.（老師批註：又犯 spelling mistake，Lucy → Luck；已訂正）",
    "correctAnswer": "Lucy is late for school because she missed the bus.",
    "errorCategory": "spelling",
    "rawErrorType": "抄寫拼字：題目裡的人名 Lucy 要逐字母抄對，不能寫成 Luck",
    "skills": [
      "M.SPELL.careful_copy"
    ],
    "teacherExplanation": "句型 ① because ② 是對的，錯在人名拼字：題目寫的是 Lucy（露西），她抄成了 Luck（運氣）。這是粗心抄寫的錯。",
    "reviewAdvice": "寫完後把題目裡的人名、地名一個字母一個字母對一次。老師說「又」犯同樣的拼字錯，要特別養成檢查的習慣。",
    "questionType": "rewrite",
    "importedAt": "2026-12-12T09:00:00.000Z"
  }
];

export default data;
