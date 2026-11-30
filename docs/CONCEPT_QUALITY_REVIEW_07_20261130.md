# Knowledge Quality Review 07｜Security & Governance 正文重構（2026-11-30）

基準 `946072c5187a3845fbc004edec5f42c0aa20ec44`。#166 更新後 Pages 46366711520、主線 P1 46366675620 成功；#167 三項 CI 通過且合併 03e8a7d4eb508513c6ef60a9604cd87a5d759703。#168 已用 Git blob identity 核對八個變更路徑無衝突，以非強制合併 commit 946072c5187a3845fbc004edec5f42c0aa20ec44 對齊 main；原三項 CI 通過，新 head CI 待驗。第七批暫疊於此，不得先合併。

六筆獨立責任：憑證隔離保護服務秘密；決定性邊界分離推理與受控動作；Security Gate 強制准入；Local-first 控制資料外送前處理位置及最小化；Reversible Privacy 是受控假名化與還原（非一般撤回機制）；Outbound Bridge 分離外連通道、身份與工具授權。保留必要重疊的執行安全前提，不以刪除安全條件追求字數。無新增正式關聯或第三方實測。

| Concept（固定原版） | 正文字符改前→改後 | 知識點對照（改後欄位） |
|---|---:|---|
| [agent-credential-isolation](https://github.com/christinekao/AI-Tool-Collection/blob/946072c5187a3845fbc004edec5f42c0aa20ec44/data/concepts/agent-credential-isolation.json) | 1136→975 | 原定義的代理核准／代執行→方法2；秘密不進模型與工具回覆→方法4；獨立撤銷→方法3；原方法5正常、越權及撤銷驗證→驗收1、3；資料去識別、供應商政策非等價→反模式3。 |
| [deterministic-execution-boundary](https://github.com/christinekao/AI-Tool-Collection/blob/946072c5187a3845fbc004edec5f42c0aa20ec44/data/concepts/deterministic-execution-boundary.json) | 1149→1058 | 原定義的外部結果不保證一致→取捨2；原方法5最終業務驗證→驗收4；原方法6合成正常、非法、越權、重放、重複、逾時及狀態不符→驗收1–4；保留狀態機、版本、操作上限、冪等及補償。 |
| [security-as-workflow-gate](https://github.com/christinekao/AI-Tool-Collection/blob/946072c5187a3845fbc004edec5f42c0aa20ec44/data/concepts/security-as-workflow-gate.json) | 1238→1112 | 原定義的提醒／報告非強制 Gate→反模式3、4；修復與例外→方法4、5；原方法6合成負例、未知結果、重大 finding 及安全／功能分驗→驗收2–4；掃描選型與覆蓋保留。 |
| [local-first-sensitive-data-processing](https://github.com/christinekao/AI-Tool-Collection/blob/946072c5187a3845fbc004edec5f42c0aa20ec44/data/concepts/local-first-sensitive-data-processing.json) | 1092→972 | 原定義的本機部署非隱私保證→反模式3；原方法6的合成測試、最小化可用性與必要還原→驗收2、4及方法3；保留遙測、快取、索引及 fallback。 |
| [reversible-privacy-boundary](https://github.com/christinekao/AI-Tool-Collection/blob/946072c5187a3845fbc004edec5f42c0aa20ec44/data/concepts/reversible-privacy-boundary.json) | 1000→883 | 修正責任定位：可逆假名化與可信端還原，不是一般撤回或刪除機制。原定義的非匿名／零洩漏→反模式1；原方法6一致性、碰撞、漏遮罩、間接識別、外送、撤銷、還原及效用風險→驗收2–4；保留穩定代號範圍、加密、拒絕未知代號。 |
| [outbound-private-tool-bridge](https://github.com/christinekao/AI-Tool-Collection/blob/946072c5187a3845fbc004edec5f42c0aa20ec44/data/concepts/outbound-private-tool-bridge.json) | 1004→892 | 原定義的連線、加密、身份及工具權限不同→反模式1與驗收4；原方法6合成環境及雙端授權、撤銷、中斷→驗收1–4；保留 Relay／本機分別驗證及副作用回讀。 |

正文字符統計（同前批九欄位 JS 字串長度，不含 metadata）：6619→5892。不是品質指標。六筆 ID、來源、Examples、applicationScenarios、signals、coreProblem、Tags、分類、Typed References 與欄位集合保留；原 not-tested 不提升。

圖文審查：19 張圖解中六筆無 owner 專屬圖；既有跨概念圖 agent-core-responsibilities、agentic-ci-boundaries 保留。安全控制需完整契約與負例，本輪不增加重複圖、不新增覆蓋隱藏規則。待全量語意審查後評估有獨立教學價值的信任邊界圖。

驗收：寫入前逐欄核對未修改欄位、來源、例證、驗收問句及方法契約；CI、正式站、獨立閱讀審查另驗。第三方安全、執行、授權與成效未實測。

累計 31/68 已提交，尚餘 37。下一批：先核對全庫 ID，續 Agent Architecture & Execution 尚未處理的架構／工具治理概念（如 cross-agent-harness-portability、constrained-generative-ui、constraint-bounded-editing、system1-decision-layer）；若修改受精確覆蓋規則保護的文字，必須重新核對圖文與 fallback 測試，不擅自更動核准 hash。733 雙向證據、443 候選維持；Combination 0/17、Workflow 0/36。
