# Knowledge Quality Review 04｜Knowledge & Context 正文重構（2026-11-30）

基準 main `bcfc50e7911f52d58a6d46eb426e701f08555775`。#164 主線 P1 46355705846、Live Smoke 46355705905、Pages 46355705431 均成功；#165 intake/unit/validate 皆成功，已合併。#165 主線部署另驗。

本輪以六筆完整 Canonical、上一輪 Memory 七筆責任及既有圖解為基礎，實際整合正文，不添加平行解釋。區分 ingestion 的資料轉換、semantic layer 的商業定義、codebase graph 的程式關係、point-in-time 的歷史可得性、retrieval 的證據支持與 context governance 的工作記憶預算。與 Progressive Context Recall 的逐層讀取互補，非同義。必要的來源、版本及授權要求保留於各自契約，不將其全部抽離而破壞單頁理解。無新正式 Graph Edge、來源或第三方實測。

| Concept（原版固定連結） | 正文字符改前→改後 | 知識點對照（改後欄位） |
|---|---:|---|
| [context-governance](https://github.com/christinekao/AI-Tool-Collection/blob/bcfc50e7911f52d58a6d46eb426e701f08555775/data/concepts/context-governance.json) | 1286→1190 | 定義聚焦工作記憶治理；原定義的非等價能力→反模式4；原方法6的用量、遺漏、引用及恢復→驗收1、2、4；成本／品質不可由 Token 直接推論→反模式4。保留工具 Schema、CLI exit status、Spec/Tickets 及 Handoff 狀態。 |
| [retrieval-grounded-knowledge-layer](https://github.com/christinekao/AI-Tool-Collection/blob/bcfc50e7911f52d58a6d46eb426e701f08555775/data/concepts/retrieval-grounded-knowledge-layer.json) | 1067→929 | 原定義的相似度、引用、注入與權限限制→方法3–4、反模式；原方法3的撤銷隔離驗收→驗收2；原方法5、6的分階段評估及全部負例→驗收1–4；圖表來源保留於方法4。 |
| [data-ingestion-normalization](https://github.com/christinekao/AI-Tool-Collection/blob/bcfc50e7911f52d58a6d46eb426e701f08555775/data/concepts/data-ingestion-normalization.json) | 1226→1118 | 原定義的共通格式不等於精確／語意／授權→反模式4；擷取、解析、正規化與下游獨立→定義及取捨2；原方法6比對原始資料、數量、欄位、表格及追溯→驗收2、4；下游另驗→取捨2；原方法5異常種類及隔離保留。 |
| [semantic-layer-for-ai](https://github.com/christinekao/AI-Tool-Collection/blob/bcfc50e7911f52d58a6d46eb426e701f08555775/data/concepts/semantic-layer-for-ai.json) | 1153→1056 | 原定義的正規化／變數／Schema 不等於語意層→既有反模式1、2；資料服務權限→方法4及既有反模式4；原方法5基準、角色、Join、時間切片及 SQL／語意／BI 比對→驗收2、4；原方法6的受影響報表檢查→驗收4。 |
| [codebase-knowledge-graph](https://github.com/christinekao/AI-Tool-Collection/blob/bcfc50e7911f52d58a6d46eb426e701f08555775/data/concepts/codebase-knowledge-graph.json) | 1189→1069 | 定義縮至版本化圖與調查用途；原定義及方法4的靜態可達性≠實際行為／順序→既有反模式3（補明執行順序）；原方法3的相似度禁則→既有反模式1；原方法6全部測試案例及 Diff／瀏覽器→驗收2–4。 |
| [point-in-time-retrieval](https://github.com/christinekao/AI-Tool-Collection/blob/bcfc50e7911f52d58a6d46eb426e701f08555775/data/concepts/point-in-time-retrieval.json) | 897→770 | 時間種類集中於方法1；現今索引與歷史事件不等同當時可知→反模式1–3；原方法5全部時間穿越負例及不得流入模型／策略→驗收3；重現所需證據保留方法4。 |

正文字符統計（同第三批九個文字欄位，JS 字串長度，非品質指標）：6818→6132。全六筆原始來源、Examples、applicationScenarios、signals、coreProblem、ID、Tags、分類、Typed References 及所有欄位集合保留；僅修改對應正文及 dedupeReview。

## 圖文審查
- enterprise-knowledge-system 已說明 ingestion／retrieval／context／verification 的互補。因是候選架構，尚未包含 ACL、撤銷、引用支持性、解析與壓縮細節，保留正文，不再重畫。
- semantic-layer-query 已展示共同指標、粒度、Join、時間、版本及權限。空值、基數、聚合、業務核准與驗收仍未完整覆蓋，不新增隱藏規則。
- reliable-historical-analysis 為回測候選，無完整時間種類與快照契約，保留正文。
- Codebase Knowledge Graph 的靜態／動態證據差異可作未來具體案例圖，但尚無需要新增的固定教學案例，本輪保留文字。
- 既有 19 圖與 System-1 去重機制不變。

驗收：六筆未修改欄位逐欄核對及驗收格式檢查；獨立語意審查、CI、部署另驗。來源仍為 provided-material，第三方 runtime、整合、授權及效果未實測。

累計正文重構 13/68 已提交（7 已合併、6 待 CI）；剩 55 筆。下一批：Agent Runtime Harness、Agent Native Tool Abstraction、Vendor-Agnostic Orchestration、Agent Organization Control Plane、Capability Aggregation Gateway、AI Coding Stack（Agent/ADE/Gateway/Spec/ADR），區分執行、能力介面、協作治理及模型存取。不得自動增刪正式引用；733 雙向證據與 443 候選不變，Combination/Workflow 未開始。
