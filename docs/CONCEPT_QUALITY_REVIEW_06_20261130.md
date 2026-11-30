# Knowledge Quality Review 06｜Evaluation & Verification 正文重構（2026-11-30）

基準 `a8fc694ebca4000d713ec60bc8e350f084dc79cd`。#166 已合併，主線 V2 46366675554、Intake 46366675682、Catalog Sync 46366675485 及更新後 Pages 46366711520 成功。#167 intake/validate 通過，unit 未確認；本批以 #167 head 為堆疊基準，不得先於 #167 合併。

本輪分離六項責任：調查的主張／證據對照、執行前效果證據與解鎖、交付後獨立驗收、異質審查策略、風險分級審查與收斂、Subagent 架構變更的逐項比較。不以模型認可、測試通過或執行授權互相替代。必要共用前提仍保留；沒有新增正式關聯或第三方實測。

| Concept（原版固定連結） | 正文字符改前→改後 | 知識點對照（改後欄位） |
|---|---:|---|
| [quality-gates-verification](https://github.com/christinekao/AI-Tool-Collection/blob/a8fc694ebca4000d713ec60bc8e350f084dc79cd/data/concepts/quality-gates-verification.json) | 1363→1194 | 定義只保留驗收核心；原各種單一狀態不可互代→反模式2；方法1–7保留 DoD、產物分類、獨立 verifier、分層 Gate、寫入回讀、證據與跨產物例子；負例及回修留在反模式3與驗收4。 |
| [heterogeneous-model-review](https://github.com/christinekao/AI-Tool-Collection/blob/a8fc694ebca4000d713ec60bc8e350f084dc79cd/data/concepts/heterogeneous-model-review.json) | 1041→924 | 原定義的角色／Session 非異質→反模式1；模型差異非正確性→反模式2及原取捨2；原方法5的三策略固定案例及指標→驗收4；授權與可用性保留方法5。 |
| [risk-adaptive-agent-code-review](https://github.com/christinekao/AI-Tool-Collection/blob/a8fc694ebca4000d713ec60bc8e350f084dc79cd/data/concepts/risk-adaptive-agent-code-review.json) | 1228→1141 | 原定義分級不是模型評分→反模式1；低風險必要驗收與高風險人審→方法3；原方法6的監測指標→原 signals 與驗收4；Trusted Author、守門指標與回滾成熟度保留原 tradeoffs。 |
| [eval-gated-subagent-consolidation](https://github.com/christinekao/AI-Tool-Collection/blob/a8fc694ebca4000d713ec60bc8e350f084dc79cd/data/concepts/eval-gated-subagent-consolidation.json) | 1364→1297 | 原定義的整併決策指標集中方法4、6；平均改善不得抵銷重大回歸→反模式3；原方法1–6的 Baseline、選擇候選、Skill/Tool 分工、隔離及裁決契約保留；評估環境限制保留原 tradeoffs。 |
| [evidence-before-execution](https://github.com/christinekao/AI-Tool-Collection/blob/a8fc694ebca4000d713ec60bc8e350f084dc79cd/data/concepts/evidence-before-execution.json) | 839→744 | 原定義的有效性、可操作性、授權分離→定義及方法4、驗收3；挑成功案例→反模式2；單次成功不得擴權→反模式4；原方法1–6的分階段前提、回復與證據更新保留。 |
| [evidence-backed-agent-investigation](https://github.com/christinekao/AI-Tool-Collection/blob/a8fc694ebca4000d713ec60bc8e350f084dc79cd/data/concepts/evidence-backed-agent-investigation.json) | 930→833 | 原定義的權威、完整性、矛盾→方法4；時間、取得方式→方法2及驗收1；先決定答案→反模式2；原兩項同義蒐證成本整合為時間／儲存與授權治理兩個取捨；方法5保留狀態分類及跨層限制。 |

正文字符統計（同前批九欄位 JS 字串長度，不含 metadata）：6765→6133。不是品質指標。六筆原 ID、來源、Examples、applicationScenarios、signals、coreProblem、Tags、分類、Typed References 與欄位集合保留；原 not-tested 不提升。

## 圖文審查
- heterogeneous-review 已呈現獨立 Context、模型差異、證據裁決與重驗，但缺原文的資料最小化、實際模型版本、三種策略比較等細節，正文保留。
- subagent-eval-comparison 已呈現相同任務及重大回歸拒絕，但未完整涵蓋 trace 盤點、權限、Handoff 遺漏、寫入門檻等，正文保留。
- 其餘四筆不新增重複圖；19 張原圖與 System-1 覆蓋規則不變。

驗收：寫入前逐欄核對未修改欄位、來源、例證、驗收問句及方法契約；CI、正式站、獨立閱讀審查另驗。第三方執行、授權與成效均未實測。

累計 25/68 已提交，尚餘 43。下一批 Security & Governance：agent-credential-isolation、deterministic-execution-boundary、security-as-workflow-gate、local-first-sensitive-data-processing、reversible-privacy-boundary、outbound-private-tool-bridge，分清憑證、政策執行、決定性邊界、資料位置、撤回與連線。733 雙向證據及 443 候選維持；Combination 0/17、Workflow 0/36。
