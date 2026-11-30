# Knowledge Quality Review 08｜Agent Architecture & Execution（2026-11-30）

基準 `fb443acc66e323695d29c029c78bcccc10a04141`。#167 主線 P1 46368267827、Catalog Sync 46368267779、V2 46368267855、Intake 46368267777、更新後 Pages 46368291056 成功。#168 對齊 main 後三項 CI 通過且合併 4c9dcd3a18e79a692ad8bc1c3314bf8606968185，正式站另驗。#169 八路徑 Git blob 核對無衝突，以非強制合併 commit fb443acc66e323695d29c029c78bcccc10a04141 對齊 main，舊 head 三項 CI 成功，新 head 尚未全部通過；本批暫疊於此，不得先合併。

六項獨立責任：Harness portability 是設定執行語意移植（不同於持久記憶可攜與 Session 恢復）；Generative UI 是元件及事件邊界；Bounded Editing 是局部差異；System 1 是低歧義快速判斷；Capability & Cost Routing 是資源選擇；Confidence Gate 是校準可靠度與自動處理門檻。共用授權要求不刪除；不得把信心等同真實正確率或授權。

| Concept（固定原版） | 正文字符改前→改後 | 知識點對照（改後欄位） |
|---|---:|---|
| [cross-agent-harness-portability](https://github.com/christinekao/AI-Tool-Collection/blob/fb443acc66e323695d29c029c78bcccc10a04141/data/concepts/cross-agent-harness-portability.json) | 860→785 | 原定義的同檔名不證等價→反模式1；設定、記憶、Session 獨立驗收→驗收4；原方法5正負觸發、Hook、Schema、權限、記憶與 drift→驗收3、4；秘密重新配置及平台差異保留。 |
| [constrained-generative-ui](https://github.com/christinekao/AI-Tool-Collection/blob/fb443acc66e323695d29c029c78bcccc10a04141/data/concepts/constrained-generative-ui.json) | 1007→913 | 原定義的描述欄位→方法1；Schema 非內容、授權與可用性證明→反模式2；原方法5正常、惡意、串流、非法事件與可及性測試→驗收1–4；保留 URL、焦點、更新順序與 fallback。 |
| [constraint-bounded-editing](https://github.com/christinekao/AI-Tool-Collection/blob/fb443acc66e323695d29c029c78bcccc10a04141/data/concepts/constraint-bounded-editing.json) | 781→677 | 定義的有限差異保留；原定義不可任意改事實、數字、立場與指令→方法1、4及驗收2；大幅重構另核准→方法2、5與驗收4；完整輸出與變更紀錄保留。 |
| [system-1-decision-layer](https://github.com/christinekao/AI-Tool-Collection/blob/fb443acc66e323695d29c029c78bcccc10a04141/data/concepts/system-1-decision-layer.json) | 1062→1023 | 原定義的錯誤代價、校準、端到端成本及授權→方法1、3、5及驗收；已審核圖文覆蓋的第四項方法逐字不變，維持唯一出現，圖與 hash 不更動；保留 forward pass 多輸出與相依檢查。 |
| [capability-cost-routing](https://github.com/christinekao/AI-Tool-Collection/blob/fb443acc66e323695d29c029c78bcccc10a04141/data/concepts/capability-cost-routing.json) | 1087→996 | 原定義低單價、額度、fallback 不證最佳→反模式1；原方法2同案例分層比較及完整指標→驗收1；原方法6成本是否被返工抵銷→驗收4；保留資格過濾、版本與 fallback。 |
| [confidence-gated-automation](https://github.com/christinekao/AI-Tool-Collection/blob/fb443acc66e323695d29c029c78bcccc10a04141/data/concepts/confidence-gated-automation.json) | 861→802 | 原定義的信心非保證及非授權→反模式1、2與方法4；原方法3自動覆蓋、錯誤及人工量→驗收2；保留實際區間正確率、樣本量、保留集、部署監控；原100筆／80筆／8筆示例不改。 |

正文字符（同前批九欄位 JS 字串長度）：5658→5196，非品質指標。原 ID、來源、案例、情境、signals、coreProblem、Tags、分類、Typed References、欄位集合及未實測狀態保留。

圖文審查：generative-ui-trust-boundary 說明描述與操作授權，但未涵蓋全部串流、可及性及資料狀態，保留正文。system1-escalation-gate 的唯一已核准精確覆蓋方法維持逐字一致且唯一出現，圖解資料與 renderer/hash 不修改；CI 需再驗 fallback 及實際入口。其他四筆保留文字，不為圖數重畫。19 張圖不變。

寫入前核對保護欄位與結構、驗收問句及 System-1 guard；第三方整合、執行、授權、品質未實測，CI、部署及獨立閱讀審查另驗。

累計 37/68 已提交，餘31筆。下批（已核對實際 ID）：lease-based-agent-task-coordination、long-running-agent-operations、workflow-agent-system-agent-os-three-layer-architecture、agentic-ci-workflow-compilation、reusable-agent-skills、task-aware-skill-routing。保留三層原始架構、正式引用與圖解；不得擅改精確覆蓋規則。733 雙向證據、443 候選不變；Combination 0/17、Workflow 0/36。
