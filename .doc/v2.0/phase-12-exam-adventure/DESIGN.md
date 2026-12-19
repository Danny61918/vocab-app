# P12 — 大考冒險 · DESIGN

## 資料（靜態）
- `scripts/examAdventure/build.cjs`：讀 `serverData.ts`、`exampleSentencesData.ts` 與島／關卡分配表，產生 `services/examAdventure/exam-2026-12-30.ts`。
- 每個字產生兩題：`box`（字框填空用的句子）與 `mc`（另一個句子＋2 個干擾項，干擾項取自同一島、同詞性的字）。片語 `be X prep` 產生「選介系詞」題。
- 只用「單字原形完整出現在句子裡」的例句挖空（避免 spent/spend 這類不規則變化讓答案對不上）。
- 產生後由 Opus 盲解：字框檢查「每句只有一個字放得進去」，選擇題檢查「只有一個選項合理」。有問題的手動換句或換干擾項，記錄在檔頭。

## 結構
```
Island { id, title, emoji, levels: Level[] }
Level  { id, wordIds, boxA: BoxSet, boxB: BoxSet, mc: Question[] }   // boxA = 前半字，boxB = 後半字
Question { id, wordId, kind: 'box'|'mc'|'prep', stem(含一個 ___), answer, options }
```
- 第 1、3、5…次玩：boxA 的字用字框、其餘字用選擇題；第 2、4…次反過來（FR-6）。

## 進度（localStorage `vocab_exam_adventure`，依 setId 分）
`{ [setId]: { levels: { [levelId]: { plays, bestStars } }, runaway: wordId[], islandRewarded: islandId[] } }`
- 星星：3 = 全部第一次答對、2 = 錯 1–2 題、1 = 過關。
- 純函式 `services/examAdventure/progress.ts`：`recordLevelResult`、`runawayAfter`、`islandCleared`、`rewardFor`，全部單元測試。

## UI
- `components/ExamAdventure.tsx`：地圖（島 → 關卡格子、星星、逃跑名單入口）。
- `components/ExamAdventureLevel.tsx`：關卡遊玩（字框、選擇題、Boss 戰、結算）。
- App：大考卡片在有冒險資料的 set 顯示「進入大考冒險」，原本「全部」按鈕保留為小字次要選項。
