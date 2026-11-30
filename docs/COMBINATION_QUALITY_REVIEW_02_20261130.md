# Combination Quality Review 02｜Design & Media（2026-11-30）

固定基準 `73a2fa2ad1ab4ed9b09a2993e2256cac87c414e8`，疊於 #178 修正 head，禁止先合併至前批分支。#177 正式站 P1 46384962122、Live 46384962195、Pages 46384960713 成功。#178 原始 CI 的 validate 舊空白數、unit Workflow Review 識別條件失敗；修正見 rolling handoff，重跑尚待驗證。

讀四筆完整 Combination、同名 Workflow 與17個不同成員 Resource 的目的、來源範圍、局部 ID、readerGuide.start。來源為本庫已保存的文件／局部程式證據，未重新實測上游，部分公開產品資料無固定 SHA；Wellmade 身分及官網全文仍待驗。四筆 goal、title、成員、未解析成員、useCases、notes、正式引用、分類與 Tags 全保留。原四筆 problem/rationale 皆空，補組合獨立責任及既有建議 alternatives 欄位，與前批同一 intakeReview 契約。不新增正式 Concept/Workflow refs，未修改任何 Workflow。

| 固定原版 | Resource 局部證據 | 相關 Concept 候選（非正式引用） | 建議驗收（未執行） |
|---|---|---|---|
| [generative-ui-stack](https://github.com/christinekao/AI-Tool-Collection/blob/73a2fa2ad1ab4ed9b09a2993e2256cac87c414e8/data/combinations/generative-ui-stack.json) | openui: library、prompt、stream-parse；shadcn-ui: registry-selection、preview、adoption；google-stitch: design-input、iteration、handoff；frontend-design: subject、tokens、critique | constrained-generative-ui、component-primitives-design-system、explicit-visual-system、design-to-code-loop | 合成元件 registry 測正常、未知元件、非法事件、串流取消、fallback、鍵盤及權限拒絕。 |
| [ai-vector-asset-code-stack](https://github.com/christinekao/AI-Tool-Collection/blob/73a2fa2ad1ab4ed9b09a2993e2256cac87c414e8/data/combinations/ai-vector-asset-code-stack.json) | arrow-2: generate-svg、vectorize-image、edit-svg、svg-quality；openai-codex: approval、exec；motion-dev: animate、scope-cleanup、reduced-motion；google-stitch: handoff | editable-generative-assets、motion-interaction-layer、evidence-preserving-visual-abstraction、design-to-code-loop | 合成 SVG 驗局部色彩及 path 修改、原結構保留、安全、縮放、動畫取消、靜態替代及實際瀏覽器渲染。 |
| [reference-agent-implementation](https://github.com/christinekao/AI-Tool-Collection/blob/73a2fa2ad1ab4ed9b09a2993e2256cac87c414e8/data/combinations/reference-agent-implementation.json) | inspora: category、curation；wellmade: taxonomy、select、credit（身分待驗）；bencho: confirm、loading、layout；landing-love: category、tech-filter、review；maxibestof: website-gallery、section-reference、font-reference；frontend-design: subject、tokens、critique；impeccable: context、audit、detector；google-stitch: handoff；openai-codex: approval、exec | reference-as-prompt-evidence、explicit-visual-system、outcome-first-minimal-brief-ai-web-design、design-to-code-loop | 固定自有頁面與兩個具來源的參考，查事實與風格分離、限制保留、實際行為、手機、鍵盤、對比、動畫及回歸。 |
| [agentic-video-production-stack](https://github.com/christinekao/AI-Tool-Collection/blob/73a2fa2ad1ab4ed9b09a2993e2256cac87c414e8/data/combinations/agentic-video-production-stack.json) | openmontage: artifact、quote、resume；gbro-collage-broll: env、media、frames；vulture-s-whisper-guard: segments、repeat、benchmark；davinci-resolve: edit-timeline、image-audio、render-delivery | agentic-media-pipeline、editable-agentic-timeline、continuity-driven-motion-design、quality-gates-verification | 自有合成旁白及素材測 schema、報價／逾時、轉錄誤刪、時間碼、NLE 重開／往返、成片播放及權利。 |

## 成員與責任
- Generative UI：設計規格、可控元件與型別化 renderer；不假設 registry 可直連，副作用另驗。
- Vector：SVG 結構、局部修改、動效與 UI 整合；不以 PNG 向量化或匯出當可編輯性證據。
- Reference：目錄可選，參考觀察與產品事實分離，保留 Wellmade 缺口；不要求全九成員同時使用。
- Video：產物／付費／字幕／工程交接；Whisper Guard 非轉錄器，Resolve 工程往返不保證。

固定 Resource 來源位置：
- [openui](https://github.com/christinekao/AI-Tool-Collection/blob/73a2fa2ad1ab4ed9b09a2993e2256cac87c414e8/data/resources/openui.json)
- [shadcn-ui](https://github.com/christinekao/AI-Tool-Collection/blob/73a2fa2ad1ab4ed9b09a2993e2256cac87c414e8/data/resources/shadcn-ui.json)
- [google-stitch](https://github.com/christinekao/AI-Tool-Collection/blob/73a2fa2ad1ab4ed9b09a2993e2256cac87c414e8/data/resources/google-stitch.json)
- [frontend-design](https://github.com/christinekao/AI-Tool-Collection/blob/73a2fa2ad1ab4ed9b09a2993e2256cac87c414e8/data/resources/frontend-design.json)
- [arrow-2](https://github.com/christinekao/AI-Tool-Collection/blob/73a2fa2ad1ab4ed9b09a2993e2256cac87c414e8/data/resources/arrow-2.json)
- [openai-codex](https://github.com/christinekao/AI-Tool-Collection/blob/73a2fa2ad1ab4ed9b09a2993e2256cac87c414e8/data/resources/openai-codex.json)
- [motion-dev](https://github.com/christinekao/AI-Tool-Collection/blob/73a2fa2ad1ab4ed9b09a2993e2256cac87c414e8/data/resources/motion-dev.json)
- [inspora](https://github.com/christinekao/AI-Tool-Collection/blob/73a2fa2ad1ab4ed9b09a2993e2256cac87c414e8/data/resources/inspora.json)
- [wellmade](https://github.com/christinekao/AI-Tool-Collection/blob/73a2fa2ad1ab4ed9b09a2993e2256cac87c414e8/data/resources/wellmade.json)
- [bencho](https://github.com/christinekao/AI-Tool-Collection/blob/73a2fa2ad1ab4ed9b09a2993e2256cac87c414e8/data/resources/bencho.json)
- [landing-love](https://github.com/christinekao/AI-Tool-Collection/blob/73a2fa2ad1ab4ed9b09a2993e2256cac87c414e8/data/resources/landing-love.json)
- [maxibestof](https://github.com/christinekao/AI-Tool-Collection/blob/73a2fa2ad1ab4ed9b09a2993e2256cac87c414e8/data/resources/maxibestof.json)
- [impeccable](https://github.com/christinekao/AI-Tool-Collection/blob/73a2fa2ad1ab4ed9b09a2993e2256cac87c414e8/data/resources/impeccable.json)
- [openmontage](https://github.com/christinekao/AI-Tool-Collection/blob/73a2fa2ad1ab4ed9b09a2993e2256cac87c414e8/data/resources/openmontage.json)
- [davinci-resolve](https://github.com/christinekao/AI-Tool-Collection/blob/73a2fa2ad1ab4ed9b09a2993e2256cac87c414e8/data/resources/davinci-resolve.json)
- [gbro-collage-broll](https://github.com/christinekao/AI-Tool-Collection/blob/73a2fa2ad1ab4ed9b09a2993e2256cac87c414e8/data/resources/gbro-collage-broll.json)
- [vulture-s-whisper-guard](https://github.com/christinekao/AI-Tool-Collection/blob/73a2fa2ad1ab4ed9b09a2993e2256cac87c414e8/data/resources/vulture-s-whisper-guard.json)

圖解：已有 generative-ui-trust-boundary、consistent-ai-video-production 等 Concept 圖示，Combination renderer 尚非既有 MVP；不重畫、不新增正式關聯或正文隱藏。四筆均保留 pattern，跨 Workflow 重用是候選非實測。三詳情入口測試擴至十筆（30頁），CI 尚待驗。累計10/17提交，Workflow 0/36。下一批 C：stack、web-research-agent-stack、local-pii-ai-processing-loop、system-1-system-2-agent-routing-stack、stateful-repository-agent-automation-stack。
