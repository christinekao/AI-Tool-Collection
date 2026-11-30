# Knowledge Quality Review 01｜圖解補齊（2026-11-30）

基準 main `5cd8d09c7d9afe1607d7bf88d967176f0390f25b`；#161 已合併，Pages run 46348225337 成功。#162 head 7137ca4ebba022c79ad5c91467409cc3881ae25a 仍待 P1；以下圖解依該 PR 五筆完整 Concept 內容核對，需與 #162 一併完成發布驗收。

| Concept | 新圖 ID | 教學推導 | 圖文判斷 |
|---|---|---|---|
| constrained-generative-ui | generative-ui-trust-boundary | 合法 Schema 不授權操作；Renderer／API 分離 | 暫保留全文；串流、可及性及其他細節未完整涵蓋 |
| eval-gated-subagent-consolidation | subagent-eval-comparison | 同案例比較，關鍵 FAIL 阻擋 | 暫保留全文；Baseline、逐項指標與候選條件未全部涵蓋 |
| source-first-job-intelligence | job-source-identity-validation | 三個來源、兩個職位；重新驗證狀態 | 暫保留全文；schema、facet、地理條件等不應隱藏 |
| system-1-decision-layer | system1-escalation-gate | 快速判斷、升級、獨立授權 | 方法4為後續精確覆蓋候選；其餘保留 |
| web-to-desktop-application-shell | desktop-ipc-trust-boundary | UI、窄 Bridge、原生授權邊界 | 暫保留全文；封裝、更新及跨平台測試未涵蓋 |

本批新增五張結構化圖解，原十四張完整保留；無 Canonical 修改、正式 typed refs 或 Graph Edge 變更。所有例子明標合成或架構示意，第三方未實測。跨 Agent Harness Portability、Constraint-Bounded Editing、Outcome-Weighted Agent Memory 仍採文字或對照，無強制製圖。

本批不宣稱 68 筆全量語意去重完成，未實作選擇性隱藏。下一步在兩入口採經審查的精確文字覆蓋對應：僅在圖成功載入且原文版本完全吻合時省略該段，其他文字及所有 Canonical 資料保留；需驗證缺圖、壞圖、版本變更與未涵蓋細節 fallback。完整跨 Concept 去重另行逐組審查，不自動合併或移除 ID。

驗收：新增五個 ID 納入現有 regression；PR CI、實際瀏覽器及正式 Pages 尚待驗收。不得將結構驗證當作視覺驗收。
