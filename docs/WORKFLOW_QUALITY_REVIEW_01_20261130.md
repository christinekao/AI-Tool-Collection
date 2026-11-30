# Workflow Quality Review 01｜Agent Architecture & Collaboration（2026-11-30）

固定內容基準 `48ca0515e076622c514d67f445f43f2c9b63f7e3`，疊於 #182，不得先合併至父分支。#179 已合併 6a232ef7e376bf478402ae7385b1c1b433fbc4f1，V2、Intake、Catalog Sync、P1、Live 與更新後 Pages 46389442264 全成功。#180 對齊後四項 CI 成功，合併 573ffdf14ad395623a34ca426b4559f513797a95，部署另驗。#181 原四項成功，五路徑無衝突對齊 main 至 b7a1d835565a635ca9de3a523b311e81f708953a，重驗中；#182 原 docs-only，未觸發檢查。Combination 15/17 已合併，本批在未合併分支進行內容工作，正式上線須依序核准。

## 範圍
重讀六筆完整 Workflow、同名 Combination 的前輪正文及固定來源審查紀錄、Audit06 的六筆成員及原階段映射，依 Unified Intake、Schema V2、Knowledge Layers 與圖解規格編輯 Canonical。27階段，原26階段 outputs/gate 皆空，Continuity 最後一階段原有4項輸出及 Gate。補六筆 problem／solutionStrategy，27階段 purpose／outputs／gate；原 stage ID、title、順序、uses、unresolvedUses、legacyPurpose、全部正式引用、title、goal、notes、useCases、status、分類與 Tags 原樣。以 purpose 記輸入及執行，不新增 schema。原有候選工具在相同階段保留，不升格正式 uses，Matt skills 未建立 stage 映射仍為候選。原工具相容性細節由同名 Combination 承擔。

| 固定原版 | 階段數 | 知識整合／驗收責任 | 原理候選（非正式引用） |
|---|---:|---|---|
| [agent-stack](https://github.com/christinekao/AI-Tool-Collection/blob/48ca0515e076622c514d67f445f43f2c9b63f7e3/data/workflows/agent-stack.json) | 4 | owner、模型、隔離、整合版本 | lease-based-agent-task-coordination、agent-runtime-harness、quality-gates-verification |
| [coding-agent-stack](https://github.com/christinekao/AI-Tool-Collection/blob/48ca0515e076622c514d67f445f43f2c9b63f7e3/data/workflows/coding-agent-stack.json) | 4 | baseline、範圍、CLI、實際成本品質 | capability-cost-routing、context-governance、progressive-context-recall |
| [codebase-agent-context-stack](https://github.com/christinekao/AI-Tool-Collection/blob/48ca0515e076622c514d67f445f43f2c9b63f7e3/data/workflows/codebase-agent-context-stack.json) | 4 | commit、符號、索引、原文、回歸 | codebase-knowledge-graph、context-governance、evidence-backed-agent-investigation |
| [cross-agent-continuity-stack](https://github.com/christinekao/AI-Tool-Collection/blob/48ca0515e076622c514d67f445f43f2c9b63f7e3/data/workflows/cross-agent-continuity-stack.json) | 5 | 記憶、Session、Host、接手、版本化交接；保留原四項輸出及 legacyPurpose | cross-agent-memory-portability、file-first-memory-source-of-truth、long-running-agent-operations |
| [long-running-agent-foundation-stack](https://github.com/christinekao/AI-Tool-Collection/blob/48ca0515e076622c514d67f445f43f2c9b63f7e3/data/workflows/long-running-agent-foundation-stack.json) | 4 | 記憶、掃描、時點與 Host；不適用理由與失敗停止 | memory-observability、security-as-workflow-gate、point-in-time-retrieval、long-running-agent-operations |
| [spec-multi-agent-delivery-evidence-qa-stack](https://github.com/christinekao/AI-Tool-Collection/blob/48ca0515e076622c514d67f445f43f2c9b63f7e3/data/workflows/spec-multi-agent-delivery-evidence-qa-stack.json) | 6 | Spec、票、隔離、獨立審查、整合 QA、交付 | reusable-agent-skills、lease-based-agent-task-coordination、quality-gates-verification、heterogeneous-model-review |

## 驗收與限制
新增既有 audit 測試檢查本批與後續已標記重建的 Workflow 之 problem、strategy、每階段非空 outputs/gate 及未實測標記；三詳情入口逐階段檢查正文與產物及 Gate（6×3=18頁）。保留 Audit06 原 stage index、title/goal、review-only 及所有58候選；無正式 Graph Edge 新增。圖解已有 agent-core-responsibilities、cross-agent-project-continuity、coding-stack-responsibilities 等，暫不重畫，既有 Workflow ordered stages 已承擔時序資訊。19圖、733雙向證據、443候選不變。實際工具、成本、權限、部署及獨立閱讀未驗證。CI 待驗。

Workflow 6/36 提交（PR 建立後），0/36 合併。下一批 B：generative-ui-stack、ai-vector-asset-code-stack、reference-agent-implementation、agentic-video-production-stack。先依序處理 #181、#182、本批，核對正式站。
