# Concept Improvement 02｜六個高重用概念（2026-11-30）

基準 main `60d3209e79fab0d952e775bfd2dc5c861afe9468`。第一批 PR #151 在開始本分支時仍執行瀏覽器驗收；為避免提早合併或交接檔衝突，本輪獨立分支，只修改以下六個 Concept JSON 及本文件。不修改第一批或共用 handoff。

依 Evidence 01–08 已保存的判定，而非重新執行第三方：

| Concept | S/P/W | 內容改善 |
|---|---:|---|
| reusable-agent-skills | 44/19/12 | Skill、Tool、Plugin、索引的區別；觸發與不觸發、按需讀取、版本、相依、權限及回歸 |
| explicit-visual-system | 14/20/10 | 產品事實與風格、語意 Token、頁面例外、狀態、跨裝置驗收；目錄及單一元件非系統 |
| quality-gates-verification | 42/33/8 | 執行前驗收、獨立預期值、各驗證層、回讀、阻擋與重跑；活動與核准不等於成果 |
| agent-native-tool-abstraction | 1/5/5 | 共同 I/O、錯誤語意、來源、權限、副作用、Adapter 契約測試；保留 REA 的 exampleRefs |
| vendor-agnostic-orchestration | 8/8/4 | 任務契約、Provider 能力及限制、交接、fallback 與品質回歸；模型 Gateway 不等於任務治理 |
| deterministic-execution-boundary | 2/5/4 | 模型提案與業務執行分離、前置條件、冪等、未知結果回讀及停止／回復 |

合計關注 244 條既有出向關聯（S111/P90/W43），不重新評級，不把內容改善視為關聯修正或 runtime 驗證。

## 驗收與保留

僅在既有欄位更新 definition、solutionMethods、examples（若原有）、antiPatterns、applicationScenarios（若需要）、validationQuestions、updatedAt 與 intakeReview 風險／驗證說明。全部原欄位、ID、source、分類、Tags、typed refs 保留；所有情境以「示意：」開頭、風險明列「未實測」、驗證狀態 not-tested、每筆四個驗證問題。既有 CI 不改動。原本過長的文字例子整理成證據層級與反例，原始完整清單與方法可回查以下固定版本；不以文字例子修正正式 graph。此分支尚需讀回、CI、合併與發布；第一批完成後再合併本分支。

## 原始知識及例子追溯

### reusable-agent-skills

原始方法與例子保留於基準版本：[原始 Canonical JSON](https://github.com/christinekao/AI-Tool-Collection/blob/60d3209e79fab0d952e775bfd2dc5c861afe9468/data/concepts/reusable-agent-skills.json)。

原始文字例子（歷史線索，**不是已證明完整實作**）：

- affaan-m/ecc
- acheAIsuiyimen/ache-life-to-comic-skill
- frontend-design
- mattpocock/skills
- addyosmani/agent-skills
- ECPay/ECPay-API-Skill
- reverse-skill
- K-Dense-AI/scientific-agent-skills
- mukul975/Anthropic-Cybersecurity-Skills
- KKKKhazix/khazix-skills
- Ayueh0102/Ronnier-skill
- yusufkaraaslan/Skill_Seekers
- NVIDIA/SkillSpector
- VoltAgent/awesome-agent-skills
- ComposioHQ/awesome-claude-skills
- hesreallyhim/awesome-claude-code
- VoltAgent/awesome-openclaw-skills
- Stitch Skills
- yanliudesign/mono-color-skill
- Nutlope/hallmark
- alchaincy/huashu-design
- motion-dev-animations-skill
- baoyu-skill
- Punk-skill
- gzh-design-skill
- OpenMontage
- Paperclip
- OneTake
- OpenChatX
- Impeccable
- Photo Riso Poster
- JIT Learning Loop
- Reverse Skill
- GSAP Skills
- Research to Diagram
- Copywriting Skill
- lieflat-less-ai-tone
- Guizang Product Video Skill
- LoopAgentTeams

### explicit-visual-system

原始方法與例子保留於基準版本：[原始 Canonical JSON](https://github.com/christinekao/AI-Tool-Collection/blob/60d3209e79fab0d952e775bfd2dc5c861afe9468/data/concepts/explicit-visual-system.json)。

原始文字例子（歷史線索，**不是已證明完整實作**）：

- frontend-design
- Google Stitch
- Stitch MCP
- Stitch Skills
- abi/screenshot-to-code
- yanliudesign/mono-color-skill
- Nutlope/hallmark
- alchaincy/huashu-design
- ui-ux-gold-standard
- shadcn/ui
- ant-design/ant-design
- chakra-ui/chakra-ui
- saadeghi/daisyui
- magicuidesign/magicui
- Kokonut UI
- uiverse-io/galaxy
- Motion.dev
- Anime.js
- motion-dev-animations-skill
- Motion Sites
- Particles Casberry
- MotionSites AI
- OpenUI
- Inspora
- Wellmade
- Bencho
- landing.love
- MaxiBestOf
- Arrow 2
- Recraft
- Rive
- Coolors
- Impeccable
- Photo Riso Poster

### quality-gates-verification

原始方法與例子保留於基準版本：[原始 Canonical JSON](https://github.com/christinekao/AI-Tool-Collection/blob/60d3209e79fab0d952e775bfd2dc5c861afe9468/data/concepts/quality-gates-verification.json)。

原始文字例子（歷史線索，**不是已證明完整實作**）：

- NVIDIA/SkillSpector
- akto-api-security/akto
- vulture-s/whisper-guard
- 另一個 Whisper UI 專案
- Playwright
- Hermes Snyk Plugin
- Paperclip
- Blave Agent
- OneTake
- Impeccable
- Photo Riso Poster
- GitHub Agentic Workflows
- Reverse Skill
- Research to Diagram
- lieflat-less-ai-tone
- Guizang Product Video Skill
- LoopAgentTeams

### agent-native-tool-abstraction

原始方法與例子保留於基準版本：[原始 Canonical JSON](https://github.com/christinekao/AI-Tool-Collection/blob/60d3209e79fab0d952e775bfd2dc5c861afe9468/data/concepts/agent-native-tool-abstraction.json)。

原有 exampleRefs：[{"type":"resource","id":"rea"}]；本輪未修改。REA 是 P，FreeHire MCP 的 tool/client 分離是 S 局部機制；未證完整跨供應商互換。

### vendor-agnostic-orchestration

原始方法與例子保留於基準版本：[原始 Canonical JSON](https://github.com/christinekao/AI-Tool-Collection/blob/60d3209e79fab0d952e775bfd2dc5c861afe9468/data/concepts/vendor-agnostic-orchestration.json)。

原始文字例子（歷史線索，**不是已證明完整實作**）：

- Orca
- OmniRoute
- Sol/Terra/Luna orchestration
- irons163/orchestrate-sol-terra-luna
- irons163/three-tier-agent-orchestrator
- codex router
- Agency Agents
- Paperclip
- GitHub Agentic Workflows
- LoopAgentTeams

### deterministic-execution-boundary

原始方法與例子保留於基準版本：[原始 Canonical JSON](https://github.com/christinekao/AI-Tool-Collection/blob/60d3209e79fab0d952e775bfd2dc5c861afe9468/data/concepts/deterministic-execution-boundary.json)。

原始文字例子（歷史線索，**不是已證明完整實作**）：

- Blave Agent
- GitHub Agentic Workflows

下一步：確認 #151 及本分支 CI、Graph census、部署；合併後同步 handoff，不重複 Resource 審查。正式 Typed Reference 的增刪與遷移另行受控裁決。
