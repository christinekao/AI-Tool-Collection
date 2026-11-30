# Knowledge Quality Review 05｜Agent Architecture 正文重構（2026-11-30）

基準 `83e9f1cf303913029c023f20fb07d01d198c8d99`。#165 主線 V2 46365730711、Intake 46365730599、P1 46365730608、Catalog Sync 46365730702 及更新後 Pages 46365750816 成功。#166 intake/unit/validate 全數成功並合併，正式站另驗。

六個既有 Concept 的責任分離：Harness 是實際執行生命週期；Tool Abstraction 是單一能力的語意契約；Gateway 是多來源能力登錄與發現、轉接；Orchestration 是任務及執行者替換；Control Plane 是跨任務／Agent 的治理與所有權；Coding Stack 是需求、決策、執行、協作及模型存取的責任分類。各自必要的安全與驗收前提仍保留，不以刪除共同術語追求字數。未新增 Graph Edge 或第三方實測。

| Concept（原版固定連結） | 正文字符改前→改後 | 知識點對照（改後欄位） |
|---|---:|---|
| [agent-runtime-harness](https://github.com/christinekao/AI-Tool-Collection/blob/83e9f1cf303913029c023f20fb07d01d198c8d99/data/concepts/agent-runtime-harness.json) | 1251→1171 | 原定義的回合、權限、預算及恢復→方法1–6；模型、Prompt、目錄與 Hook 非等價→反模式1、3；原方法6的權限、工具錯誤、輸出驗證及事件回放→驗收1–4；執行層仍負責實際授權。 |
| [agent-native-tool-abstraction](https://github.com/christinekao/AI-Tool-Collection/blob/83e9f1cf303913029c023f20fb07d01d198c8d99/data/concepts/agent-native-tool-abstraction.json) | 932→802 | 定義聚焦語意契約與 Adapter；原定義 MCP、CLI、相同名稱非等價→反模式1；權限、副作用及錯誤→方法3–5；原方法6共同正負例、實際回應、版本與替換→驗收1–4。 |
| [vendor-agnostic-orchestration](https://github.com/christinekao/AI-Tool-Collection/blob/83e9f1cf303913029c023f20fb07d01d198c8d99/data/concepts/vendor-agnostic-orchestration.json) | 1329→1204 | 原定義的可替換≠等效→方法4及驗收1；編排、模型路由、工具介面、權限差異→反模式2；原方法6固定案例與功能、品質、成本、權限、恢復→驗收1、2、4；不以角色數判成敗→反模式4。 |
| [agent-organization-control-plane](https://github.com/christinekao/AI-Tool-Collection/blob/83e9f1cf303913029c023f20fb07d01d198c8d99/data/concepts/agent-organization-control-plane.json) | 1158→1047 | 原定義的看板、角色、Relay 非等價→反模式1；原方法6衝突、失聯、超支、撤銷、暫停、重新指派→驗收2–4；原子領取、租約、心跳、在途費用及獨立控制平面權限保留。 |
| [capability-aggregation-gateway](https://github.com/christinekao/AI-Tool-Collection/blob/83e9f1cf303913029c023f20fb07d01d198c8d99/data/concepts/capability-aggregation-gateway.json) | 1276→1123 | 定義聚焦登錄與發現；原定義中的模型 API 非全能力聚合→反模式1；共同介面契約→方法3，執行授權→方法4；原方法6多來源、Schema、錯誤、切換、漂移及實際 Provider→驗收1–4。 |
| [ai-coding-stack-agent-ade-model-gateway-spec-architecture-knowledge](https://github.com/christinekao/AI-Tool-Collection/blob/83e9f1cf303913029c023f20fb07d01d198c8d99/data/concepts/ai-coding-stack-agent-ade-model-gateway-spec-architecture-knowledge.json) | 1672→1491 | 五種責任的完整說明及工具個別邊界仍在 layers；definition 不再逐層重述；方法1–6保留選型、Spec/ADR 契約、交接、Gateway 能力、相容條件及證據。原始使用者表、備註、來源、suggestedIntegration、layers 全部逐字保留。 |

正文字符統計（同前兩批九欄位，不計 layers、原始表及 metadata）：7618→6838，僅作改寫描述，不是品質證據。六筆原 ID、原始來源、Examples、applicationScenarios、signals、coreProblem、Tags、分類、Typed References 與欄位集合保留。Coding Stack 的 layers、suggestedIntegration、originalUserTable、originalNote、researchStatus 均保留，不修改原始使用者素材或官方文件來源。

## 圖解分工
- agent-core-responsibilities 已比較 Memory、Context、Harness、Security；不涵蓋實際執行迴圈、事件、工具政策及恢復條件。
- coding-stack-responsibilities 已呈現五種責任及大小任務選擇；Spec I/O、DoD、ADR 狀態、相容性及測試仍需要文字。
- 其他四筆不為完成率製圖；不新增覆蓋規則或隱藏正文。19 張既有圖及 System-1 既有規則不變。

驗收：寫入前逐欄核對未修改欄位、例證、驗收問句與方法契約；CI、正式站及獨立閱讀審查另驗。來源狀態與未實測狀態不提升。

累計 19/68 已提交（本批六筆）；尚餘 49 筆。下一批：Quality Gates & Verification、Heterogeneous Model Review、Risk-Adaptive Agent Code Review、Eval-Gated Subagent Consolidation、Evidence Before Execution、Evidence-Backed Agent Investigation，區分品質驗收、審查獨立性、風險分級、整併前評估、執行前證據及調查流程。733 雙向證據及 443 候選不變；Combination 0/17、Workflow 0/36。
