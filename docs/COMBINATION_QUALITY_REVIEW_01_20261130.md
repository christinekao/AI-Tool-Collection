# Combination Quality Review 01｜Agent Architecture & Collaboration（2026-11-30）

基準 `5b0f2a270b814c9ac81cc5eac23b2656f82360fc`。#176 main P1 46380900912、Live 46380901349、Pages 46380900133 成功。#177 PR unit 46381334697（228項矩陣）、live-site 46381334671（PR baseline）成功，合併至 5b0f2a270b814c9ac81cc5eac23b2656f82360fc，Pages 46384960713 成功；完整主線 P1 46384962122、Live 46384962195 初查執行中。獨立閱讀尚未驗。

## 範圍與資料契約
讀六筆 Combination、各同名 Workflow、13個不同 Resource 的固定版本 source、readerGuide.start、局部證據 ID 及未實測標記。保留既有 ID、members、unresolvedMembers、conceptRefs、workflowRefs、Tags、分類、useCases、notes、status；五筆 goal 原樣，cross-agent-continuity-stack 修正無痛切換的未證保證但保留目標。原六筆 problem/rationale 皆空；補獨立問題與組合契約。alternatives 採 Schema V2 既有建議欄位（字串陣列），不改 schema 或成員；不新增正式關聯。概念候選及成員證據列下，不將候選變正式 Typed References。來源為本庫既有局部證據，不宣稱本輪重新核對上游原始碼或運行。Catalog 補 problem、alternatives、notes 顯示，Knowledge Explorer 原已顯示 problem/alternatives。新增六筆三入口讀取驗收。未改 Workflow。

| 固定原版 | 成員局部證據定位（Resource ID：局部 ID） | 相關 Concept 候選（非正式引用） | 建議驗收（未執行） |
|---|---|---|---|
| [agent-stack](https://github.com/christinekao/AI-Tool-Collection/blob/5b0f2a270b814c9ac81cc5eac23b2656f82360fc/data/combinations/agent-stack.json) | orca: worktree-ipc、worker-stop-transaction、exited-terminal-release；agency-agents: pipeline、review；omniroute: fresh、cache、filter；openai-codex: approval、exec、lifecycle | agent-runtime-harness、lease-based-agent-task-coordination、agent-organization-control-plane、vendor-agnostic-orchestration | 合成 Repo 兩個獨立任務，核對 worktree、owner、重疊修改、停止與回收、模型工具呼叫、整合版本測試。 |
| [coding-agent-stack](https://github.com/christinekao/AI-Tool-Collection/blob/5b0f2a270b814c9ac81cc5eac23b2656f82360fc/data/combinations/coding-agent-stack.json) | omniroute: fresh、cache、filter；graft: read、receipt、workspace；rtk: filter、measure、pipeline；openai-codex: approval、exec、lifecycle | capability-cost-routing、context-governance、progressive-context-recall | 相同任務集及版本比較 baseline 與候選，量測實際模型成本、重試、延遲、失敗可見性及驗收結果。 |
| [codebase-agent-context-stack](https://github.com/christinekao/AI-Tool-Collection/blob/5b0f2a270b814c9ac81cc5eac23b2656f82360fc/data/combinations/codebase-agent-context-stack.json) | codebase-memory-mcp: index、trace、change；graft: read、receipt、workspace；rtk: filter、measure、pipeline；openai-codex: approval、exec、lifecycle | codebase-knowledge-graph、context-governance、progressive-context-recall、evidence-backed-agent-investigation | 固定兩個 Git 版本，核對索引 queued/running/完成、缺漏符號、變更影響、原始檔回查與回歸。 |
| [cross-agent-continuity-stack](https://github.com/christinekao/AI-Tool-Collection/blob/5b0f2a270b814c9ac81cc5eac23b2656f82360fc/data/combinations/cross-agent-continuity-stack.json) | ai-memory: capture、handoff、recall；orca: worktree、orchestration、worker-settlement；omniroute: fresh、cache、filter；openai-codex: approval、exec、lifecycle；同名 Workflow stage-5 與 notes | cross-agent-memory-portability、cross-agent-shared-memory、file-first-memory-source-of-truth、long-running-agent-operations | 模擬中斷、接收者不符、過期交接、Git 變更及撤權，核對來源、接手與真實恢復，不僅測摘要。 |
| [long-running-agent-foundation-stack](https://github.com/christinekao/AI-Tool-Collection/blob/5b0f2a270b814c9ac81cc5eac23b2656f82360fc/data/combinations/long-running-agent-foundation-stack.json) | hermes-memory-wiki: subjects、daily、read（封存舊版）；hermes-snyk-plugin: migrated-manifest-pin、migrated-network-boundary、migrated-scan-procedure；hermes-backsearch: search、fetch、gate | memory-observability、security-as-workflow-gate、point-in-time-retrieval、long-running-agent-operations | 合成 profile、依賴與歷史日期 fixture 分別驗收記憶隔離、掃描範圍／拒絕及時間截止；獨立驗 Host 恢復。 |
| [spec-multi-agent-delivery-evidence-qa-stack](https://github.com/christinekao/AI-Tool-Collection/blob/5b0f2a270b814c9ac81cc5eac23b2656f82360fc/data/combinations/spec-multi-agent-delivery-evidence-qa-stack.json) | loopagentteams: activate、dependencies、write；mattpocock-skills: grill、tdd、diagnose；openai-codex: approval、exec、lifecycle；原 notes 保留 | reusable-agent-skills、lease-based-agent-task-coordination、quality-gates-verification、heterogeneous-model-review、risk-adaptive-agent-code-review | 核准 Spec 的合成 feature 分派兩任務，測缺檔、過期狀態、越界、合併及獨立 QA，僅依整合 commit 判定交付。 |

13個來源版本位置：
- [orca](https://github.com/christinekao/AI-Tool-Collection/blob/5b0f2a270b814c9ac81cc5eac23b2656f82360fc/data/resources/orca.json)：a9ccd3042c4373579d5a48ccf045b0139deeb50d
- [agency-agents](https://github.com/christinekao/AI-Tool-Collection/blob/5b0f2a270b814c9ac81cc5eac23b2656f82360fc/data/resources/agency-agents.json)：8ae6164602c95ca78828b148b9052460ee426885
- [omniroute](https://github.com/christinekao/AI-Tool-Collection/blob/5b0f2a270b814c9ac81cc5eac23b2656f82360fc/data/resources/omniroute.json)：176919ddb80754ad24922790dde53a85f21249d5
- [openai-codex](https://github.com/christinekao/AI-Tool-Collection/blob/5b0f2a270b814c9ac81cc5eac23b2656f82360fc/data/resources/openai-codex.json)：ebd0765aafa255d63ebf690ebdffe0164dc14a0c
- [rtk](https://github.com/christinekao/AI-Tool-Collection/blob/5b0f2a270b814c9ac81cc5eac23b2656f82360fc/data/resources/rtk.json)：97e68d5358aa5d91d1540ea64df58c9688bcf83d
- [graft](https://github.com/christinekao/AI-Tool-Collection/blob/5b0f2a270b814c9ac81cc5eac23b2656f82360fc/data/resources/graft.json)：31681a19c10afcead60d44af0db3587874df630b
- [codebase-memory-mcp](https://github.com/christinekao/AI-Tool-Collection/blob/5b0f2a270b814c9ac81cc5eac23b2656f82360fc/data/resources/codebase-memory-mcp.json)：9a4da7a314833d8d965b74612e1f25fef5371861
- [ai-memory](https://github.com/christinekao/AI-Tool-Collection/blob/5b0f2a270b814c9ac81cc5eac23b2656f82360fc/data/resources/ai-memory.json)：78370da511b012f8410359df6ecf1fc7c6c39f21
- [hermes-memory-wiki](https://github.com/christinekao/AI-Tool-Collection/blob/5b0f2a270b814c9ac81cc5eac23b2656f82360fc/data/resources/hermes-memory-wiki.json)：69436fad33b257f8ff41eec510299b5ade1fe1f5
- [hermes-snyk-plugin](https://github.com/christinekao/AI-Tool-Collection/blob/5b0f2a270b814c9ac81cc5eac23b2656f82360fc/data/resources/hermes-snyk-plugin.json)：43b8efe6258312456faf57b78124a8395b866303（遷移庫另見8937d2e90d04f7c91a14ababb0dd5175b3c4d4ed）
- [hermes-backsearch](https://github.com/christinekao/AI-Tool-Collection/blob/5b0f2a270b814c9ac81cc5eac23b2656f82360fc/data/resources/hermes-backsearch.json)：477d81446c856a39021c069a88a047e9c89fbba3
- [loopagentteams](https://github.com/christinekao/AI-Tool-Collection/blob/5b0f2a270b814c9ac81cc5eac23b2656f82360fc/data/resources/loopagentteams.json)：5c90894b682868d2ed99c063b7e5faf1fba91054
- [mattpocock-skills](https://github.com/christinekao/AI-Tool-Collection/blob/5b0f2a270b814c9ac81cc5eac23b2656f82360fc/data/resources/mattpocock-skills.json)：d65391149dbb5fe76478e76fa8d5122b2aa5a70e

## 去重與圖文
Agent Stack 聚焦平行所有權與工作區，Coding Stack 聚焦成本，Codebase Stack 聚焦索引與實際資料一致性，Continuity 聚焦交接及恢復，Foundation 聚焦記憶／安全／歷史證據，Spec Delivery 聚焦需求到交付驗收契約。皆可在多個情境重用，但工具相容性未實測，保留為 pattern；不宣稱正式互通。沿用 Concept 的 agent-core-responsibilities、cross-agent-project-continuity、coding-stack-responsibilities 等既有圖解；Combination 圖解 renderer 尚非 MVP 支援範圍，這批不複製相似圖、不擴大正文隱藏。共用原理不重寫全部 Concept。原 notes 與 useCases 保留，包括使用者歷史用語「無痛」僅為情境，不代表已驗證。

## 下一步
6/17 Combination 正文提交，11待；Workflow 0/36。下一批 B：generative-ui-stack、ai-vector-asset-code-stack、reference-agent-implementation、agentic-video-production-stack。CI、正式站、獨立閱讀及第三方整合另驗。733雙向證據、443候選及19圖不變。
