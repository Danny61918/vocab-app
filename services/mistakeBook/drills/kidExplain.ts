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
  // —— 簡化改寫（針對原本太長、術語太多或寫給家長看的說明）——
  "prog.pc#v13": {
    why: "isn't 後面的動詞要加 ing。",
    how: "看到 now，檢查 is 和 ing 有沒有都在。",
    example: { right: "The baby isn't sleeping now. She is awake.", wrong: "The baby isn't sleep now. She is awake." },
  },
  "2026-10-28_1tr2me8#v3": {
    why: "right now 正在做，要用 isn't + ing。",
    how: "看到 right now，選有 is 又有 ing 的。",
    example: { right: "Tom isn't watching TV right now. He is doing his homework.", wrong: "Tom doesn't watching TV right now. He is doing his homework." },
  },
  "2026-11-04_1o6exs5#v3": {
    why: "women 是很多個女生，動詞不加 s。",
    how: "很多人時，動詞用原本的樣子。",
    example: { right: "The women work in the library every Saturday.", wrong: "The women works in the library every Saturday." },
  },
  "2026-11-04_dpr04o#v2": {
    why: "feel 後面要接感覺，不能接病的名字。",
    how: "覺得不舒服用 feel sick；頭痛說 have a headache。",
    example: { right: "If you feel sick, tell your teacher and go to the nurse.", wrong: "If you feel headache, tell your teacher and go to the nurse." },
  },
  "gen.G.SVA.third_person_s#v4": {
    why: "Tom's brother 是一個人，do 要變 does。",
    how: "he / she 一個人時，do 要寫成 does。",
    example: { right: "Tom's brother does homework after dinner.", wrong: "Tom's brother do homework after dinner." },
  },
  "gen.G.SVA.third_person_s#v6": {
    why: "my grandma 是一個人，have 要變 has。",
    how: "he / she 一個人時，have 要寫成 has。",
    example: { right: "My grandma has breakfast at seven o'clock.", wrong: "My grandma have breakfast at seven o'clock." },
  },
  "gen.G.SVA.third_person_s#v15": {
    why: "The bird 是一隻，fly 要變 flies。",
    how: "y 前面不是 a/e/i/o/u，把 y 改成 ies。",
    example: { right: "The bird flies over the river every day.", wrong: "The bird fly over the river every day." },
  },
  "gen.G.SVA.third_person_s#v24": {
    why: "Tom's brother 是一個人，study 要變 studies。",
    how: "y 前面不是 a/e/i/o/u，把 y 改成 ies。",
    example: { right: "Tom's brother studies English at night.", wrong: "Tom's brother study English at night." },
  },
  "gen.G.SVA.third_person_s#v25": {
    why: "Ben 是一個人，carry 要變 carries。",
    how: "y 前面不是 a/e/i/o/u，把 y 改成 ies。",
    example: { right: "Ben carries a heavy bag to school.", wrong: "Ben carry a heavy bag to school." },
  },
  "supp.G.POSS.apostrophe_s#v3": {
    why: "children 最後沒有 s，要加 's。",
    how: "先看最後有沒有 s：沒有就加 's。",
    example: { right: "In the library, the children's books are on the low shelves.", wrong: "In the library, the childrens' books are on the low shelves." },
  },
  "supp.G.POSS.apostrophe_s#v6": {
    why: "men 最後沒有 s，要加 's。mens 不是字。",
    how: "men、women、children 都是加 's。",
    example: { right: "These shoes are for men. They are men's shoes.", wrong: "These shoes are for men. They are mens' shoes." },
  },
  "supp.G.PLURAL.noun_form#v4": {
    why: "shelf 變很多個時，f 要改成 ves。",
    how: "three 是很多個；記住 shelf→shelves。",
    example: { right: "There are three shelves in my bedroom. They are full of books.", wrong: "There are three shelfs in my bedroom. They are full of books." },
  },
  "supp.G.PLURAL.noun_form#v6": {
    why: "boy 的 y 前面是 o，直接加 s。",
    how: "y 前面是 a/e/i/o/u，就直接加 s。",
    example: { right: "The two boys are playing football in the park.", wrong: "The two boies are playing football in the park." },
  },
  "supp.G.PRON.reference#v1": {
    why: "visit 後面要用 her，不用 she。",
    how: "放在動詞後面的「她」，要寫 her。",
    example: { right: "My grandma loves flowers. I often visit her on Sundays.", wrong: "My grandma loves flowers. I often visit she on Sundays." },
  },
  "supp.G.PRON.reference#v4": {
    why: "apples 是很多個，放在 eat 後面要用 them。",
    how: "很多個東西放在動詞後面，用 them。",
    example: { right: "I like apples. I eat them every day.", wrong: "I like apples. I eat they every day." },
  },
  "supp.G.COUNT.uncountable#v2": {
    why: "water 不能一個一個數，不能加 s。",
    how: "水、果汁這種不能數的，不加 s 也不加 a。",
    example: { right: "My brother drinks a lot of water after soccer.", wrong: "My brother drinks a lot of waters after soccer." },
  },
  "supp.G.COUNT.uncountable#v3": {
    why: "rice 不能一個一個數，不用 many。",
    how: "能數的用 How many，不能數的用 How much。",
    example: { right: "How much rice do you want?", wrong: "How many rice do you want?" },
  },
  "supp.G.COUNT.uncountable#v4": {
    why: "homework 不能數，不能加 s 或 a。",
    how: "homework 永遠不加 s，也不加 a。",
    example: { right: "Tom has a lot of homework today, so he can't play outside.", wrong: "Tom has a lot of homeworks today, so he can't play outside." },
  },
  "supp.G.COUNT.uncountable#v5": {
    why: "much 和 a 都不能放在 eggs 前面。",
    how: "Are there 問很多個東西時，用 any。",
    example: { right: "Are there any eggs in the basket?", wrong: "Are there much eggs in the basket?" },
  },
  "supp.G.COUNT.uncountable#v6": {
    why: "juice 不能數，要用 isn't 不用 aren't。",
    how: "看到 any 和 Let's buy some，選 isn't。",
    example: { right: "There isn't any juice in the fridge. Let's buy some.", wrong: "There aren't any juice in the fridge. Let's buy some." },
  },
  "supp.M.COMBINE.missing_words#v4": {
    why: "violin 只有一把，要用 it。",
    how: "前面說過的一個東西，換成 it。",
    example: { right: "Davis has a violin and plays it every day.", wrong: "Davis has a violin and plays them every day." },
  },
  "supp.M.SPELL.ing_form#v2": {
    why: "dig 要多寫一個 g 再加 ing。",
    how: "記住 dig→digging、sit→sitting。",
    example: { right: "The dog is digging a hole in the garden.", wrong: "The dog is diging a hole in the garden." },
  },
  "supp.M.SPELL.ing_form#v6": {
    why: "write 要去掉 e，t 不用多寫。",
    how: "最後是不發音的 e，先去掉 e 再加 ing。",
    example: { right: "Tom is writing a letter to his grandma.", wrong: "Tom is writting a letter to his grandma." },
  },
  "supp2.G.SVA.third_person_s#v1": {
    why: "he 是一個人，中間有 still 也要加 s。",
    how: "動詞前面有 still，照樣要加 s。",
    example: { right: "Grandpa is very old, but he still walks in the park every morning.", wrong: "Grandpa is very old, but he still walk in the park every morning." },
  },
  "supp2.G.SVA.third_person_s#v3": {
    why: "Amy 是一個人，study 要變 studies。",
    how: "y 前面不是 a/e/i/o/u，把 y 改成 ies。",
    example: { right: "Amy studies math at home every evening.", wrong: "Amy studys math at home every evening." },
  },
  "supp2.G.PS.does_question_base#v2": {
    why: "your dog 是一隻，後面有 sleep 要用 Does。",
    how: "問一個人或一隻動物，用 Does 開頭。",
    example: { right: "Does your dog sleep in your bedroom?", wrong: "Do your dog sleep in your bedroom?" },
  },
  "supp2.G.PS.short_answer#v3": {
    why: "Amy and Kate 是兩個人，要用 they。",
    how: "兩個人以上，回答用 they。",
    example: { right: "Do Amy and Kate like ice cream? Yes, they do.", wrong: "Do Amy and Kate like ice cream? Yes, she do." },
  },
  "supp2.M.COMMA.series#v4": {
    why: "排在一起的動作，中間要用逗號隔開。",
    how: "最後兩個用 and，前面每個後面加逗號。",
    example: { right: "At the party, we sing, dance, draw and play games.", wrong: "At the party, we sing dance draw and play games." },
  },
  "supp3.G.ADV.frequency_position#v2": {
    why: "usually 放動詞前面；Jack 一個人用 goes。",
    how: "先放 usually，再看動詞要不要加 s。",
    example: { right: "Jack usually goes to school by bike.", wrong: "Jack goes usually to school by bike." },
  },
  "supp3.G.ADV.frequency_position#v3": {
    why: "at home 前面要有 are，often 放 are 後面。",
    how: "有 is / am / are 時，often 放在它後面。",
    example: { right: "My parents are often at home on Sundays.", wrong: "My parents often are at home on Sundays." },
  },
  "supp3.G.ADV.frequency_position#v4": {
    why: "always 放 do 前面；girls 很多人不加 s。",
    how: "always 放動詞前面；很多人時動詞不加 s。",
    example: { right: "The girls always do their homework after dinner.", wrong: "The girls do always their homework after dinner." },
  },
  "supp3.G.ADV.frequency_position#v5": {
    why: "有 Does 了，go 不能再加 s。",
    how: "Does 問句：usually 放 go 前面，go 不加 s。",
    example: { right: "Does Brian usually go to work by bike?", wrong: "Does Brian usually goes to work by bike?" },
  },
  "supp3.G.ADV.frequency_position#v6": {
    why: "never 放動詞前面；mother 一個人加 es。",
    how: "先放 never，再看動詞要不要加 s。",
    example: { right: "My mother never washes her car.", wrong: "My mother washes never her car." },
  },
  "supp3.G.ADV.frequency_position#v7": {
    why: "late 前面要有 is，sometimes 放 is 後面。",
    how: "late、tired 前面要先有 is / am / are。",
    example: { right: "Alex tries to get to school on time, but he is sometimes late.", wrong: "Alex tries to get to school on time, but he sometimes late." },
  },
  "supp3.G.ADV.frequency_position#v8": {
    why: "never 放動詞前面；兩個人不加 s。",
    how: "兩個人以上，動詞不加 s。",
    example: { right: "Mickey and Minnie never work on Sundays.", wrong: "Mickey and Minnie never works on Sundays." },
  },
  "supp3.G.ADV.frequency_position#v9": {
    why: "usually 放動詞前面；Max 一個人加 s。",
    how: "先放 usually，再看動詞要不要加 s。",
    example: { right: "Max usually speaks French at home.", wrong: "Max speaks usually French at home." },
  },
  "supp3.G.ADV.frequency_position#v10": {
    why: "tired 前面要有 am，often 放 am 後面。",
    how: "有 is / am / are 時，often 放在它後面。",
    example: { right: "I am often tired on Monday mornings.", wrong: "I often am tired on Monday mornings." },
  },
  "retest.2026-09-08_14htjqc#v0": {
    why: "後面說 her，只有一個女生，用 woman's。",
    how: "先找 her 或 their，看是一個還是很多個。",
    example: { right: "Those are the woman's baskets. They are her baskets.", wrong: "Those are the women's baskets. They are her baskets." },
  },
  "retest.2026-09-08_16odxee#v0": {
    why: "It's 是 it is，不是「它的」。",
    how: "後面接東西（tail）時，用沒有 ' 的 Its。",
    example: { right: "Look at the cat! Its tail is very long.", wrong: "Look at the cat! It's tail is very long." },
  },
  "retest.2026-09-08_xalgbp#v0": {
    why: "少了 '，boys 只是很多個男孩。",
    how: "最後已經有 s，就只加 '（boys'）。",
    example: { right: "These are the boys' bikes.", wrong: "These are the boys bikes." },
  },
  "retest.2026-09-08_1gywgvg#v0": {
    why: "their's 不是字；your 後面要接東西。",
    how: "句子結束了，用 hers 這種沒有 ' 的字。",
    example: { right: "These cameras are hers.", wrong: "These cameras are their's." },
  },
  "retest.2026-09-08_1a37aoj#v0": {
    why: "問「你們的」，回答要說「我們的」。",
    how: "問 yours，回答就用 ours。",
    example: { right: "A: Are those your bicycles? B: Yes, they are ours.", wrong: "A: Are those your bicycles? B: Yes, they are theirs." },
  },
  "retest.2026-09-18_1e8ptd8#v0": {
    why: "姊姊給了我，現在是我的，要用 my。",
    how: "看東西最後給了誰，就是誰的。",
    example: { right: "Look at my new sweaters. My sister gave them all to me. I like them very much.", wrong: "Look at her new sweaters. My sister gave them all to me. I like them very much." },
  },
  "retest.2026-09-24_s3b5vm#v0": {
    why: "兩台車是很多個，要用 They are。her's 不是字，要寫 hers。",
    how: "先看幾個（兩台車→They），再用沒有 ' 的 hers。",
    example: { right: "Mrs. Wilson has one red car and one white car. They are hers.", wrong: "Mrs. Wilson has one red car and one white car. They are her's." },
  },
  "retest.2026-09-24_l0b9sh#v0": {
    why: "chocolate 不能數，用 isn't 不用 aren't。",
    how: "不能數的東西用 is / isn't。",
    example: { right: "There isn't any chocolate on the table.", wrong: "There aren't any chocolate on the table." },
  },
  "retest.2026-09-24_eztouk#v0": {
    why: "their's 不是字，要寫 theirs。",
    how: "theirs、hers、ours 都不加 '。",
    example: { right: "Tony's pet snakes have green scales. The green scales are theirs.", wrong: "Tony's pet snakes have green scales. The green scales are their's." },
  },
  "retest.2026-09-29_p83bg2#v0": {
    why: "cheese 不能一個一個數，要用 There is。",
    how: "其他句子有錯，像 mens' 要寫成 men's。",
    example: { right: "There is some cheese on the shelf.", wrong: "There are some cheese on the shelf." },
  },
  "retest.2026-10-13_nr6q4q#v0": {
    why: "it's 是 it is，「牠的」要用 its。",
    how: "後面接 face 這種東西，用沒有 ' 的 its。",
    example: { right: "The sheep looks cute, but its face is sad.", wrong: "The sheep looks cute, but it's face is sad." },
  },
  "retest.2026-10-13_1m883fu#v0": {
    why: "sandwiches 是很多個，要用 There are。",
    how: "其他句子有錯，像 fallinger 不是字。",
    example: { right: "There are some sandwiches in the picnic basket.", wrong: "There is some sandwiches in the picnic basket." },
  },
  "retest.2026-10-13_1b1zf4i#v0": {
    why: "presents 是很多個，所以用 are。",
    how: "先看東西能不能數：很多個用 are，不能數用 is。",
    example: { right: "There are some presents on the table.", wrong: "There is some presents on the table." },
  },
  "retest.2026-10-13_1ano0uj#v0": {
    why: "a pair of 是「一雙」，算一個，用 is。",
    how: "看到 a pair of，用 There is。",
    example: { right: "There is a pair of new sneakers on the shelf. I like them very much.", wrong: "There are a pair of new sneakers on the shelf. I like them very much." },
  },
  "retest.2026-10-13_1y7t5we#v0": {
    why: "正在做的事，要有 are 又有 ing。",
    how: "只有 ing、沒有 are 就不對。",
    example: { right: "Mary and her sister are throwing snowballs today.", wrong: "Mary and her sister throwing snowballs today." },
  },
  "retest.2026-10-13_17fkmxq#v0": {
    why: "schedule 是行程表，不是可以去的地方。",
    how: "看後面的線索：空氣新鮮、花很香。",
    example: { right: "We went to the countryside last weekend. The air was fresh, and the flowers smelled sweet.", wrong: "We went to the schedule last weekend. The air was fresh, and the flowers smelled sweet." },
  },
  "retest.2026-10-22_19n5539#v0": {
    why: "shine 不用多寫 n，去掉 e 加 ing。",
    how: "最後是不發音的 e：去 e 加 ing。",
    example: { right: "The sun is shining.", wrong: "The sun is shinning." },
  },
  "retest.2026-10-22_1p42ixh#v0": {
    why: "Are 要配很多個；notebook、Mandy 都是一個。",
    how: "Are 配很多個，Is 配一個。",
    example: { right: "Are there any computers in the library?", wrong: "Are there any computer in the library?" },
  },
  "retest.2026-10-22_1rsc7wx#v0": {
    why: "hundred 不加 s，中間還要加 and。",
    how: "329 唸 three hundred and twenty-nine。",
    example: { right: "The Eiffel Tower is three hundred and twenty-nine meters high.", wrong: "The Eiffel Tower is three hundreds twenty-nine meters high." },
  },
  "retest.2026-10-23_ilvirw#v0": {
    why: "後面還有 mother，不能用 theirs。",
    how: "後面有東西用 their；句子結束才用 theirs。",
    example: { right: "The hunters killed the mother bear. The poor cubs have lost their mother.", wrong: "The hunters killed the mother bear. The poor cubs have lost theirs mother." },
  },
  "retest.2026-10-23_1dmziw4#v0": {
    why: "回答說「是 Henry 的」，問的是誰的東西。",
    how: "先看回答在說什麼，再找配得上的問題。",
    example: { right: "A: Are these toys yours? B: No, they aren't. They're Henry's.", wrong: "A: Are Connie and her sister playing the violin at present? B: No, they aren't. They're Henry's." },
  },
  "retest.2026-10-23_1r3npn7#v0": {
    why: "其他句子的 is / are 和東西配錯了。",
    how: "很多個（books）配 aren't；不能數的配 isn't。",
    example: { right: "There aren't any books on the table.", wrong: "There isn't any books on the table." },
  },
  "retest.2026-10-25_10u86vg#v0": {
    why: "again and again 是「一次又一次」。",
    how: "結果跟原本想的不一樣，用 after all。",
    example: { right: "We thought we would lose the game, but we won it after all. We were happy in the end.", wrong: "We thought we would lose the game, but we won it again and again. We were happy in the end." },
  },
  "retest.2026-10-25_qd82su#v0": {
    why: "after all 不是「最喜歡、最重要」。",
    how: "要說「最重要、最喜歡」，用 above all。",
    example: { right: "Frank likes playing sports on a team. Above all, he enjoys playing football and basketball the most.", wrong: "Frank likes playing sports on a team. After all, he enjoys playing football and basketball the most." },
  },
  "retest.2026-10-28_12ipsev#v0": {
    why: "brilliant 是「很棒的」，不能放 times 前。",
    how: "說「好幾次」用 several times。",
    example: { right: "I have visited Japan several times. Every time I go there, I can find something new.", wrong: "I have visited Japan brilliant times. Every time I go there, I can find something new." },
  },
  "retest.2026-10-28_1tr2me8#v0": {
    why: "at the moment 正在做，要 isn't + ing。",
    how: "看到 at the moment，選有 is 又有 ing 的。",
    example: { right: "Monica isn't having pizza at the moment.", wrong: "Monica isn't have pizza at the moment." },
  },
  "retest.2026-11-13_nutlzk#v0": {
    why: "Uncle Drew 是一個人，動詞要加 s。",
    how: "一個人要加 s；often 這些字放動詞前面。",
    example: { right: "Uncle Drew often goes shopping on Mondays.", wrong: "Uncle Drew often go shopping on Mondays." },
  },
  "retest.2026-11-13_h7dgxw#v0": {
    why: "grandfather 是一個人，動詞要加 s 或 es。",
    how: "一個人要加 s；watch 最後是 ch，加 es。",
    example: { right: "My grandfather watches the 9 o'clock news every day.", wrong: "My grandfather watch the 9 o'clock news every day." },
  },
  "retest.2026-11-18_1iwyx5c#v0": {
    why: "hide 最後是 e，直接加 s 就好。",
    how: "hide 這種最後是 e 的字，只加 s。",
    example: { right: "The cat always hides its toy mouse under the sofa.", wrong: "The cat always hidies its toy mouse under the sofa." },
  },
  "retest.2026-11-18_12jg3ca#v0": {
    why: "sometimes 要放在 is 後面，不是前面。",
    how: "有 is / am / are 時，sometimes 放它後面。",
    example: { right: "Alex tries to get to school on time, but he is sometimes late.", wrong: "Alex tries to get to school on time, but he sometimes is late." },
  },
  "retest.2026-11-18_afv9dt#v0": {
    why: "星期幾前面用 on，不用 at。",
    how: "星期幾前面用 on（on Sundays）。",
    example: { right: "My sister and I have piano lessons on Saturday mornings.", wrong: "My sister and I have piano lessons at Saturday mornings." },
  },
};
