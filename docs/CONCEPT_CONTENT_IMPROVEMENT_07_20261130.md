# Concept Improvement 07｜風險審查、媒體、資料與長任務（2026-11-30）

基準 main `8fd6d3858daece6cec72133937d53628646e08f2`。#155 主線 P1、V2、Intake、Catalog Sync 及更新後 Pages 46338882791 均成功；#156 PR P1 46339255274、V2 46339255438、Intake 46339255354 全數成功並合併，主線部署另驗。沿用八批證據，不重做 Resource 審查。

| Concept | S/P/W | 改善 |
|---|---:|---|
| risk-adaptive-agent-code-review | 1/0/1 | 風險分級、敏感路徑、Commit 核准、有限審查、發布及事故回歸 |
| agentic-media-pipeline | 8/10/0 | 可編輯產物、非同步付費任務、時間軸、獨立驗收 |
| data-ingestion-normalization | 5/6/0 | 原始定位、解析、欄位契約、去重、版本及隔離 |
| evidence-before-execution | 2/6/0 | 核心效果與授權分離，研究、模擬、試行及正式操作的門檻 |
| long-running-agent-operations | 7/6/0 | 任務依賴、checkpoint、所有權、預算、恢復及副作用核對 |
| retrieval-grounded-knowledge-layer | 5/6/0 | ACL、版本、檢索、引用支持性與不可信文件 |

合計 57 條既有出向配對（S28/P28/W1），沿用原判定，不重新評級。風險審查的資安模型關聯 W 保留待裁決。原有風險審查及 evidence-before-execution 的 exampleRefs 不變，Hindsight／RAGFlow 的來源查核缺口仍開放。全部原有欄位、ID、分類、Tags、source、typed refs、應用情境與 tradeoffs 保留；原始例子以下保存，風險含「未實測」，verification not-tested，每筆四個驗收問題。不得將概念驗收要求視為第三方已實測。

## 原始案例與來源追溯

### risk-adaptive-agent-code-review

[完整原始欄位及方法](https://github.com/christinekao/AI-Tool-Collection/blob/8fd6d3858daece6cec72133937d53628646e08f2/data/concepts/risk-adaptive-agent-code-review.json)

原有 exampleRefs：[{"type":"resource","id":"anthropic-solving-code-review-at-anthropic"}]。全部保留；風險審查為 S 文件方法，反詐交易為 P 績效及宣稱檢查，皆非實際執行證明。

### agentic-media-pipeline

[完整原始欄位及方法](https://github.com/christinekao/AI-Tool-Collection/blob/8fd6d3858daece6cec72133937d53628646e08f2/data/concepts/agentic-media-pipeline.json)

原始例子（歷史線索，非完整實作證明）：

- DaVinci Resolve
- OpenMontage
- OneTake
- ChatCut
- Guizang Product Video Skill

### data-ingestion-normalization

[完整原始欄位及方法](https://github.com/christinekao/AI-Tool-Collection/blob/8fd6d3858daece6cec72133937d53628646e08f2/data/concepts/data-ingestion-normalization.json)

原始例子（歷史線索，非完整實作證明）：

- opendatalab/MinerU
- unclecode/crawl4ai
- WrenAI
- Agent Reach
- Onyx
- Hermes BackSearch

### evidence-before-execution

[完整原始欄位及方法](https://github.com/christinekao/AI-Tool-Collection/blob/8fd6d3858daece6cec72133937d53628646e08f2/data/concepts/evidence-before-execution.json)

原有 exampleRefs：[{"type":"resource","id":"anti-gambling-trader-tw"}]。全部保留；風險審查為 S 文件方法，反詐交易為 P 績效及宣稱檢查，皆非實際執行證明。

### long-running-agent-operations

[完整原始欄位及方法](https://github.com/christinekao/AI-Tool-Collection/blob/8fd6d3858daece6cec72133937d53628646e08f2/data/concepts/long-running-agent-operations.json)

原始例子（歷史線索，非完整實作證明）：

- Orca
- Shared Handoff Bridge pattern
- Hermes Agent
- Paperclip
- LoopAgentTeams

### retrieval-grounded-knowledge-layer

[完整原始欄位及方法](https://github.com/christinekao/AI-Tool-Collection/blob/8fd6d3858daece6cec72133937d53628646e08f2/data/concepts/retrieval-grounded-knowledge-layer.json)

原始例子（歷史線索，非完整實作證明）：

- opendatalab/MinerU
- unclecode/crawl4ai
- Onyx
- Hindsight
- Research to Diagram

## 後續

前六批 36/68 已合併，本分支新增六個 Concept，累計 42/68 已實作。先確認 P1、V2、Unified Intake，再合併、驗證 Catalog Sync 及 Pages。正式引用增刪另行受控裁決；733 條雙向關聯與 443 個修正候選維持。
