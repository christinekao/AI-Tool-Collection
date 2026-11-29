# Relationship Reconstruction 01｜修正清單與優先順序（2026-11-29）

基準 main `506b31debc47a1a9ff70a8e6f1e21c9de09f502b`；#149 已合併。八份逐邊報告完整解析，709 個唯一配對（S266/P325/W118）。本輪是候選處理清單，非新證據、非正式 Graph 修改；保留 24 個反向配對另審、55 個無連結 Resource 的既有初判及 14 deferred/4 source-blocked。

## 1. 決策與驗收

| 審查類型 | 條數 | 本輪處理 |
|---|---:|---|
| S | 266 | 保留局部機制證據；不升格為 runtime PASS |
| P | 325 | [縮限／補證候選逐邊清單](CONCEPT_RELATION_REPAIR_PARTIAL_20261129.md) |
| W | 118 | [錯配／補證／來源待確認逐邊清單](CONCEPT_RELATION_REPAIR_WEAK_20261129.md) |
| 無連結 Resource | 55 | 下方完整保留 34 新增候選、17 獨立 Resource、4 來源缺口；不強制關聯 |

W 分流：62 語意錯配候選、49 補證後裁決、7 來源待確認。全部 443 條 P/W 均可回查 Resource、Concept、原判定理由及報告。

## 2. 優先重建的 Concept

以下六個 Concept 已直接重讀當前 main 定義與 solutionMethods；其中前五個無 S 出向證據，但「無 S 出向」不等於無任何來源或 Concept 無效。

| Concept | S/P/W | 修正重點及首輪可檢查條件 |
|---|---|---|
| [agent-credential-isolation](../data/concepts/agent-credential-isolation.json) | 0/6/17 | 區分憑證持有權、Agent identity、最小權限與撤銷；OpenRouter ZDR、Usage Bar 額度及記憶資料不可作完整隔離案例。補證需 broker、scope、拒絕／撤銷測試 |
| [source-grounded-product-media](../data/concepts/source-grounded-product-media.json) | 0/1/6 | 保留產品程式碼、release notes、真實元件與素材追溯的定義；通用影片生成不是事實來源。優先補 Guizang 的逐項 claim→來源→分鏡對照 |
| [confidence-gated-automation](../data/concepts/confidence-gated-automation.json) | 0/2/4 | 型別化輸出、分類分數、條件分支不是校準信心；需固定標註案例、校準／拒絕／升級及風險門檻 |
| [design-to-code-loop](../data/concepts/design-to-code-loop.json) | 0/13/2 | 設計、程式與 live browser 回讀形成閉環；單次部署與 React 元件不等於閉環；用同一修改需求、前後差異與行為回歸驗收 |
| [reference-backed-pattern-mining](../data/concepts/reference-backed-pattern-mining.json) | 0/1/4 | 索引與收藏不是已萃取原理；需至少兩個來源、輸入與輸出比較、反例及可回查的共通規則 |
| [workflow-agent-system-agent-os-three-layer-architecture](../data/concepts/workflow-agent-system-agent-os-three-layer-architecture.json) | 0/0/0 | 無 Resource 出向；保留原三層定義；Microsoft 教材為跨層教學候選，Smolagents/OpenClaw 僅各自支持局部，不稱工具已整合 |

全部 68 個 Concept 中，18 個沒有 S 出向證據；2 個沒有 Resource→Concept 出向配對（[ai-coding-stack-agent-ade-model-gateway-spec-architecture-knowledge](../data/concepts/ai-coding-stack-agent-ade-model-gateway-spec-architecture-knowledge.json)、[workflow-agent-system-agent-os-three-layer-architecture](../data/concepts/workflow-agent-system-agent-os-three-layer-architecture.json)）。其中反向引用需單獨核對，不以此表判定孤立或刪除。

## 3. Concept 優先清單（依 W、P 數量排序）

| Concept | S | P | W | 合計 |
|---|---:|---:|---:|---:|
| [agent-credential-isolation](../data/concepts/agent-credential-isolation.json) | 0 | 6 | 17 | 23 |
| [reusable-agent-skills](../data/concepts/reusable-agent-skills.json) | 44 | 19 | 12 | 75 |
| [explicit-visual-system](../data/concepts/explicit-visual-system.json) | 14 | 20 | 10 | 44 |
| [quality-gates-verification](../data/concepts/quality-gates-verification.json) | 42 | 33 | 8 | 83 |
| [source-grounded-product-media](../data/concepts/source-grounded-product-media.json) | 0 | 1 | 6 | 7 |
| [agent-native-tool-abstraction](../data/concepts/agent-native-tool-abstraction.json) | 1 | 5 | 5 | 11 |
| [vendor-agnostic-orchestration](../data/concepts/vendor-agnostic-orchestration.json) | 8 | 8 | 4 | 20 |
| [deterministic-execution-boundary](../data/concepts/deterministic-execution-boundary.json) | 2 | 5 | 4 | 11 |
| [persistent-agent-memory](../data/concepts/persistent-agent-memory.json) | 5 | 4 | 4 | 13 |
| [confidence-gated-automation](../data/concepts/confidence-gated-automation.json) | 0 | 2 | 4 | 6 |
| [reference-backed-pattern-mining](../data/concepts/reference-backed-pattern-mining.json) | 0 | 1 | 4 | 5 |
| [agent-runtime-harness](../data/concepts/agent-runtime-harness.json) | 7 | 26 | 3 | 36 |
| [security-as-workflow-gate](../data/concepts/security-as-workflow-gate.json) | 10 | 15 | 3 | 28 |
| [reference-as-prompt-evidence](../data/concepts/reference-as-prompt-evidence.json) | 1 | 9 | 3 | 13 |
| [content-production-pipeline](../data/concepts/content-production-pipeline.json) | 18 | 19 | 2 | 39 |
| [design-to-code-loop](../data/concepts/design-to-code-loop.json) | 0 | 13 | 2 | 15 |
| [context-governance](../data/concepts/context-governance.json) | 17 | 10 | 2 | 29 |
| [capability-cost-routing](../data/concepts/capability-cost-routing.json) | 5 | 7 | 2 | 14 |
| [local-first-sensitive-data-processing](../data/concepts/local-first-sensitive-data-processing.json) | 1 | 7 | 2 | 10 |
| [episodic-character-asset-consistency](../data/concepts/episodic-character-asset-consistency.json) | 0 | 6 | 2 | 8 |
| [robust-backtest-validation](../data/concepts/robust-backtest-validation.json) | 0 | 5 | 2 | 7 |
| [point-in-time-retrieval](../data/concepts/point-in-time-retrieval.json) | 1 | 2 | 2 | 5 |
| [continuity-driven-motion-design](../data/concepts/continuity-driven-motion-design.json) | 1 | 1 | 2 | 4 |
| [agent-organization-control-plane](../data/concepts/agent-organization-control-plane.json) | 1 | 7 | 1 | 9 |
| [motion-interaction-layer](../data/concepts/motion-interaction-layer.json) | 9 | 6 | 1 | 16 |
| [evidence-preserving-visual-abstraction](../data/concepts/evidence-preserving-visual-abstraction.json) | 2 | 4 | 1 | 7 |
| [heterogeneous-model-review](../data/concepts/heterogeneous-model-review.json) | 0 | 4 | 1 | 5 |
| [reference-application-pattern-mining](../data/concepts/reference-application-pattern-mining.json) | 0 | 4 | 1 | 5 |
| [editable-generative-assets](../data/concepts/editable-generative-assets.json) | 2 | 2 | 1 | 5 |
| [evidence-backed-agent-investigation](../data/concepts/evidence-backed-agent-investigation.json) | 3 | 2 | 1 | 6 |
| [closed-loop-social-content-system](../data/concepts/closed-loop-social-content-system.json) | 0 | 1 | 1 | 2 |
| [semantic-layer-for-ai](../data/concepts/semantic-layer-for-ai.json) | 1 | 1 | 1 | 3 |
| [lease-based-agent-task-coordination](../data/concepts/lease-based-agent-task-coordination.json) | 1 | 0 | 1 | 2 |
| [outcome-first-minimal-brief-ai-web-design](../data/concepts/outcome-first-minimal-brief-ai-web-design.json) | 0 | 0 | 1 | 1 |
| [reversible-privacy-boundary](../data/concepts/reversible-privacy-boundary.json) | 1 | 0 | 1 | 2 |
| [risk-adaptive-agent-code-review](../data/concepts/risk-adaptive-agent-code-review.json) | 1 | 0 | 1 | 2 |
| [agentic-media-pipeline](../data/concepts/agentic-media-pipeline.json) | 8 | 10 | 0 | 18 |
| [data-ingestion-normalization](../data/concepts/data-ingestion-normalization.json) | 5 | 6 | 0 | 11 |
| [evidence-before-execution](../data/concepts/evidence-before-execution.json) | 2 | 6 | 0 | 8 |
| [long-running-agent-operations](../data/concepts/long-running-agent-operations.json) | 7 | 6 | 0 | 13 |
| [retrieval-grounded-knowledge-layer](../data/concepts/retrieval-grounded-knowledge-layer.json) | 5 | 6 | 0 | 11 |
| [memory-observability](../data/concepts/memory-observability.json) | 2 | 5 | 0 | 7 |
| [task-aware-skill-routing](../data/concepts/task-aware-skill-routing.json) | 0 | 5 | 0 | 5 |
| [cross-agent-memory-portability](../data/concepts/cross-agent-memory-portability.json) | 0 | 4 | 0 | 4 |
| [capability-aggregation-gateway](../data/concepts/capability-aggregation-gateway.json) | 3 | 3 | 0 | 6 |
| [codebase-knowledge-graph](../data/concepts/codebase-knowledge-graph.json) | 4 | 3 | 0 | 7 |
| [editable-agentic-timeline](../data/concepts/editable-agentic-timeline.json) | 1 | 3 | 0 | 4 |
| [component-primitives-design-system](../data/concepts/component-primitives-design-system.json) | 7 | 2 | 0 | 9 |
| [cross-agent-shared-memory](../data/concepts/cross-agent-shared-memory.json) | 2 | 2 | 0 | 4 |
| [file-first-memory-source-of-truth](../data/concepts/file-first-memory-source-of-truth.json) | 0 | 2 | 0 | 2 |
| [research-to-structured-visualization](../data/concepts/research-to-structured-visualization.json) | 3 | 2 | 0 | 5 |
| [cross-layer-software-reconstruction](../data/concepts/cross-layer-software-reconstruction.json) | 0 | 1 | 0 | 1 |
| [outbound-private-tool-bridge](../data/concepts/outbound-private-tool-bridge.json) | 0 | 1 | 0 | 1 |
| [progressive-context-recall](../data/concepts/progressive-context-recall.json) | 1 | 1 | 0 | 2 |
| [prompt-to-output-comparative-learning](../data/concepts/prompt-to-output-comparative-learning.json) | 1 | 1 | 0 | 2 |
| [reflective-agent-learning](../data/concepts/reflective-agent-learning.json) | 1 | 1 | 0 | 2 |
| [agentic-ci-workflow-compilation](../data/concepts/agentic-ci-workflow-compilation.json) | 1 | 0 | 0 | 1 |
| [ai-coding-stack-agent-ade-model-gateway-spec-architecture-knowledge](../data/concepts/ai-coding-stack-agent-ade-model-gateway-spec-architecture-knowledge.json) | 0 | 0 | 0 | 0 |
| [cognitive-skill-transfer-loop](../data/concepts/cognitive-skill-transfer-loop.json) | 1 | 0 | 0 | 1 |
| [constrained-generative-ui](../data/concepts/constrained-generative-ui.json) | 1 | 0 | 0 | 1 |
| [constraint-bounded-editing](../data/concepts/constraint-bounded-editing.json) | 1 | 0 | 0 | 1 |
| [cross-agent-harness-portability](../data/concepts/cross-agent-harness-portability.json) | 3 | 0 | 0 | 3 |
| [eval-gated-subagent-consolidation](../data/concepts/eval-gated-subagent-consolidation.json) | 1 | 0 | 0 | 1 |
| [outcome-weighted-agent-memory](../data/concepts/outcome-weighted-agent-memory.json) | 1 | 0 | 0 | 1 |
| [source-first-job-intelligence](../data/concepts/source-first-job-intelligence.json) | 2 | 0 | 0 | 2 |
| [system-1-decision-layer](../data/concepts/system-1-decision-layer.json) | 3 | 0 | 0 | 3 |
| [web-to-desktop-application-shell](../data/concepts/web-to-desktop-application-shell.json) | 2 | 0 | 0 | 2 |
| [workflow-agent-system-agent-os-three-layer-architecture](../data/concepts/workflow-agent-system-agent-os-three-layer-architecture.json) | 0 | 0 | 0 | 0 |

## 4. 無直接關聯的 55 筆 Resource

沿用 [Census 02](CONCEPT_RELATION_CENSUS_02_20261128.md) 原始證據及判定；34 是新增候選的 Resource 數量，不是已正式新增邊。17 獨立 Resource 可用於實作選項；4 保持來源缺口。

| Resource | 原判定 | 目標 Concept 候選 | 原證據 | 原限制 |
|---|---|---|---|---|
| [agentic-system-lab-harness-relay](../data/resources/agentic-system-lab-harness-relay.json) | 既有 Concept 候選 | [vendor-agnostic-orchestration](../data/concepts/vendor-agnostic-orchestration.json) | team / worktree；orchestrator.ts、角色及 Relay/Parallel | 跨 CLI 隔離、權限及交換輸出未測 |
| [alchaincyf-huashu-motion](../data/resources/alchaincyf-huashu-motion.json) | 既有 Concept 候選 | [agentic-media-pipeline](../data/concepts/agentic-media-pipeline.json) | source / frames；check.js、frames.js；HTML 影片來源及渲染前驗收 | 成片品質與相依階段未實測 |
| [alexyc9381-hiring-panel-skill](../data/resources/alexyc9381-hiring-panel-skill.json) | 既有 Concept 候選 | [quality-gates-verification](../data/concepts/quality-gates-verification.json) | screen / panel；SKILL.md 的履歷、JD、模擬審查與重寫後驗收 | 角色模擬不是獨立模型、人類或真實 ATS；不預測錄取 |
| [allanyiin-documa](../data/resources/allanyiin-documa.json) | 既有 Concept 候選 | [retrieval-grounded-knowledge-layer](../data/concepts/retrieval-grounded-knowledge-layer.json) | ir / bounded；DocumentIR、bounded_window、citation.py | 引用支持性、權限與多格式解析完整性未測 |
| [alsyundawy-microsoft-office-for-macos](../data/resources/alsyundawy-microsoft-office-for-macos.json) | 保留 Resource | — | version / license；歷史封存索引及 Microsoft 正式文件 | 保留來源治理案例，不把第三方安裝索引包裝成 AI Concept |
| [anomalyco-opencode](../data/resources/anomalyco-opencode.json) | 來源缺口待解 | [agent-runtime-harness](../data/concepts/agent-runtime-harness.json) | Review/Census 01；plan/build/general、子 session 規則、Shell/MCP | 原缺角色繼承與全部入口授權，不提升狀態 |
| [april-zhu-minicharts](../data/resources/april-zhu-minicharts.json) | 保留 Resource | — | data / type；主題與數值圖表選型 | 數值編碼及比例要獨立驗收；非研究實體關係圖或已驗證生成圖 |
| [better-me-notes-amie](../data/resources/better-me-notes-amie.json) | 保留 Resource | — | scope / select；文章出版目錄 | 未讀個別研究，不能用個人成長目錄支持 Agent learning |
| [bi0h4z4rd88-pi-sidebar-tui](../data/resources/bi0h4z4rd88-pi-sidebar-tui.json) | 既有 Concept 候選 | [context-governance](../data/concepts/context-governance.json) | context / todo；estimateCtxLeft、renderSessionPanel | Context 使用率觀察是治理的一部分，非載入／壓縮政策已驗證 |
| [blender-blender](../data/resources/blender-blender.json) | 保留 Resource | — | scene-settings / render-still；Scene frame range、render operator | 專業產製工具可作 Workflow option；未證明 Agent 串接 |
| [citypulso-pulsoicon](../data/resources/citypulso-pulsoicon.json) | 既有 Concept 候選 | [motion-interaction-layer](../data/concepts/motion-interaction-layer.json) | player / solid；Player start/stop/rest 與 IconMotion tracks | 局部 Kotlin 契約，非所有 Web/跨平台動效已驗證 |
| [comfy-org-comfyui](../data/resources/comfy-org-comfyui.json) | 既有 Concept 候選 | [agentic-media-pipeline](../data/concepts/agentic-media-pipeline.json) | node-contract / validate-queue；/object_info、validate_prompt、PromptQueue | 支持媒體生成階段的節點契約；不等於完整 Agent 影音產線 |
| [danyuchn-claude-work-mode](../data/resources/danyuchn-claude-work-mode.json) | 既有 Concept 候選 | [security-as-workflow-gate](../data/concepts/security-as-workflow-gate.json) | mode / gate；tempo.ts、tempo-auto.sh、decision-label-guard.py | Hook 模式及決策回報不能代替 OS 或所有路徑授權 |
| [designed-to-scale](../data/resources/designed-to-scale.json) | 來源缺口待解 | — | Census 01；作者作品集課程範圍 | 原課程章節不可讀，不強制歸入 AI Concept |
| [df3011212-codex-local-board](../data/resources/df3011212-codex-local-board.json) | 既有 Concept 候選 | [long-running-agent-operations](../data/concepts/long-running-agent-operations.json) | report / sync；validateSemanticState、mergeSummaries | 進度、證據、下一步觀測；未證明 heartbeat 或恢復全部機制 |
| [engineering-leadership-adobe-tech-lead-ai](../data/resources/engineering-leadership-adobe-tech-lead-ai.json) | 保留 Resource | — | clarity / risk；技術主管訪談 | 需求澄清與團隊提報有獨立參考價值；缺具體 Agent runtime 或評估機制 |
| [ffmpeg](../data/resources/ffmpeg.json) | 保留 Resource | — | select-stream / transform-media；-map、streamcopy/filtergraph | 可作影音流程實作選項，非 Agent orchestration 證據 |
| [gagansd-herdr-insights](../data/resources/gagansd-herdr-insights.json) | 既有 Concept 候選 | [agent-organization-control-plane](../data/concepts/agent-organization-control-plane.json) | parse / collect；跨 Provider parser、collectSnapshot | 只支持用量歸因與觀測切面，不證明預算硬停止、RBAC |
| [google-fonts](../data/resources/google-fonts.json) | 保留 Resource | — | select-font / web-css；字型目錄、CSS 引用 | 視覺系統實作選項，非完整設計規則；個別授權及實際載入待查 |
| [google-pagespeed-insights](../data/resources/google-pagespeed-insights.json) | 既有 Concept 候選 | [quality-gates-verification](../data/concepts/quality-gates-verification.json) | field-metrics / lab-diagnosis；CrUX 與 Lighthouse | 實測與診斷證據分離可重用；未測本庫網址，不宣稱網站 CWV PASS |
| [googlechrome-modern-web-guidance](../data/resources/googlechrome-modern-web-guidance.json) | 既有 Concept 候選 | [progressive-context-recall](../data/concepts/progressive-context-recall.json) | guide-search / drawer；SKILL.md Search/Retrieve | 支持按需取得指引，非持久記憶或 CLI 本身已實測 |
| [herdr-mods-gallery](../data/resources/herdr-mods-gallery.json) | 保留 Resource | — | browse / recipe；社群預覽及 RECIPE.md | 目錄不等於每個 Mod 已安裝、安全或可重現 |
| [huggingface-smolagents](../data/resources/huggingface-smolagents.json) | 既有 Concept 候選 | [agent-runtime-harness](../data/concepts/agent-runtime-harness.json) | agent-loop / named-tool-calling；MultiStepAgent、execute_tool_call | 固定原始碼支持執行迴圈及工具；遠端 executor、權限未證 |
| [ice1187-tw-security-and-ctf-resource](../data/resources/ice1187-tw-security-and-ctf-resource.json) | 保留 Resource | — | basic / practice；分類學習索引 | 合法學習資源，不等於各掃描器或防禦措施驗收 |
| [kepano-40-questions](../data/resources/kepano-40-questions.json) | 保留 Resource | — | annual / decade；固定反思問題 | 個人回顧不等於 Agent 反思或基於 outcome 召回 |
| [kepano-obsidian-minimal](../data/resources/kepano-obsidian-minimal.json) | 既有 Concept 候選 | [explicit-visual-system](../data/concepts/explicit-visual-system.json) | focus / cards；focus-mode.scss、cards.scss、flexoki.scss | 局部可重用排版規則，未測跨頁及裝置 |
| [kepano-obsidian-vault-template](../data/resources/kepano-obsidian-vault-template.json) | 既有 Concept 候選 | [data-ingestion-normalization](../data/concepts/data-ingestion-normalization.json) | daily / clipping；固定 metadata 欄位 | 支持輸入欄位規格，無自動去重、轉換或檢索實測 |
| [kubai087-kubai-icons](../data/resources/kubai087-kubai-icons.json) | 既有 Concept 候選 | [component-primitives-design-system](../data/concepts/component-primitives-design-system.json) | react / web；create.js、element.js；共用圖示元件與 props | 只支持圖示 primitive，不等於完整 design system；遵守分項授權 |
| [lakris2407-herdr-agent-quota](../data/resources/lakris2407-herdr-agent-quota.json) | 既有 Concept 候選 | [agent-organization-control-plane](../data/concepts/agent-organization-control-plane.json) | fetch / windows；loadQuota、visibleWindows | 額度與重設視圖，不證明路由或停止機制 |
| [land-book-design-inspiration](../data/resources/land-book-design-inspiration.json) | 來源缺口待解 | [reference-application-pattern-mining](../data/concepts/reference-application-pattern-mining.json) | Census 01；filter/page/quality 第一方索引 | 個別作品、作者與授權未確認；目錄不等於已萃取模式 |
| [lottiefiles-dotlottie-web](../data/resources/lottiefiles-dotlottie-web.json) | 既有 Concept 候選 | [motion-interaction-layer](../data/concepts/motion-interaction-layer.json) | load-animation / playback-control；play/pause/setFrame | 播放器生命週期與跨框架支援未全面查核 |
| [lucide-icons](../data/resources/lucide-icons.json) | 保留 Resource | — | component / visual-style；createLucideIcon、Icon.ts | 成熟圖示套件留為 implementation option；不為了覆蓋率硬連 |
| [manimcommunity-manim](../data/resources/manimcommunity-manim.json) | 既有 Concept 候選 | [continuity-driven-motion-design](../data/concepts/continuity-driven-motion-design.json) | scene-sequence / object-transform；Scene.play、Transform | 僅支持可控制順序與物件延續；沒有自動 continuity gate 實測 |
| [mars-tw-freedom-erp-crm](../data/resources/mars-tw-freedom-erp-crm.json) | 保留 Resource | — | world / storage；createWorld、validateWorld、workspace state | ERP/CRM 模擬實例與儲存機制獨立有用，不等同 AI 架構或正式財務系統 |
| [microsoft-ai-agents-for-beginners](../data/resources/microsoft-ai-agents-for-beginners.json) | 既有 Concept 候選 | [workflow-agent-system-agent-os-three-layer-architecture](../data/concepts/workflow-agent-system-agent-os-three-layer-architecture.json) | agent-intro / tool-contract / deployment-gate；01、04、16 章 | 跨章提供流程、Agent、部署治理的對照；不是同名三層框架的官方主張，Notebook 未實測 |
| [microsoft-autogen](../data/resources/microsoft-autogen.json) | 既有 Concept 候選 | [long-running-agent-operations](../data/concepts/long-running-agent-operations.json) | round-robin / termination-limits；GroupChatManager、MaxMessageTermination | 支持協作輪次與停止切面，不等於持久恢復；封存版本 |
| [minchenlee-loadsketch](../data/resources/minchenlee-loadsketch.json) | 既有 Concept 候選 | [quality-gates-verification](../data/concepts/quality-gates-verification.json) | rng / hist；makeRng、Histogram.quantile | 模擬假設、延遲及 SLO 可驗收；不把模擬數值當成生產量測 |
| [mrdoob-three-js](../data/resources/mrdoob-three-js.json) | 保留 Resource | — | scene-render / animation-loop；render、setAnimationLoop | 通用渲染實作選項；未證明完整互動狀態或跨鏡連續 |
| [nirdiamant-genai-agents](../data/resources/nirdiamant-genai-agents.json) | 既有 Concept 候選 | [agent-runtime-harness](../data/concepts/agent-runtime-harness.json) | loop-index / router-index；README 指向 Notebook | 課程索引僅為選讀入口，實作機制仍須開啟 Notebook 核對 |
| [nvidia-auto-ontology](../data/resources/nvidia-auto-ontology.json) | 既有 Concept 候選 | [semantic-layer-for-ai](../data/concepts/semantic-layer-for-ai.json) | catalog / schema；_validate_relation_column_coverage、Schema、SQL parse | metadata/關係不等於商業指標正確；需人工驗收及 DB 權限 |
| [openai-codex-security](../data/resources/openai-codex-security.json) | 既有 Concept 候選 | [security-as-workflow-gate](../data/concepts/security-as-workflow-gate.json) | threat-model / scan-validation；官方威脅模型、重現與人工修補 | 產品文件契約；未登入、掃描或證明所有漏洞被發現 |
| [openclaw-openclaw](../data/resources/openclaw-openclaw.json) | 既有 Concept 候選 | [agent-runtime-harness](../data/concepts/agent-runtime-harness.json) | turn-admission / run-observation；agentRunHandler、agentWaitHandler | 支持 Gateway/Runtime 切面；全工具策略及沙盒未查核，不宣稱完整 Agent OS |
| [pydantic-pydantic-ai](../data/resources/pydantic-pydantic-ai.json) | 既有 Concept 候選 | [agent-runtime-harness](../data/concepts/agent-runtime-harness.json) | typed-output / function-tools；output_type、Agent.tool、RunContext | 具型別的工具與輸出驗證是 runtime 契約切面；型別不等於語意真實或授權 |
| [react-frontend-backend-for-beginners](../data/resources/react-frontend-backend-for-beginners.json) | 保留 Resource | — | responsibility / request；原文前後端責任及請求 | 基礎教材，不等同桌面 IPC 或 Agent OS |
| [roocodeinc-roo-code](../data/resources/roocodeinc-roo-code.json) | 既有 Concept 候選 | [security-as-workflow-gate](../data/concepts/security-as-workflow-gate.json) | mode-tool-selection / approval-interaction；getToolsForMode、Task.ask | 封存版模式、工具核准局部證據；auto-approval 完整策略未查 |
| [ryanhanwu-how-to-ask-questions-the-smart-way](../data/resources/ryanhanwu-how-to-ask-questions-the-smart-way.json) | 保留 Resource | — | prepare / reproduce；最小重現及描述症狀 | 技術提問本身有價值；未證明 Agent 調查全流程，原文授權未核對 |
| [skillry-web-design-template-skills](../data/resources/skillry-web-design-template-skills.json) | 保留 Resource | — | select / spec；用途目錄及版型聲明 | Skill 目錄不等於可執行版本及生成設計一致性 |
| [systran-faster-whisper](../data/resources/systran-faster-whisper.json) | 保留 Resource | — | speech-transcription / speech-timing；Segment、restore_speech_timestamps | 音訊轉錄是 media pipeline 的可選元件；不證明整體品質 Gate |
| [theatlasteam-motion-design-skill](../data/resources/theatlasteam-motion-design-skill.json) | 既有 Concept 候選 | [motion-interaction-layer](../data/concepts/motion-interaction-layer.json) | motion-curves / interactive-controls；spring/bezier、renderAt、setValue | 時序與互動實作局部證據，未執行所有渲染及 reduced motion |
| [thu-maic-openmaic](../data/resources/thu-maic-openmaic.json) | 既有 Concept 候選 | [long-running-agent-operations](../data/concepts/long-running-agent-operations.json) | Review 01；start/poll/outline | 僅支持任務狀態及人工大綱核准；heartbeat、預算、resume 未證 |
| [toeverything-affine](../data/resources/toeverything-affine.json) | 來源缺口待解 | — | Census 01；documents-canvas、local-collaboration、局部 update merge/auth | 協作同步候選，不硬塞敏感資料處理；client/衝突驗收與第二來源未齊 |
| [vercel-labs-skills-cli](../data/resources/vercel-labs-skills-cli.json) | 既有 Concept 候選 | [reusable-agent-skills](../data/concepts/reusable-agent-skills.json) | discovery / target；parseSkillMd、installSkillForAgent、isPathSafe | 支援 Skill discovery/安裝路徑；不證明語意可攜、安全下載或每個 Host 相容 |
| [wquguru-cicada](../data/resources/wquguru-cicada.json) | 既有 Concept 候選 | [data-ingestion-normalization](../data/concepts/data-ingestion-normalization.json) | search / format；TranscriptSearch、FolderExportFormat.frontmatter | 會議資料正規化及匯出可重用；本機搜尋不等同完整 RAG 或隱私保證 |
| [zeabur-oss-ai-agent-installer-guide](../data/resources/zeabur-oss-ai-agent-installer-guide.json) | 既有 Concept 候選 | [security-as-workflow-gate](../data/concepts/security-as-workflow-gate.json) | path / approve；既有 Kubernetes 與新伺服器分流、改動前同意 | 文件安全前提；未安裝、未測拒絕及回滾 |
| [zed-industries-zed](../data/resources/zed-industries-zed.json) | 既有 Concept 候選 | [agent-runtime-harness](../data/concepts/agent-runtime-harness.json) | threads / permissions；agent-panel、tool_permissions.rs、Agent profiles | 局部 Agent 執行與權限介面；多人協作的同步演算法不在來源查核範圍 |

## 5. 受控修正順序

1. 先核對 24 個反向配對與前述六個 Concept 的例子、來源及反向引用；比對 typed ref 欄位／路徑，避免刪單向引用卻留下另一方向的錯配。
2. 優先補強六個 Concept 的原理、最小證據、適用情境、反例及驗收問題；保留 ID、分類、Schema。先做可閱讀的內容差異；不可新增未證來源、不得宣稱第三方已驗。
3. 針對明確語意錯配候選提出逐筆 patch（原 ref、目標、理由、影響、測試、回滾）；正式 ref 的刪除/新增/遷移需獨立核准。來源缺口不以此結案。
4. 針對 34 新增候選核對 source identity、具體機制及限制，不以達成 100% 連結率為目標。整合已有 17 Combination/36 Workflow 的審查候選，避免重造相同架構。
5. 正式修改後驗證 canonical IDs、typed ref 雙向及 dangling、Graph census、catalog sync、P1 Graph Unit Tests、V2 Data Validate 與 375/430/768/1440 viewport；僅在有實際 CI 與部署證據時宣稱 PASS。

本輪只新增修正清單文件。沒有正式關聯、Concept 內容、分類、Graph、Schema、Tags、網站、權限或外部執行變更。下一輪不重做 Resource 審查；先處理反向配對及第一批 Concept 內容改善。
