# Concept Improvement 08｜記憶、技能路由、能力閘道與可編輯工程（2026-11-30）

基準 main `477403fb3c715fe53689014642043a00495320e3`。#156 主線 P1、V2、Intake、Catalog Sync 及更新後 Pages 46341999424 均成功；#157 PR P1 46342359556、V2 46342359586、Intake 46342359562 均成功並合併，主線部署另驗。沿用八批既有證據，不重做 Resource 審查。

| Concept | S/P/W | 改善 |
|---|---:|---|
| memory-observability | 2/5/0 | 來源、版本、變更與載入事件；區分召回與實際影響 |
| task-aware-skill-routing | 0/5/0 | 正負觸發、歧義、權限、依賴、fallback 與回歸 |
| cross-agent-memory-portability | 0/4/0 | 交換契約、目標 Host、版本衝突、資料隔離與往返 |
| capability-aggregation-gateway | 3/3/0 | 能力目錄、Adapter、發現與執行權限；模型 API 非完整工具 Gateway |
| codebase-knowledge-graph | 4/3/0 | 符號及邊的來源證據、索引新鮮度及實際測試 |
| editable-agentic-timeline | 1/3/0 | Clip、Track、時間碼、快照、局部編輯及跨 NLE 驗收 |

共 35 條既有出向配對（S10/P25/W0）。Skill routing 與 memory portability 仍無 S；模型聚合的 S 僅限局部機制。原始例子及方法保留於以下紀錄與固定版本，不新增正式引用、不升格第三方能力。原有 ID、分類、Tags、source、typed refs、欄位、情境與 tradeoffs 保留，每筆四個驗收問題、風險含「未實測」、verification not-tested。

## 原始案例及來源追溯

### memory-observability

[完整原始欄位及方法](https://github.com/christinekao/AI-Tool-Collection/blob/477403fb3c715fe53689014642043a00495320e3/data/concepts/memory-observability.json)

原始例子（歷史線索，非完整實作證明）：

- Hermes Memory Wiki
- claude-obsidian
- ai-memory
- bruiandy/claude-obsidian
- LLM
- Hindsight

### task-aware-skill-routing

[完整原始欄位及方法](https://github.com/christinekao/AI-Tool-Collection/blob/477403fb3c715fe53689014642043a00495320e3/data/concepts/task-aware-skill-routing.json)

原始例子（歷史線索，非完整實作證明）：

- Reverse Skill

### cross-agent-memory-portability

[完整原始欄位及方法](https://github.com/christinekao/AI-Tool-Collection/blob/477403fb3c715fe53689014642043a00495320e3/data/concepts/cross-agent-memory-portability.json)

原始例子（歷史線索，非完整實作證明）：

- ai-memory
- Orca session handoff pattern
- Shared Handoff Bridge pattern
- Hindsight

### capability-aggregation-gateway

[完整原始欄位及方法](https://github.com/christinekao/AI-Tool-Collection/blob/477403fb3c715fe53689014642043a00495320e3/data/concepts/capability-aggregation-gateway.json)

原始例子（歷史線索，非完整實作證明）：

- OpenChatX

### codebase-knowledge-graph

[完整原始欄位及方法](https://github.com/christinekao/AI-Tool-Collection/blob/477403fb3c715fe53689014642043a00495320e3/data/concepts/codebase-knowledge-graph.json)

原始例子（歷史線索，非完整實作證明）：

- Codebase Memory MCP
- Graphify
- Spectra
- codebase-index
- rankupgames/Spectra
- Graphify-Labs/graphify
- Code Graph
- Graft

### editable-agentic-timeline

[完整原始欄位及方法](https://github.com/christinekao/AI-Tool-Collection/blob/477403fb3c715fe53689014642043a00495320e3/data/concepts/editable-agentic-timeline.json)

原始例子（歷史線索，非完整實作證明）：

- ChatCut
- DaVinci Resolve

## 後續

前七批 42/68 已合併，本分支新增六個 Concept，累計 48/68 已實作。完整 CI 及主線部署另驗。733 條雙向關聯與 443 個修正候選不變，不自動增刪正式 refs。
