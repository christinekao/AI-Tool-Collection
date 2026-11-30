# Workflow Quality Review 03｜Data, Security & Routing（2026-11-30）

固定基準 `d6df0b2c740d57f9ca1f06ad972eaa730809886a`（#184 修正後 head），疊於 #184，不得先合併到父分支。#183 已合併，主線 P1／Live／V2／Intake／Catalog Sync 及更新後 Pages 46396440266 成功。#184 原 V2／P1／Live 通過，Intake run 46396454059 四筆 classificationReason 過短；已僅修正該說明，新 head 待四項 CI。

本批五筆、22 階段，原四筆 problem／strategy 空；PII 原有非空內容保留原義並補假名化、外送授權及還原限制。原全部階段 outputs／gate 空。讀取五筆 Workflow、五筆 Combination、Audit06 五案例（14 成員引用，12 唯一 Resource）、12 Resource 的庫內 purpose／limitations／implementation 摘要及 PII 三筆既有 Concept 定義。保留原有 stage ID/title/順序/uses/unresolvedUses、正式引用、goal、notes、Tags、分類及歷史欄位。未重新核實外部最新版本或實測整合。

| 固定原版 | 階段 | 驗收責任 |
|---|---:|---|
| [stack](https://github.com/christinekao/AI-Tool-Collection/blob/d6df0b2c740d57f9ca1f06ad972eaa730809886a/data/workflows/stack.json) | 4 | 先依授權建立可追溯的文件資料，再將文件檢索與結構化查詢分為兩條獨立路徑；按問題選擇必要路徑，最後以各自來源、使用者權限與實際結果驗收，不強制每題查兩邊。 |
| [web-research-agent-stack](https://github.com/christinekao/AI-Tool-Collection/blob/d6df0b2c740d57f9ca1f06ad972eaa730809886a/data/workflows/web-research-agent-stack.json) | 3 | 先確認合法可讀的來源和存取範圍，按需要擷取與正規化，最後將主張連回原文及時間，分離研究來源庫與模型日誌。 |
| [local-pii-ai-processing-loop](https://github.com/christinekao/AI-Tool-Collection/blob/d6df0b2c740d57f9ca1f06ad972eaa730809886a/data/workflows/local-pii-ai-processing-loop.json) | 5 | 本機偵測與 reversible masking → 雲端只處理經授權及覆核的 placeholder 副本 → 本機依 job 與範圍 restore → privacy QA gate；外送或還原不獲核准時留在本機或停止。 |
| [system-1-system-2-agent-routing-stack](https://github.com/christinekao/AI-Tool-Collection/blob/d6df0b2c740d57f9ca1f06ad972eaa730809886a/data/workflows/system-1-system-2-agent-routing-stack.json) | 5 | 用型別化決策及獨立標註集校準低風險自動化，再按能力、預算與資料政策路由；高風險、低信心或衝突優先升級人工，執行前獨立檢查副作用授權。 |
| [stateful-repository-agent-automation-stack](https://github.com/christinekao/AI-Tool-Collection/blob/d6df0b2c740d57f9ca1f06ad972eaa730809886a/data/workflows/stateful-repository-agent-automation-stack.json) | 5 | 用事件與 commit 定位任務，隔離有版本的專案記憶與唯讀推理，再以獨立最小權限 job 驗證提案並執行已核准操作；只保留可追溯結果，固定 CI 繼續由確定性流程負責。 |

PII Guard 原4個 stage Resource 引用與3 Concept 引用保留；其他候選不升格。原 PII problem：直接上傳 PII 有風險，永久遮罩又會破壞最終文件可用性。原 strategy：本機偵測與 reversible masking → 雲端只處理 placeholder → 本機 restore → privacy QA gate。

保留 Audit06 review-only、既有圖解及 Graph。擴充既有結構與三入口瀏覽器驗收（新增15頁，累計45頁）；CI、正式站、獨立閱讀及實際運行另驗。下一批 D：goal-build-evidence-learning-loop、voice-publish-evidence-social-content-loop。
