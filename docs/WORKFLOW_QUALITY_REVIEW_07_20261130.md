# Workflow Quality Review 07｜Media & Communication（2026-11-30）

固定基準 `4f194802bd6f96284b678489efd99caf847ed247`（#188 head）。#187 修正後四項 CI 通過、合併 6ae2247d59a0466c3e3f531ddf71c47918da16b7；#188 已核對 main 變動路徑並改指 main，原三項 CI 通過、Unit 待驗。本批依序合併。

四筆獨立 Workflow，共 26 階段，原有 57 項輸出、原文及非空 Gate 保留；補 4 個缺失 Gate。保留 ID、title、順序、uses、unresolvedUses、正式引用、goal、notes、來源、Tags、分類、原始分享文字、範例、branches、appliesTo、acceptanceCriteria、privacy/security/commercialUse、Skill 構想。重讀四筆 Workflow、六筆 Resource 的用途限制及兩筆 Prompt 規範；未重新查核上游版本與商用權利或運行能力。

| 固定原版 | 階段 | 補強責任 |
|---|---:|---|
| [claude-code-animation-reels-production-workflow](https://github.com/christinekao/AI-Tool-Collection/blob/4f194802bd6f96284b678489efd99caf847ed247/data/workflows/claude-code-animation-reels-production-workflow.json) | 7 | 保留準備階段及六步驟，依版本化素材、腳本、音軌與分鏡交付；未確認 renderer、費用或授權時停止，不以工具安裝當成影片完成。 |
| [multi-model-interview-followup-and-feedback-practice](https://github.com/christinekao/AI-Tool-Collection/blob/4f194802bd6f96284b678489efd99caf847ed247/data/workflows/multi-model-interview-followup-and-feedback-practice.json) | 5 | 先依真實履歷及 JD 建立題目與證據對照，再以角色差異提問、本人作答及明確 rubric 反覆練習；不以評分推估錄取結果。 |
| [reference-led-ai-image-video-production](https://github.com/christinekao/AI-Tool-Collection/blob/4f194802bd6f96284b678489efd99caf847ed247/data/workflows/reference-led-ai-image-video-production.json) | 9 | 保留原分支、範例及可選 Avatar；用共用 brief、素材權利、角色規格、時間碼與版本串接，僅選擇適用分支及經核准工具，未實際生成不得標成品。 |
| [reference-to-reusable-video-pattern](https://github.com/christinekao/AI-Tool-Collection/blob/4f194802bd6f96284b678489efd99caf847ed247/data/workflows/reference-to-reusable-video-pattern.json) | 5 | 以有來源的多案例觀察與可重現比較區分已觀察、作者宣稱、推論及候選模式；只有具有獨立用途及足夠證據的內容才提議分類，未經審核不寫入正式關聯。 |

Animation 的「六步驟」另含準備階段；原七階段及 Skill idea-only 保留，不生成影片。Interview 不代答、不補造履歷、不外送個資；Reference-led 保留圖片、有／無參考影片、可選 Avatar 路徑及實際編修要求；Pattern 只提出可查證、可去重候選，不升格 Graph 關聯。

Graph、Audit06、19圖及 Combination 測試範圍不變。擴充全部36筆 Workflow 結構與三入口瀏覽器測試（新增12頁，累計108頁）；新增完整性斷言：每筆 canonical Workflow 均有重建標記。CI、正式站、獨立閱讀及第三方運行另驗。

## 下一階段（尚未執行）
先確認 #188 與本批 PR 的 CI、依序合併、Catalog Sync、Pages deployment 及正式站。再以固定主線 snapshot 進行四層整合驗收：去重、各層獨立價值、正式引用與候選關聯區隔、實際三入口閱讀與查找。先提供證據及變更提案，不預先刪除、合併或調整 taxonomy。
