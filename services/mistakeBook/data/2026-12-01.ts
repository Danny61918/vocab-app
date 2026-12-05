import { MistakeRecord } from '../types';

// Imported from the parent's photos of the L7 Week 14 weekly test of 2026-12-01 (Annie, 4A; Incredible English 4 U3,
// New Round-Up 2 U6-7, Writing TB A1 U6-7). Paper score 84.
// Score check (reconciled): A -4, B -2, E -3, F -5 (-2 and -3), G -2 = 16 -> 84.
// Red circle (or red slash) plus a corrected answer = deducted and corrected; the original answers are not visible.
// The parent confirmed: A -4 is A2 and A14; B -2 is B2 (both blanks wrong); F's wrong items are F1, F2, F4 and F5.
//   - F1: teacher wrote "Careless!" and 寫完沒有確實檢查; which word was wrong cannot be read.
//   - F2 / F5: the s of feels / takes / eats is circled in red, so the missing -s is inferred, not seen.
//   - F4: red circles near Because / restaurants; the exact error cannot be read.
//   - E-1 Q3-5 and G Q4-5: 1 point each; original answers not visible.
// Teacher's note on page 1: 仍沒註記。圈主詞、Time words、時態。Do the correction! -> she should circle the subject and the
// time words before answering.
// Second paper of the same day: the L7 Week 14 vocabulary test (44/50). Points lost: A-1 Q5 -2, A-2 Q1 -2, B Q4 -2 = 6.
// The parent confirmed A-1 Q5 (junk food) and B Q4 (at last) were both lowercase at the start of the sentence.
// See services/mistakeBook/types.ts for the import process.
const data: MistakeRecord[] = [
  {
    "id": "2026-12-01_ui9vap",
    "examDate": "2026-12-01",
    "examName": "L7 Week 14 週考（12/1，84 分）",
    "section": "A. Choose the correct answer（36%）",
    "questionText": "My brothers ___ next door at present.",
    "options": [
      "(a) is sing",
      "(b) singing",
      "(c) are singing",
      "(d) sing"
    ],
    "studentAnswer": "未知（原答案已訂正，看不到），已訂正為 (c)",
    "correctAnswer": "(c) are singing",
    "errorCategory": "verb_tense",
    "rawErrorType": "現在進行式：at present 要用 be + V-ing，複數主詞配 are",
    "skills": [
      "G.PROG.present_continuous"
    ],
    "teacherExplanation": "at present（現在）表示正在發生，用現在進行式 be + V-ing。My brothers 是複數，be 動詞用 are：are singing。",
    "reviewAdvice": "老師要她先圈主詞（My brothers → they）和時間線索字（at present），再決定時態和 be 動詞。",
    "questionType": "multiple_choice",
    "importedAt": "2026-12-05T09:00:00.000Z"
  },
  {
    "id": "2026-12-01_3qxgez",
    "examDate": "2026-12-01",
    "examName": "L7 Week 14 週考（12/1，84 分）",
    "section": "A. Choose the correct answer（36%）",
    "questionText": "My parents work in the garden ___.",
    "options": [
      "(a) at the moment",
      "(b) never",
      "(c) once a month",
      "(d) today"
    ],
    "studentAnswer": "未知（原答案已訂正，看不到），已訂正為 (c)",
    "correctAnswer": "(c) once a month",
    "errorCategory": "verb_tense",
    "rawErrorType": "用動詞形式反推時間線索字：work 是現在簡單式，要配習慣的線索字",
    "skills": [
      "G.PROG.present_continuous",
      "G.ADV.frequency_position"
    ],
    "teacherExplanation": "句子的動詞是 work（現在簡單式），要配表示習慣的 once a month。at the moment、today 要配進行式 are working；never 要放在動詞前面（never work），不能放句尾。",
    "reviewAdvice": "反過來練：先看動詞是 work 還是 are working，再找配得上的線索字。",
    "questionType": "multiple_choice",
    "importedAt": "2026-12-05T09:00:00.000Z"
  },
  {
    "id": "2026-12-01_1fizzwf",
    "examDate": "2026-12-01",
    "examName": "L7 Week 14 週考（12/1，84 分）",
    "section": "B. Put the verbs into the Present Simple or the Present Continuous（12%）",
    "questionText": "My sister ___ usually ___ (not eat) breakfast because she always wakes up at 12 o'clock.",
    "studentAnswer": "未知（原答案已訂正，看不到）（兩格都錯），已訂正為 doesn't / eat",
    "correctAnswer": "doesn't / eat",
    "errorCategory": "verb_tense",
    "rawErrorType": "現在簡單式否定：he/she 用 doesn't，後面動詞用原形；頻率副詞夾在中間",
    "skills": [
      "G.NEG.dont_doesnt",
      "G.ADV.frequency_position"
    ],
    "teacherExplanation": "My sister 是一個人（she），習慣的否定用 doesn't，後面的動詞回到原形 eat：doesn't usually eat。usually 放在 doesn't 和 eat 中間。",
    "reviewAdvice": "先圈主詞（My sister → she）和 usually、always，判斷是習慣（簡單式），再寫 doesn't + 原形。",
    "questionType": "fill_blank",
    "importedAt": "2026-12-05T09:00:00.000Z"
  },
  {
    "id": "2026-12-01_u8e06u",
    "examDate": "2026-12-01",
    "examName": "L7 Week 14 週考（12/1，84 分）",
    "section": "E-1. CLIL True or False（5%）",
    "questionText": "Your heart beats more when you read than when you skip rope.",
    "options": [
      "T",
      "F"
    ],
    "studentAnswer": "未知（原答案已訂正，看不到），已訂正為 F",
    "correctAnswer": "F",
    "errorCategory": "content_comprehension",
    "rawErrorType": "科普：運動時心跳比較快，看書時比較慢",
    "skills": [
      "R.CLIL.science"
    ],
    "teacherExplanation": "跳繩是運動，心跳會變快；看書時心跳比較慢。所以「看書時心跳比跳繩時多」是錯的（老師訂正為 slower）。",
    "reviewAdvice": "和 E-2 的表一起記：吃早餐 70、走路 100、跑步 150 BPM，越用力心跳越快。",
    "questionType": "multiple_choice",
    "importedAt": "2026-12-05T09:00:00.000Z"
  },
  {
    "id": "2026-12-01_6ne4v6",
    "examDate": "2026-12-01",
    "examName": "L7 Week 14 週考（12/1，84 分）",
    "section": "E-1. CLIL True or False（5%）",
    "questionText": "To take your pulse, press your stomach gently with your thumb.",
    "options": [
      "T",
      "F"
    ],
    "studentAnswer": "未知（原答案已訂正，看不到），已訂正為 F",
    "correctAnswer": "F",
    "errorCategory": "content_comprehension",
    "rawErrorType": "科普：量脈搏要按手腕，不是肚子",
    "skills": [
      "R.CLIL.science"
    ],
    "teacherExplanation": "量脈搏要輕按手腕（wrist），不是肚子（stomach）。老師把 stomach 改成 wrist。",
    "reviewAdvice": "自己按手腕找脈搏，數 1 分鐘跳幾下，順便記住 wrist 這個字。",
    "questionType": "multiple_choice",
    "importedAt": "2026-12-05T09:00:00.000Z"
  },
  {
    "id": "2026-12-01_1wb6cdd",
    "examDate": "2026-12-01",
    "examName": "L7 Week 14 週考（12/1，84 分）",
    "section": "E-1. CLIL True or False（5%）",
    "questionText": "We measure our pulse in beats per minute (BMP).",
    "options": [
      "T",
      "F"
    ],
    "studentAnswer": "未知（原答案已訂正，看不到），已訂正為 F",
    "correctAnswer": "F",
    "errorCategory": "content_comprehension",
    "rawErrorType": "科普縮寫：beats per minute 是 BPM，不是 BMP",
    "skills": [
      "R.CLIL.science"
    ],
    "teacherExplanation": "beats per minute 取每個字的第一個字母，是 B-P-M（BPM）。題目寫成 BMP，順序錯了，所以是 F。",
    "reviewAdvice": "縮寫照字的順序：Beats Per Minute → BPM。這種題要逐字對字母。",
    "questionType": "multiple_choice",
    "importedAt": "2026-12-05T09:00:00.000Z"
  },
  {
    "id": "2026-12-01_11t75te",
    "examDate": "2026-12-01",
    "examName": "L7 Week 14 週考（12/1，84 分）",
    "section": "G. Reading 1（5%）",
    "questionText": "Which animal is a mammal?",
    "options": [
      "(a) a shark",
      "(b) a starfish",
      "(c) a sea urchin",
      "(d) a whale"
    ],
    "studentAnswer": "未知（原答案已訂正，看不到），已訂正為 (d)",
    "correctAnswer": "(d) a whale",
    "errorCategory": "content_comprehension",
    "rawErrorType": "閱讀細節：文章說 whales are mammals",
    "skills": [
      "R.DETAIL"
    ],
    "teacherExplanation": "文章寫「Whales can dive deep. But they are mammals.」所以哺乳類是鯨魚。鯊魚是魚（Sharks are a kind of fish）。",
    "reviewAdvice": "回文章找題目的關鍵字（mammal），答案就在那一句。",
    "questionType": "reading_comprehension",
    "importedAt": "2026-12-05T09:00:00.000Z"
  },
  {
    "id": "2026-12-01_u3s0pr",
    "examDate": "2026-12-01",
    "examName": "L7 Week 14 週考（12/1，84 分）",
    "section": "G. Reading 1（5%）",
    "questionText": "Which of the following is TRUE?",
    "options": [
      "(a) Starfish and sea urchins live in shallow water.",
      "(b) Whales can dive deep, but they need to come up for air.",
      "(c) Sea horses come and go with the tides.",
      "(d) Both sharks and starfish are fish, so they have gills."
    ],
    "studentAnswer": "未知（原答案已訂正，看不到），已訂正為 (b)",
    "correctAnswer": "(b) Whales can dive deep, but they need to come up for air.",
    "errorCategory": "content_comprehension",
    "rawErrorType": "閱讀細節：選項把文章裡不同動物的特徵互換",
    "skills": [
      "R.DETAIL"
    ],
    "teacherExplanation": "(b) 對：鯨魚能潛很深，但是哺乳類要上來換氣。(a) 住淺水的是海馬；(c) 隨潮汐來去的是海星和海膽；(d) 海星不是魚。",
    "reviewAdvice": "每個選項都回文章找出處，看主角（哪種動物）有沒有被換掉。",
    "questionType": "reading_comprehension",
    "importedAt": "2026-12-05T09:00:00.000Z"
  },
  {
    "id": "2026-12-01_6zvfsj",
    "examDate": "2026-12-01",
    "examName": "L7 Week 14 週考（12/1，84 分）",
    "section": "F. Combine the sentences（15%）",
    "questionText": "Ken likes eating sweets and hates exercising. Ken is unhealthy. (…because…)",
    "studentAnswer": "未知（原答案已訂正，看不到）（老師寫 Careless!，訂正後重寫一次）",
    "correctAnswer": "Ken is unhealthy because he likes eating sweets and hates exercising.",
    "errorCategory": "context_carelessness",
    "rawErrorType": "合併句子粗心：老師註記「寫完沒有確實檢查」，錯處看不出",
    "skills": [
      "FMT.careless",
      "M.COMBINE.missing_words"
    ],
    "teacherExplanation": "結果（Ken is unhealthy）放前面，原因放 because 後面；第二次提到 Ken 改成 he。老師提醒的三種寫法：Because ①, ②。／② because ①。／①, so ②。",
    "reviewAdvice": "寫完逐字對照原句檢查：大寫、動詞的 s、句點都要在。",
    "questionType": "rewrite",
    "importedAt": "2026-12-05T09:00:00.000Z"
  },
  {
    "id": "2026-12-01_1ypih5b",
    "examDate": "2026-12-01",
    "examName": "L7 Week 14 週考（12/1，84 分）",
    "section": "F. Combine the sentences（15%）",
    "questionText": "Stanley feels hot in the classroom. Stanley takes off his coat. (…so…)",
    "studentAnswer": "未知（原答案已訂正，看不到）（feels、takes 的 s 被紅筆圈起，推測原本漏寫 s）",
    "correctAnswer": "Stanley feels hot in the classroom, so he takes off his coat.",
    "errorCategory": "verb_tense",
    "rawErrorType": "合併句子時漏了第三人稱的 s（推測，依紅筆圈的位置）",
    "skills": [
      "G.SVA.third_person_s",
      "M.COMBINE.missing_words"
    ],
    "teacherExplanation": "Stanley／he 是一個人，現在簡單式的動詞要加 s：feels、takes。so 前面加逗號，第二次提到 Stanley 改成 he。",
    "reviewAdvice": "合併完再檢查一次：主詞是一個人時，每個動詞都有 s 嗎？",
    "questionType": "rewrite",
    "importedAt": "2026-12-05T09:00:00.000Z"
  },
  {
    "id": "2026-12-01_1sj17m0",
    "examDate": "2026-12-01",
    "examName": "L7 Week 14 週考（12/1，84 分）",
    "section": "F. Combine the sentences（15%）",
    "questionText": "Restaurants are always crowded on Saturdays. I prefer eating at home. (Because…)",
    "studentAnswer": "未知（原答案已訂正，看不到）（Because 和 restaurants 附近有紅筆圈，錯處看不清楚）",
    "correctAnswer": "Because restaurants are always crowded on Saturdays, I prefer eating at home.",
    "errorCategory": "sentence_structure",
    "rawErrorType": "用 Because 開頭合併句子：原因在前、逗號、結果在後（錯處不可見）",
    "skills": [
      "M.COMBINE.missing_words",
      "M.PUNCT.comma_period"
    ],
    "teacherExplanation": "Because 放句首時，原因先說，後面加逗號，再接結果：Because restaurants are always crowded on Saturdays, I prefer eating at home. 原本句首的 Restaurants 移到 Because 後面要改成小寫。",
    "reviewAdvice": "Because 開頭的句子，檢查三件事：Because 大寫、原因後面有逗號、句尾有句點。",
    "questionType": "rewrite",
    "importedAt": "2026-12-05T09:00:00.000Z"
  },
  {
    "id": "2026-12-01_ganzjc",
    "examDate": "2026-12-01",
    "examName": "L7 Week 14 週考（12/1，84 分）",
    "section": "F. Combine the sentences（15%）",
    "questionText": "The dog is hungry. The dog eats its food quickly. (…so…)",
    "studentAnswer": "未知（原答案已訂正，看不到）（eats 的 s 被紅筆圈起，推測原本漏寫 s）",
    "correctAnswer": "The dog is hungry, so it eats its food quickly.",
    "errorCategory": "verb_tense",
    "rawErrorType": "合併句子時漏了第三人稱的 s（推測，依紅筆圈的位置）",
    "skills": [
      "G.SVA.third_person_s",
      "M.COMBINE.missing_words"
    ],
    "teacherExplanation": "The dog／it 是一隻，現在簡單式的動詞要加 s：eats。so 前面加逗號，第二次提到 the dog 改成 it。",
    "reviewAdvice": "合併完再檢查一次：主詞是一個（he / she / it）時，動詞有 s 嗎？",
    "questionType": "rewrite",
    "importedAt": "2026-12-05T09:00:00.000Z"
  },
  {
    "id": "2026-12-01_13v9j6x",
    "examDate": "2026-12-01",
    "examName": "L7 Week 14 單字測驗（12/1，44/50）",
    "section": "A-1. Complete the sentences with the words from the box. Capitalize where necessary.（20%）",
    "questionText": "___ tastes good, but it is not good for your body. Eating too much can make you feel tired.",
    "studentAnswer": "junk food（句首沒有大寫，家長確認）",
    "correctAnswer": "Junk food",
    "errorCategory": "capitalization",
    "rawErrorType": "句首要大寫（題目有要求 Capitalize where necessary）",
    "skills": [
      "M.CAP.letter_case"
    ],
    "teacherExplanation": "空格在句子最前面，第一個字母要大寫：Junk food。題目上方也寫了 Capitalize where necessary。",
    "reviewAdvice": "看到空格在句首，寫完先檢查第一個字母有沒有大寫。",
    "questionType": "fill_blank",
    "importedAt": "2026-12-05T09:30:00.000Z"
  },
  {
    "id": "2026-12-01_ctaw9l",
    "examDate": "2026-12-01",
    "examName": "L7 Week 14 單字測驗（12/1，44/50）",
    "section": "A-2. Choose the best answer to complete the sentence.（20%）",
    "questionText": "We ___ to the woods by jeep. It's fun to see so many wild animals there.",
    "options": [
      "(a) beat",
      "(b) press",
      "(c) travel"
    ],
    "studentAnswer": "未知（原答案已訂正，看不到），已訂正為 (c)",
    "correctAnswer": "(c) travel",
    "errorCategory": "content_comprehension",
    "rawErrorType": "依句意選字：by jeep 去樹林 → travel（旅行、移動）",
    "skills": [
      "V.CONTEXT"
    ],
    "teacherExplanation": "by jeep（坐吉普車）去 the woods（樹林），是「旅行、移動到某地」：travel。beat 是打、心跳；press 是按、壓。",
    "reviewAdvice": "把三個字都放進句子念一次，看哪個意思說得通。",
    "questionType": "multiple_choice",
    "importedAt": "2026-12-05T09:30:00.000Z"
  },
  {
    "id": "2026-12-01_17fb1fk",
    "examDate": "2026-12-01",
    "examName": "L7 Week 14 單字測驗（12/1，44/50）",
    "section": "B. Choose the correct idioms or phrases to complete the sentences. Capitalize where necessary.（20%）",
    "questionText": "___, we finished the big puzzle. It took us a long time, but we did it!",
    "studentAnswer": "at last（句首沒有大寫，家長確認）",
    "correctAnswer": "At last",
    "errorCategory": "capitalization",
    "rawErrorType": "句首要大寫（題目有要求 Capitalize where necessary）",
    "skills": [
      "M.CAP.letter_case"
    ],
    "teacherExplanation": "at last（最後、終於）放在句首，第一個字母要大寫：At last。片語選對了，只差大寫。",
    "reviewAdvice": "同一張考卷 A-1 也錯在句首大寫。寫完每一格，先看它是不是在句子最前面。",
    "questionType": "fill_blank",
    "importedAt": "2026-12-05T09:30:00.000Z"
  }
];

export default data;
