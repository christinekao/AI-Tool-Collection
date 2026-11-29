# Concept Improvement 03｜記憶、執行、安全與內容工作流（2026-11-30）

基準 main `e2c6d2dbc967071bc1be47801690176af0f283ea`；#151、#152 已合併。#151 的 Catalog Sync 及更新後 Pages 已成功，#152 主線部署須另驗。依八批既有局部證據改善本輪六個 Concept，不重新評級或執行第三方。

| Concept | S/P/W | 本輪改善 |
|---|---:|---|
| persistent-agent-memory | 5/4/4 | 寫入、版本、跨 Session 召回、衝突、撤回、專案隔離；文件檢索與聊天紀錄不是 Agent 記憶 |
| agent-runtime-harness | 7/26/3 | 迴圈、型別化工具契約、模型外執行、事件、停止與恢復；單一模型、工具或 Hook 不是完整 Harness |
| security-as-workflow-gate | 10/15/3 | 授權、最小權限、外送、掃描覆蓋、強制阻擋、重驗；功能 CI 不等於安全驗收 |
| reference-as-prompt-evidence | 1/9/3 | 可觀察事實、未知、抽象轉譯、提示約束與逐項驗收；素材參考不等於證據轉譯或授權 |
| content-production-pipeline | 18/19/2 | 中間產物契約、版本、局部重跑、事實／權利驗收及發布狀態 |
| context-governance | 17/10/2 | 授權範圍、按需選讀、壓縮遺漏、來源新鮮度及交接恢復；Token 顯示不等於治理 |

這六個 Concept 涵蓋 158 條既有出向配對（S58/P83/W17）；不重新評級。累計 18/68 已提交內容改善，其中前兩批 12/68 已合併。本輪仍保留 709 出向、24 反向配對及所有修正候選；不將內容改善視為正式關聯修復。

只更新原有欄位，保留 ID、分類、Tags、source、所有 typed refs、原有應用情境、tradeoffs、signals、coreProblem；每筆四個驗證問題及未實測聲明。CI 標準不修改。原始例子完整留在下方，原始方法及全部欄位可查固定版本。

## 原始例子與來源追溯

### persistent-agent-memory

[基準版本完整原始欄位](https://github.com/christinekao/AI-Tool-Collection/blob/e2c6d2dbc967071bc1be47801690176af0f283ea/data/concepts/persistent-agent-memory.json)

原始例子（歷史線索，非已驗證完整能力）：

- claude-mem
- Hermes Memory Wiki
- simonw/llm
- claude-obsidian
- ai-memory
- bruiandy/claude-obsidian
- acheAIsuiyimen/ache-life-to-comic-skill
- Claude-Mem
- LLM
- Onyx
- OpenChatX
- Hindsight

### agent-runtime-harness

[基準版本完整原始欄位](https://github.com/christinekao/AI-Tool-Collection/blob/e2c6d2dbc967071bc1be47801690176af0f283ea/data/concepts/agent-runtime-harness.json)

原始例子（歷史線索，非已驗證完整能力）：

- openai/codex
- affaan-m/ecc
- RTK
- Paperclip
- Blave Agent
- OpenChatX
- GitHub Agentic Workflows

### security-as-workflow-gate

[基準版本完整原始欄位](https://github.com/christinekao/AI-Tool-Collection/blob/e2c6d2dbc967071bc1be47801690176af0f283ea/data/concepts/security-as-workflow-gate.json)

原始例子（歷史線索，非已驗證完整能力）：

- Hermes Snyk Plugin
- Akto
- NVIDIA SkillSpector
- NVIDIA/SkillSpector
- akto-api-security/akto
- cloudflare/cloudflare-os
- GitHub Agentic Workflows
- Reverse Skill
- LoopAgentTeams

### reference-as-prompt-evidence

[基準版本完整原始欄位](https://github.com/christinekao/AI-Tool-Collection/blob/e2c6d2dbc967071bc1be47801690176af0f283ea/data/concepts/reference-as-prompt-evidence.json)

原始例子（歷史線索，非已驗證完整能力）：

- Inspora
- Landing Love
- Bencho
- MaxiBestOf
- Google Stitch
- Wellmade
- landing.love
- OneTake
- Photo Riso Poster
- Guizang Product Video Skill

### content-production-pipeline

[基準版本完整原始欄位](https://github.com/christinekao/AI-Tool-Collection/blob/e2c6d2dbc967071bc1be47801690176af0f283ea/data/concepts/content-production-pipeline.json)

原始例子（歷史線索，非已驗證完整能力）：

- acheAIsuiyimen/ache-life-to-comic-skill
- baoyu-skill
- Punk-skill
- gzh-design-skill
- gbro-cover-design
- gbro-collage-broll
- blogger-distiller
- viral-hook-title
- bobyu89/codex-ppt-style-expanded
- vulture-s/whisper-guard
- 另一個 Whisper UI 專案
- OpenMontage
- remove.bg
- OneTake
- ChatCut
- DaVinci Resolve
- Research to Diagram
- Copywriting Skill
- lieflat-less-ai-tone
- Guizang Product Video Skill

### context-governance

[基準版本完整原始欄位](https://github.com/christinekao/AI-Tool-Collection/blob/e2c6d2dbc967071bc1be47801690176af0f283ea/data/concepts/context-governance.json)

原始例子（歷史線索，非已驗證完整能力）：

- Graft
- RTK
- Codebase Memory MCP
- Spectra
- rankupgames/Spectra
- codebase-index
- Graphify-Labs/graphify
- Code Graph
- OpenChatX
- Copywriting Skill
- LoopAgentTeams

## 後續

讀回檢查所有六個 Concept 的不變量與既有 guide contract，完成 P1、V2、Unified Intake Gate 後才能合併。合併後確認 Catalog Sync、Pages 及主線回歸。下一輪繼續 capability-cost-routing、local-first-sensitive-data-processing、episodic-character-asset-consistency、robust-backtest-validation、point-in-time-retrieval、continuity-driven-motion-design 等高缺口 Concept。不得重做 Resource 審查或直接增刪正式引用。
