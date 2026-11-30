# Knowledge Quality Review 09｜Agent Coordination & Skills（2026-11-30）

基準 `d10173f064f1534e055e8954a78cffc3c1e7a188`。#168 主線 P1 46369230247、V2 46369230165、Intake 46369230274、Catalog Sync 46369230266、更新後 Pages 46369255705 成功。#169 對齊 main 後三項 CI 通過且合併 d68355f77a54792d39eedc1696ef6d11a902bbd3，正式站另驗。#170 原 head 三項 CI 通過，八個變更路徑以 Git blob identity 核對無衝突，非強制合併 commit d10173f064f1534e055e8954a78cffc3c1e7a188 已對齊 main，新 head 尚未全部通過；本批暫疊於此，不得先合併。

本輪六種責任：Lease 是暫時任務所有權及衝突協調；Long-running 是持久狀態與安全恢復；三層架構是業務、推理及治理的責任分解；Agentic CI 是可審查的宣告式編譯與隔離提案；Skill 是工作知識包；Skill Routing 是依任務選擇及載入，與模型路由、實際成果分離。必要安全前提不為字數而刪除。

| Concept（固定原版） | 正文字符改前→改後 | 知識點對照（改後欄位） |
|---|---:|---|
| [lease-based-agent-task-coordination](https://github.com/christinekao/AI-Tool-Collection/blob/d10173f064f1534e055e8954a78cffc3c1e7a188/data/concepts/lease-based-agent-task-coordination.json) | 1435→1307 | 定義只保留租約與 Claim 的不同功能；原定義的資源權限、冪等及成果驗收→方法3；原方法6的競爭、過期、重啟及衝突負例→驗收1–3；原四項 tradeoffs（含 SQLite 與跨機限制）及反模式完整保留。 |
| [long-running-agent-operations](https://github.com/christinekao/AI-Tool-Collection/blob/d10173f064f1534e055e8954a78cffc3c1e7a188/data/concepts/long-running-agent-operations.json) | 1201→1076 | 原定義的預算及所有權→方法1、3、4；活動、心跳及聊天非成果→既有反模式1；原方法6正常、斷線、重啟、超支、逾期、撤銷、依賴失敗及結案→驗收2–4；持久恢復與資源責任保留。 |
| [workflow-agent-system-agent-os-three-layer-architecture](https://github.com/christinekao/AI-Tool-Collection/blob/d10173f064f1534e055e8954a78cffc3c1e7a188/data/concepts/workflow-agent-system-agent-os-three-layer-architecture.json) | 1536→1415 | 原 definition 的三層細項集中既有 layers（角色、問題、客服例、mechanisms、tests）；禁止繞過執行層→方法4；原例及 originalNote、notes、exampleScenario 完全保留；原方法1–6的冪等、提案、權限、測試與可拆分服務保留。 |
| [agentic-ci-workflow-compilation](https://github.com/christinekao/AI-Tool-Collection/blob/d10173f064f1534e055e8954a78cffc3c1e7a188/data/concepts/agentic-ci-workflow-compilation.json) | 1210→1084 | 原定義的觸發、輸入、權限及允許輸出→方法1；原方法6的生成物可重現、非法輸入、逾時、重跑、拒絕→驗收1、3；保留編譯器版本、分離 job、branch policy 與回讀。 |
| [reusable-agent-skills](https://github.com/christinekao/AI-Tool-Collection/blob/d10173f064f1534e055e8954a78cffc3c1e7a188/data/concepts/reusable-agent-skills.json) | 1296→1173 | 保留 Skill／Tool／Plugin／Resource 角色；原定義的觸發、步驟、資產、I/O、工具及驗收→方法1、2及驗收1；原方法5正負例、錯載漏載及回歸→驗收2、4，最小選取與來源安全→方法5；既有例證全部保留。 |
| [task-aware-skill-routing](https://github.com/christinekao/AI-Tool-Collection/blob/d10173f064f1534e055e8954a78cffc3c1e7a188/data/concepts/task-aware-skill-routing.json) | 1295→1155 | 原定義非關鍵字、非安裝／安全／執行及非模型路由→反模式1、3；原方法6 regression suite、正確選擇率、錯載漏載及下游結果→驗收1–4；原方法5證據邊界→驗收3，保留主要／輔助技能與核准 fallback。 |

正文字符（同前批九欄位 JS 字串長度，不含 layers 等特殊欄位與 metadata）：7973→7210，非品質指標。保留原 ID、來源、案例、情境、signals、coreProblem、Tags、分類、Typed References、欄位集合及未實測狀態；三層架構 originalNote、notes、exampleScenario、layers 逐字保留。

圖文審查：skill-contract 已說明 Skill/Tool/Plugin/Resource 與工作契約，未涵蓋版本、依賴、來源安全及 Host 相容性；agentic-ci-boundaries 已說明編譯及提案／寫入隔離，但未涵蓋完整預算、網路、例外及負例；cross-agent-project-continuity 是跨 Session 接續候選圖，非實測恢復。三層架構已有結構化 layers，暫不另畫相同內容；Lease 與 routing 的操作條件以文字保留。19 圖及精確覆蓋規則不變，不隱藏新文字。

寫入前核對保護欄位、結構及驗收問句；CI、部署、獨立閱讀品質與第三方安全／整合測試分開，未宣稱已實測。

累計 43/68 已提交，尚餘25。下一批 Learning & Reference：cognitive-skill-transfer-loop、reflective-agent-learning、prompt-to-output-comparative-learning、reference-application-pattern-mining、reference-backed-pattern-mining、reference-as-prompt-evidence。733 雙向證據、443 候選維持；Combination 0/17、Workflow 0/36。
