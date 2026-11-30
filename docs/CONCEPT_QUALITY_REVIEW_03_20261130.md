# Knowledge Quality Review 03｜Memory 群組正文重構（2026-11-30）

基準 main f8081dc755227e789402bf49473c1850b7d786a6。#163 已合併，P1 46349116361、Live Smoke 46349116419、Pages 46349116310 通過；#164 PR unit/live-site 通過並合併，主線部署及 smoke 另驗。

七筆以原有 Canonical 與既有證據為基礎，實際改寫正文，無新增第三方來源或實測。保留全部七個 ID、欄位集合、來源、Examples、分類、Tags、正式 Typed References、其他未修改欄位。只有 File-first 的示意情境縮句，其他六筆 applicationScenarios 不變。共用持久化欄位仍在各技術契約必要處簡述，避免破壞單頁理解；不增加正式關聯，不宣稱全庫跨頁去重完成。

| Concept（原版固定連結） | 正文字符數改前→改後 | 獨立主張對照（改後欄位） |
|---|---:|---|
| [persistent-agent-memory](https://github.com/christinekao/AI-Tool-Collection/blob/f8081dc755227e789402bf49473c1850b7d786a6/data/concepts/persistent-agent-memory.json) | 1103→969 | 原定義的聊天／檢索／月冊反例→反模式1；原方法1、3的記錄欄位→方法1、3；原方法6驗收→驗收1–4；原方法2、4、5保留各自生命週期。 |
| [file-first-memory-source-of-truth](https://github.com/christinekao/AI-Tool-Collection/blob/f8081dc755227e789402bf49473c1850b7d786a6/data/concepts/file-first-memory-source-of-truth.json) | 1028→954 | 定義縮至權威與衍生；即時狀態例外→方法1；Markdown/Git 不等於權威契約→驗收1；原方法5的重建檢查項→驗收3，保留備份與生成摘要限制。 |
| [cross-agent-shared-memory](https://github.com/christinekao/AI-Tool-Collection/blob/f8081dc755227e789402bf49473c1850b7d786a6/data/concepts/cross-agent-shared-memory.json) | 836→763 | 定義保留共享一致性；基礎記憶欄位改為承接持久記憶；特有作者、類型、審查、身份、交易、快取均保留；非全量公開與非跨 Host 移植→反模式2–3；原方法5測試→驗收2–4。 |
| [cross-agent-memory-portability](https://github.com/christinekao/AI-Tool-Collection/blob/f8081dc755227e789402bf49473c1850b7d786a6/data/concepts/cross-agent-memory-portability.json) | 1375→1272 | 定義聚焦交換；原定義的共用入口與恢復限制→反模式2、4；原方法6往返、修改、衝突、撤回及不支援能力→驗收2–3。 |
| [memory-observability](https://github.com/christinekao/AI-Tool-Collection/blob/f8081dc755227e789402bf49473c1850b7d786a6/data/concepts/memory-observability.json) | 1188→1041 | 定義刪去總數／歷史與因果重述（原反模式1、3仍保留）；基礎記錄欄位承接持久記憶；事件及使用追蹤不刪；原方法6→驗收1–4。 |
| [progressive-context-recall](https://github.com/christinekao/AI-Tool-Collection/blob/f8081dc755227e789402bf49473c1850b7d786a6/data/concepts/progressive-context-recall.json) | 751→629 | 定義只保留分層；與其他能力差異→反模式3；原方法6負例與排序另驗→驗收3–4；所有層級的條件、證據及預算保留。 |
| [outcome-weighted-agent-memory](https://github.com/christinekao/AI-Tool-Collection/blob/f8081dc755227e789402bf49473c1850b7d786a6/data/concepts/outcome-weighted-agent-memory.json) | 775→692 | 定義移除重述，權重不等同可信與授權→取捨2；三種記憶生命週期→方法3；原方法5對照驗收→驗收4；人工裁決保留方法5。 |

正文統計（definition/coreProblem/solutionMethods/tradeoffs/signals/antiPatterns/examples/applicationScenarios/validationQuestions，JS 字串長度，不含 JSON 格式及 metadata）：7056 → 6320。字符差異只描述本輪縮減，不是知識完整性或教學品質指標。

## 圖文判斷
- File-first 圖解著重權威與衍生；不涵蓋備份、重建、並行、索引同步，保留文字。
- Cross-Agent Memory Portability 圖解是候選組合，未涵蓋 Adapter、匯出授權及完整往返驗收，不以圖取代原方法。
- Progressive Context Recall 圖解涵蓋分層及回查，但原方法仍有具體條件、版本、預算及驗收細節；本輪暫不新增覆蓋規則。
- 其餘四筆不為完成率製圖。System-1 已有覆蓋規則不改。

驗收：修改時逐欄比對未授權欄位不變、來源與證據保留、既有驗收問句格式與方法數量；語意對照如上，CI、正式站與獨立閱讀審查另驗。第三方 Runtime、授權、安全與效果未實測。

本輪正文重構 7/68；待其餘 61 筆逐組審查，不能開始 Combination/Workflow 重建。下一組先 Context Governance、Retrieval-Grounded Knowledge Layer、Data Ingestion & Normalization、Semantic Layer for AI、Codebase Knowledge Graph、Point-in-Time Retrieval，分清讀取深度、範圍預算、檢索證據、資料處理、語意及時間契約。
