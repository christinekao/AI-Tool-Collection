# Concept Improvement 11｜完成剩餘八個 Concept（2026-11-30）

基準 main `b5745dd49d857a68e32dc06dfcaf6ccae1304f1b`；第十批 #161 尚待 Live Intent Knowledge QA 時採獨立分支，避免圖解 JSON 及 handoff 衝突。依使用者確認的「知識整合而非追加」，直接重構原有欄位，不新增一份平行正文；原始完整版本以固定 Git 連結回查，不再重抄歷史例子。

| Concept | S/P/W | 原知識點→改後位置 | 圖解判斷 |
|---|---:|---|---|
| [constrained-generative-ui](https://github.com/christinekao/AI-Tool-Collection/blob/b5745dd49d857a68e32dc06dfcaf6ccae1304f1b/data/concepts/constrained-generative-ui.json) | 1/0/0 | 允許 schema、設計元件、串流及實際 UI 驗收→方法1–5；新增獨立執行授權 | 圖：Schema → 受控 Renderer → API；畫清權限邊界 |
| [constraint-bounded-editing](https://github.com/christinekao/AI-Tool-Collection/blob/b5745dd49d857a68e32dc06dfcaf6ccae1304f1b/data/concepts/constraint-bounded-editing.json) | 1/0/0 | 白名單、原文保留、post-processing、每處理由與內容／結構授權→方法1–5 | 文字及 diff 即可；不重複製圖 |
| [cross-agent-harness-portability](https://github.com/christinekao/AI-Tool-Collection/blob/b5745dd49d857a68e32dc06dfcaf6ccae1304f1b/data/concepts/cross-agent-harness-portability.json) | 3/0/0 | 盤點、風險與人工批准、原生轉譯、原始設定及 drift→方法1–5；原 exampleRefs 保留 | 文字能力對照即可；避免重畫跨 Host 記憶圖 |
| [eval-gated-subagent-consolidation](https://github.com/christinekao/AI-Tool-Collection/blob/b5745dd49d857a68e32dc06dfcaf6ccae1304f1b/data/concepts/eval-gated-subagent-consolidation.json) | 1/0/0 | 原六項方法整合至方法1–6：流量／Chain、Baseline、Context 邊界、Skill／Tool、逐項比較、保留獨立性及治理 | 圖：相同案例比較，重大退步阻擋 |
| [outcome-weighted-agent-memory](https://github.com/christinekao/AI-Tool-Collection/blob/b5745dd49d857a68e32dc06dfcaf6ccae1304f1b/data/concepts/outcome-weighted-agent-memory.json) | 1/0/0 | 結果標籤、排序、decay、實際使用與生命週期→方法1–5；原 exampleRefs 保留 | 與反思及記憶圖互補，但先用文字說明權重≠可信度 |
| [source-first-job-intelligence](https://github.com/christinekao/AI-Tool-Collection/blob/b5745dd49d857a68e32dc06dfcaf6ccae1304f1b/data/concepts/source-first-job-intelligence.json) | 2/0/0 | 原七項方法完整拆入方法1–8：來源、schema、去重、狀態、facet、查詢、CV 證據與成效；2 refs 保留 | 圖：同職稱不同身分、原始來源、投遞驗證 |
| [system-1-decision-layer](https://github.com/christinekao/AI-Tool-Collection/blob/b5745dd49d857a68e32dc06dfcaf6ccae1304f1b/data/concepts/system-1-decision-layer.json) | 3/0/0 | 高頻判斷、typed primitive、單次 forward pass、多語／domain checkpoint、升級→方法1–5 | 圖：低風險快速決策／不確定升級／獨立授權 |
| [web-to-desktop-application-shell](https://github.com/christinekao/AI-Tool-Collection/blob/b5745dd49d857a68e32dc06dfcaf6ccae1304f1b/data/concepts/web-to-desktop-application-shell.json) | 2/0/0 | Renderer/main、preload IPC、OS 隔離、共用 Web codebase／跨平台→方法1–5 | 圖：Renderer／窄 Bridge／Main 信任邊界 |

合計 14 條既有出向關聯（S14/P0/W0，局部來源證據，非實測）。保留全部原始欄位、ID、分類、Tags、source、typed refs、情境、signals、tradeoffs；每筆四個驗收問題。此輪已完成八筆內容重構，累計 68/68 已實作（包含 #161 未合併的六筆）；不提前計為已發布。圖解候選五張，需在 #161 合併後基於最新版圖解資料實作及核對，不先複製舊圖解資料造成衝突。三筆不另畫的理由已記錄。

本報告只保存變更摘要、知識點位置、舊版本連結及驗收邊界，不重複正文。這是改寫時的局部語意檢查，並非 68 筆完整獨立去重審查。後續需完成全量知識去重、圖文覆蓋對應與閱讀層 fallback，再重建 Combination/Workflow；所有正式 refs、733 條雙向關聯及 443 修正候選維持。
