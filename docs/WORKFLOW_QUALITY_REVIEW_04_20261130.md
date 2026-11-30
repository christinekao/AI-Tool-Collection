# Workflow Quality Review 04｜Learning & Feedback（2026-11-30）

固定基準 `868707d89c9e8ea59716c380df6248211c985f8f`（#185 head）；#184 修正後四項 CI 全通過，合併 b8093914285c2d17661c13c07e9ded5f9eb35ea0。#185 已核對 main 變動路徑並改指 main，原 Intake／V2／Live 通過，Unit 與正式站另驗。本批以 #185 head 為基準，須依序合併。

## 範圍與證據
兩筆 Workflow、15 階段；原 problem／strategy 均非空，保留原義並明確補強獨立學習及公開操作邊界；原各階段 outputs／gate 全空。重讀兩筆 Workflow、兩筆同名 Combination、Audit06 兩案例（Learning 0、Social 1 正式成員）、5 個唯一 Concept 定義與 solutionMethods、Social Post Resource 的 purpose／limitations／implementationKnowledge。未解析學習 Skill 與上游原版本未重新核實，Social Post 的 capability／操作與成效亦未實測。

| 固定原版 | 階段 | 驗收責任 |
|---|---:|---|
| [goal-build-evidence-learning-loop](https://github.com/christinekao/AI-Tool-Collection/blob/868707d89c9e8ea59716c380df6248211c985f8f/data/workflows/goal-build-evidence-learning-loop.json) | 8 | 先依任務目標及程度定位學習路徑，保存跨 Session 狀態；每課依召回、問題、心智模型、預測、親手實作、執行證據及 production mapping 進行，再以本人解釋、小變更及未見過的變形題驗收。未通過回到對應缺口，不以閱讀或 Agent 代做計為熟練。 |
| [voice-publish-evidence-social-content-loop](https://github.com/christinekao/AI-Tool-Collection/blob/868707d89c9e8ea59716c380df6248211c985f8f/data/workflows/voice-publish-evidence-social-content-loop.json) | 7 | 建立具來源的版本化 voice 與 current brief，依平台、目標及可比資料規劃並撰寫。外部操作前獨立核對帳號、內容、範圍、期限、核准及實際 capability；回查實際發布後才收集一致口徑的成效，再以含反例與混雜因素的比較更新規則。 |

原 stage ID、title、順序、uses、unresolvedUses、正式引用、goal、notes、Tags、分類及歷史欄位保留；兩筆各3個 Concept 引用不變，全部 Workflow stage uses 原為空，維持空；Social Post 只保留既有 Combination 成員及 Audit06 的三階段候選，不升格。

## 原有問題與策略留存
### goal-build-evidence-learning-loop
- Problem：AI / ML 教學資源往往零散，學習者容易只看解說或複製程式碼；加入 Coding Agent 後又更容易直接取得答案，導致『完成內容』與『真的能解釋、修改、驗證』脫鉤。
- Solution Strategy：先用目標與程度決定學習路徑，把每一課固定成問題理解 → 概念與預測 → from-scratch build → 實際執行與保存 evidence → production mapping → quiz / review gate；只有能解釋輸出並做出小改動時才往下走，進度則寫入持久 state。

### voice-publish-evidence-social-content-loop
- Problem：一次性 AI 文案沒有持久 voice 與成效記憶；跨平台直接複製容易忽略平台差異；若生成後直接自動發布，錯誤與未驗證的 browser automation 會直接轉成公開風險。
- Solution Strategy：把 social content 視為閉環系統：先建立持久 voice 與 current brief，再做規劃與平台化草稿；公開行為前加入 approval / capability gate；發布後把 outcome 轉成結構化 evidence，經比較與 confound-aware analysis 更新下一輪規則。

## 驗收與限制
擴充結構與三入口瀏覽器測試（新增6頁，累計51頁）；本次只改五個內容欄位與 intakeReview，不調整 Graph、19圖、Audit06 或驗收標準。Learning 區分本人與 Agent 產物、預測與執行、遷移與閱讀進度；Social 區分草稿、排程、真實發布、留言授權、回執與指標，不將相關性當因果。所有 Gate 為設計契約，不代表執行或成效。下一批 E：Engineering Verification（7筆），依既有重建順序。
