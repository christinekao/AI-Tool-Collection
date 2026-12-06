# 截圖資源收錄清單｜2026-11-30

這批涵蓋「Repo 推薦」40 張與「軟體與工具推薦」33 張。每張截圖保留一筆對照，同一工具的多張截圖在正式收錄時歸為一筆。原圖留在使用者本機，這裡只記檔名、辨識結果及公開來源。

| 後續用途 | 優先查核的候選 |
|---|---|
| Career 2.0 | Prepare Interview Pack、AI Job Search。核對履歷資料流向、匯出及職缺來源。Reactive Resume 已有紀錄。 |
| Agent 接續與評估 | AI Continuity Plugin、τ²-Bench、Perch。分別查核狀態儲存、基準測試範圍及本機多 Agent 切換。 |
| 動畫與剪輯 | Mografy、ComfyUI Manager。釐清各自工作位置、輸入輸出及相依版本。Editkin、FFmpeg 已有紀錄。 |
| 自動化與資料 | RSSHub、Kestra、Dagster。分別比對來源訂閱、工作流排程及資料資產用途。 |
| 模型閘道與觀測 | Helicone、Portkey。查核實際支援的路由、日誌及資料留存。 |

「README 可讀」表示已取得上游文件開頭。版本、授權、完整來源審查與執行驗證仍需完成。既有紀錄採 manifest 的確定匹配，逐列已記錄處置。正式條目以站內連結為準，其餘用途留在本表。方案、折扣和活動的截圖僅供辨識，使用現況需向官方核對。

2026-12-06 已逐張回看 Repo 40/40 與工具 33/33。以下來源包括畫面可辨識的帳號、官方網站及上游儲存庫。逐列採自撰摘要，未取得社群貼文、圖卡或畫面的轉載授權。無法唯一定位或授權不明的項目，以逐列自撰摘要保留可辨識用途及查核界線；GitHub 的授權欄位只描述上游專案，不能推定第三方素材可重用。

授權連結指向上游儲存庫的根目錄 LICENSE。截圖、貼文及第三方素材的轉載權須分別確認；本清單使用自撰摘要。

| # | 原圖 | 截圖重點 | 來源／處理 |
|---:|---|---|---|
| 1 | `IMG_1227.PNG` | Pydantic AI | 已對應站內條目 [Pydantic AI](../data/resources/pydantic-pydantic-ai.json) · [pydantic/pydantic-ai](https://github.com/pydantic/pydantic-ai/blob/main/README.md)（README 可讀） · [pydantic-ai 根目錄授權 MIT](https://github.com/pydantic/pydantic-ai/blob/main/LICENSE)。**原圖已回看**。shane412335 以具型別的回應與工具說明框架用途；程式碼縮短比例屬個案。 [上游專案](https://github.com/pydantic/pydantic-ai)（GitHub 授權欄位：MIT）。 **處置：正式條目。** |
| 2 | `IMG_1230.PNG` | OpenCodeReview | **原圖已回看**。tripleh.ai 描述先選檔分組再補上下文的 PR 審查流程，精度與成本比較未重現。 [官方來源](https://github.com/alibaba/open-code-review)。 **處置：可回查摘要。** 以選檔分組、補上下文及人工覆核作 PR 審查流程摘要。未重現成本及精度比較。 |
| 3 | `IMG_1236.PNG` | τ²-Bench；Langfuse | [已建立 Resource](../data/resources/sierra-research-tau2-bench.json)，實作待核 · [sierra-research/tau2-bench](https://github.com/sierra-research/tau2-bench/blob/main/README.md)（README 可讀） · [tau2-bench 根目錄授權 MIT](https://github.com/sierra-research/tau2-bench/blob/main/LICENSE)。**原圖已回看**。debuguy.dev 分別推薦 Langfuse 做運行觀測、τ²-Bench 做基準評估；畫面卡片指向後者。 [上游專案](https://github.com/sierra-research/tau2-bench)（GitHub 授權欄位：MIT）。 **處置：正式條目。** |
| 4 | `IMG_1237.PNG` | Prepare Interview Pack | **原圖已回看**。 [公開資料摘要](#interview-pack) · [qinkio/prepare-interview-pack](https://github.com/qinkio/prepare-interview-pack/blob/main/README.md)（README 可讀） **處置：可回查摘要。** |
| 5 | `IMG_1245.PNG` | Hypit | [hypit-ai/hypit](https://github.com/hypit-ai/hypit/blob/main/README.md)（README 可讀）。**原圖已回看**。allenhsu3 分享 hypit-ai/hypit 的影片重製流程；專案授權不能代表第三方影片使用權。 [上游專案](https://github.com/hypit-ai/hypit)（GitHub 授權欄位：未辨識單一授權）。 **處置：可回查摘要。** 保留影片製作流程索引。重製前須另確認影片、聲音與其他素材權利。 |
| 6 | `IMG_1248.PNG` | OpenArch | **原圖已回看**。perkin0909 描述以從頭撰寫的 PyTorch 實作比較模型架構，保留教學用途。 [上游專案](https://github.com/anuj0456/OpenArch)（GitHub 授權欄位：MIT）。 **處置：可回查摘要。** 保留教學索引。可用同一組輸入對照不同模型架構的 PyTorch 實作，原貼文未附基準。 |
| 7 | `IMG_1255.PNG` | System Design Interview Practice | [來源線索](https://algomaster.io)。**原圖已回看**。dyphn1 分享 AlgoMaster 系統設計面試練習卡片，留言的另一條 GitHub 網址遭截短。 **處置：可回查摘要。** |
| 8 | `IMG_1264.PNG` | AI Job Search | **原圖已回看**。5min_ai 提醒求職工具可能把履歷內容寫入公開 fork，且搜尋來源有地域限制；不收個人履歷。 [上游專案](https://github.com/ai-job-search-dev/ai-job-search)（GitHub 授權欄位：MIT）。 **處置：可回查摘要。** 上游 README 說明評估職缺、客製履歷及面試練習，並提醒公開 fork 可能暴露個人資料。保留用途與資料風險摘要。 |
| 9 | `IMG_1283.PNG` | Cloudflare Security Audit Skill | **原圖已回看，已建立正式 Resource** [Cloudflare Security Audit Skill](../data/resources/cloudflare-security-audit-skill.json)；固定版本 [README](https://github.com/cloudflare/security-audit-skill/blob/c1c8a8c1471069fb0e188eeaff69b8e8db6564a8/README.md) 與 [MIT LICENSE](https://github.com/cloudflare/security-audit-skill/blob/c1c8a8c1471069fb0e188eeaff69b8e8db6564a8/LICENSE) 已核對。官方 README 描述六階段流程；截圖「專業等級」屬推薦文措辭，不是實測結果。未安裝或執行；Knowledge 類 `IMG_1241.PNG` 指向同一專案，合併為一筆 Resource。截圖作者及再散布授權未知，僅留自撰摘要。 **處置：正式條目。** |
| 10 | `IMG_1284.PNG` | Reactive Resume | 已對應站內條目 [Reactive Resume](../data/resources/reactive-resume.json) · [reactive-resume/reactive-resume](https://github.com/reactive-resume/reactive-resume/blob/main/README.md)（README 可讀） · [reactive-resume 根目錄授權 MIT](https://github.com/reactive-resume/reactive-resume/blob/main/LICENSE)。**原圖已回看**。happygithub 介紹履歷版型、自訂排版與自行部署，沿用站內條目。 [上游專案](https://github.com/reactive-resume/reactive-resume)（GitHub 授權欄位：MIT）。 **處置：正式條目。** |
| 11 | `IMG_1293.PNG` | AI Data Extractor | [kruzovic7/ai-data-extractor](https://github.com/kruzovic7/ai-data-extractor)（待核對）。**原圖已回看**。leeunhn 介紹把本機聊天紀錄、差異與工具呼叫匯為 JSONL；輸出可能含機密，未匯出資料。 **處置：可回查摘要。** |
| 12 | `IMG_1297.PNG` | Jev Ultrafast | [browser-use/jev-ultrafast](https://github.com/browser-use/jev-ultrafast/blob/main/README.md)（README 可讀） · [jev-ultrafast 根目錄授權 MIT](https://github.com/browser-use/jev-ultrafast/blob/main/LICENSE)。**原圖已回看**。leeunhn 分享瀏覽器任務的回合數與時間比較；未提供測試集，限制與效能均只作轉述。 [上游專案](https://github.com/browser-use/jev-ultrafast)（GitHub 授權欄位：MIT）。 **處置：可回查摘要。** |
| 13 | `IMG_1301.PNG` | Codex Quick Chat | **原圖已回看**。philqq987654321 示範從 Codex 工作階段連到綁定的 Quick Chat；自製按鈕和產品介面應分開辨識。 [來源對照](https://learn.chatgpt.com/docs/projects)。 **處置：可回查摘要。** [OpenAI 說明](https://help.openai.com/en/articles/20001275-chatgpt-work-and-codex)確認可在 Codex 開啟 Quick Chat。截圖中的綁定操作及自製按鈕仍缺官方依據。 |
| 14 | `IMG_1304.PNG` | AI Continuity Plugin | [vikcena01/ai-continuity-plugin](https://github.com/vikcena01/ai-continuity-plugin/blob/main/README.md)（README 可讀） · [ai-continuity-plugin 根目錄授權 MIT](https://github.com/vikcena01/ai-continuity-plugin/blob/main/LICENSE)。**原圖已回看**。mr.cola7 介紹將決策、限制與棄案記入 Git 的跨會話專案紀錄。 [上游專案](https://github.com/vikcena01/ai-continuity-plugin)（GitHub 授權欄位：MIT）。 **處置：可回查摘要。** |
| 15 | `IMG_1306.PNG` | Addy Osmani Agent Skills | 已對應站內條目 [addyosmani/agent-skills](../data/resources/addyosmani-agent-skills.json) · [addyosmani/agent-skills](https://github.com/addyosmani/agent-skills/blob/main/README.md)（README 可讀） · [agent-skills 根目錄授權 MIT](https://github.com/addyosmani/agent-skills/blob/main/LICENSE)。**原圖已回看**。evanlin1007 介紹 Addy Osmani 的工程 Skill，把規格、測試及審查列入工作流程。 [上游專案](https://github.com/addyosmani/agent-skills)（GitHub 授權欄位：MIT）。 **處置：正式條目。** |
| 16 | `IMG_1312.PNG` | Anthropic Financial Services | [anthropics/financial-services](https://github.com/anthropics/financial-services/blob/main/README.md)（README 可讀） · [financial-services 根目錄授權 Apache-2.0](https://github.com/anthropics/financial-services/blob/main/LICENSE)。**原圖已回看**。jimmy947788 的回覆卡片可辨認 anthropics/financial-services；第三方操作手冊未取得轉載權。 [上游專案](https://github.com/anthropics/financial-services)（GitHub 授權欄位：Apache-2.0）。 對應[既有條目](../data/resources/anthropics-financial-services.json)。 **處置：正式條目。** |
| 17 | `IMG_7523.PNG` | Playwright MCP；Tavily MCP；Firecrawl MCP | [三種 MCP 的選用方式](#web-mcp-tools) · [microsoft/playwright-mcp](https://github.com/microsoft/playwright-mcp/blob/main/README.md)（README 可讀）、[tavily-ai/tavily-mcp](https://github.com/tavily-ai/tavily-mcp/blob/main/README.md)（README 可讀）、[firecrawl/firecrawl-mcp-server](https://github.com/firecrawl/firecrawl-mcp-server/blob/main/README.md)（README 可讀） · [playwright-mcp 根目錄授權 Apache-2.0](https://github.com/microsoft/playwright-mcp/blob/main/LICENSE)、[firecrawl-mcp-server 根目錄授權 MIT](https://github.com/firecrawl/firecrawl-mcp-server/blob/main/LICENSE)。**原圖已回看**。heandshe.2017 提出瀏覽器操作、搜尋及頁面擷取三段比價流程；只有構想，未實測價格準確性。 [上游專案](https://github.com/microsoft/playwright-mcp)（GitHub 授權欄位：Apache-2.0）。 [上游專案](https://github.com/tavily-ai/tavily-mcp)（GitHub 授權欄位：MIT）。 [上游專案](https://github.com/firecrawl/firecrawl-mcp-server)（GitHub 授權欄位：MIT）。 **處置：可回查摘要。** |
| 18 | `IMG_7566.PNG` | Herdr Desktop；Herdr Gallery | **原圖已回看**。chenxy4520 分享 Herdr Desktop 的面板、快捷鍵與 Herdr Glass 版面；與工具 #47 同產品。 [上游專案](https://github.com/herdrdev/herdr)（GitHub 授權欄位：Apache-2.0）。 對應[既有條目](../data/resources/herdrdev-herdr.json)。 **處置：正式條目。** |
| 19 | `IMG_7594.PNG` | Codex Plugin for Claude Code | [openai/codex-plugin-cc](https://github.com/openai/codex-plugin-cc/blob/main/README.md)（README 可讀） · [codex-plugin-cc 根目錄授權 Apache-2.0](https://github.com/openai/codex-plugin-cc/blob/main/LICENSE)。**原圖已回看**。magic.tw 介紹 OpenAI 在 Claude Code 內使用 Codex 審查與接手任務的外掛，需可用的帳號及服務。 [上游專案](https://github.com/openai/codex-plugin-cc)（GitHub 授權欄位：Apache-2.0）。 **處置：可回查摘要。** [OpenAI 外掛](https://github.com/openai/codex-plugin-cc)確認可在 Claude Code 委派任務及要求程式碼審查。保留跨工具分工摘要，未安裝測試。 |
| 20 | `IMG_7603.PNG` | Claude 專案接手與 Repo 研究筆記 | **原圖已回看**。iwant.seo 描述以專案資料夾集中閱讀 Repo、理解用途並檢查風險；沒有推薦特定儲存庫。 **處置：可回查摘要。** |
| 21 | `IMG_7617.PNG` | Mografy | [已建立 Resource](../data/resources/mografy.json)，實作待核 · [mografy/mografy](https://github.com/mografy/mografy/blob/main/README.md)（README 可讀） · [mografy 根目錄授權 MIT](https://github.com/mografy/mografy/blob/main/LICENSE)。**原圖已回看**。huang_nocts 分享自己開發的 Canvas 動畫工具 Mografy，以自然語言起稿後調整並匯出。 [上游專案](https://github.com/mografy/mografy)（GitHub 授權欄位：MIT）。 **處置：正式條目。** |
| 22 | `IMG_7640.PNG` | Harness Relay | 已對應站內條目 [Harness Relay — Claude Code、Codex、Grok 多 Agent 群組協作介面](../data/resources/agentic-system-lab-harness-relay.json) · [來源線索](https://agentic-system-lab.github.io/harness-relay/)。**原圖已回看**。chihyu.yeh 想用 Harness Relay 協調多日 Kaggle 任務，貼文是試用規劃。 [上游專案](https://github.com/Agentic-System-Lab/harness-relay)（GitHub 授權欄位：未辨識單一授權）。 **處置：正式條目。** |
| 23 | `IMG_7653.PNG` | RSSHub | [已建立 Resource](../data/resources/rsshub.json)，實作待核 · [DIYgod/RSSHub](https://github.com/DIYgod/RSSHub/blob/master/README.md)（README 可讀）。**原圖已回看**。aiposthub 建議將多站來源經 RSSHub 路由轉為 RSS，晨報還需要後續彙整流程。 [上游專案](https://github.com/DIYgod/RSSHub)（GitHub 授權欄位：AGPL-3.0）。 **處置：正式條目。** |
| 24 | `IMG_7654.PNG` | AI 姿勢參考圖庫 | [anhao/ai-pose-gallery-zh](https://github.com/anhao/ai-pose-gallery-zh/blob/main/README.md)（README 可讀）。**原圖已回看**。yuhnmomo 分享 anhao/ai-pose-gallery-zh 中文姿勢圖庫；個別圖片權利未查明。 [上游專案](https://github.com/anhao/ai-pose-gallery-zh)（GitHub 授權欄位：未辨識單一授權）。 **處置：可回查摘要。** 保留以中文姿勢索引尋找構圖參考的做法。舊表的 MIT 標籤缺少足夠依據，個別圖片授權仍未知。 |
| 25 | `IMG_7655.PNG` | Kestra | [已建立 Resource](../data/resources/kestra.json)，實作待核 · [kestra-io/kestra](https://github.com/kestra-io/kestra/blob/develop/README.md)（README 可讀） · [kestra 根目錄授權 Apache-2.0](https://github.com/kestra-io/kestra/blob/develop/LICENSE)。**原圖已回看**。aiposthub 以 Kestra 的 YAML 工作流介紹排程、監控與重試。 [上游專案](https://github.com/kestra-io/kestra)（GitHub 授權欄位：Apache-2.0）。 **處置：正式條目。** |
| 26 | `IMG_7657.PNG` | Helicone | [Helicone/helicone](https://github.com/Helicone/helicone/blob/main/README.md)（README 可讀） · [helicone 根目錄授權 Apache-2.0](https://github.com/Helicone/helicone/blob/main/LICENSE)。**原圖已回看**。aiposthub 分享 Helicone 的模型呼叫觀測與成本追蹤，省費比例沒有工作負載佐證。 [上游專案](https://github.com/Helicone/helicone)（GitHub 授權欄位：Apache-2.0）。 **處置：可回查摘要。** [官方文件](https://docs.helicone.ai/getting-started/quick-start)可查請求觀測與成本追蹤。用於定位成本差異，貼文節省幅度缺少工作負載與基準。 |
| 27 | `IMG_7659.PNG` | Portkey AI Gateway | [Portkey-AI/gateway](https://github.com/Portkey-AI/gateway/blob/main/README.md)（README 可讀） · [gateway 根目錄授權 MIT](https://github.com/Portkey-AI/gateway/blob/main/LICENSE)。**原圖已回看**。aiposthub 介紹 Portkey 的多模型路由及替代供應商，未採用宣傳的省費或可用模型數。 [上游專案](https://github.com/Portkey-AI/gateway)（GitHub 授權欄位：MIT）。 **處置：可回查摘要。** [官方文件](https://portkey.ai/docs/product/ai-gateway/fallbacks)可查失敗時的替代供應商設定。保留路由設計摘要，節費及延遲需用實際流量驗證。 |
| 28 | `IMG_7660.PNG` | Dagster | [已建立 Resource](../data/resources/dagster.json)，已查核 @asset 的輸入、依賴、分割與重試參數，尚未執行測試 · [dagster-io/dagster](https://github.com/dagster-io/dagster/blob/master/README.md)（README 可讀） · [dagster 根目錄授權 Apache-2.0](https://github.com/dagster-io/dagster/blob/master/LICENSE)。**原圖已回看**。aiposthub 以 Dagster 資料資產說明 RAG 更新，未見節省嵌入成本的基準。 [上游專案](https://github.com/dagster-io/dagster)（GitHub 授權欄位：Apache-2.0）。 **處置：正式條目。** |
| 29 | `IMG_7672.PNG` | Agentic Awesome Skills | **原圖已回看**。aiposthub 推薦 sickn33 的 Skill 目錄，清單數量與星數屬拍攝當時。 [上游專案](https://github.com/sickn33/agentic-awesome-skills)（GitHub 授權欄位：MIT）。 **處置：可回查摘要。** |
| 30 | `IMG_7674.PNG` | AstrBot | [AstrBotDevs/AstrBot](https://github.com/AstrBotDevs/AstrBot/blob/master/README.md)（README 可讀）。**原圖已回看**。aiposthub 介紹 AstrBot 將聊天平台與 Agent 串接，未測特定平台。 [上游專案](https://github.com/AstrBotDevs/AstrBot)（GitHub 授權欄位：AGPL-3.0）。 **處置：可回查摘要。** |
| 31 | `IMG_7684.PNG` | Editkin | 已對應站內條目 [Editkin v0.16.0 — 本機優先 AI 協作影片剪輯器（可編輯時間軸／MCP）](../data/resources/hao0321-editkin.json) · [Hao0321/EditKin](https://github.com/Hao0321/Editkin/blob/main/README.md)（README 可讀）。**原圖已回看**。janjanchien 分享 Editkin 0.32.0 的 Windows／Mac 發行卡；與工具 #62–65 共用專案，貼文商用說法不替代授權。 [上游專案](https://github.com/Hao0321/Editkin)（GitHub 授權欄位：GPL-3.0）。 **處置：正式條目。** |
| 32 | `IMG_7696.PNG` | Claude Trading Skills | **原圖已回看**。社群整理交易日誌、風控與人工核准的 Skill；只留工具用途，未測外部金融資料。 [上游專案](https://github.com/tradermonty/claude-trading-skills)（GitHub 授權欄位：MIT）。 **處置：可回查摘要。** |
| 33 | `IMG_7702.PNG` | OpenBB | **原圖已回看**。aiposthub 介紹 OpenBB 以 Python 整合金融資料，卡片顯示 OpenBB 專案。 [上游專案](https://github.com/openbq-org/OpenBB)。 **處置：可回查摘要。** [OpenBB 組織公告](https://github.com/openbb-finance)與[接續專案](https://github.com/openbq-org/OpenBB)可回查維護移轉。ODP 可整合分析資料供 Python、API 等介面使用。[專案授權](https://github.com/openbq-org/OpenBB/blob/develop/LICENSE)與資料供應商的再利用條件分開核對。 |
| 34 | `IMG_7706.PNG` | 動畫工具串文一：reanimate、motion-design-skill、anidoodle | **原圖已回看**。lawrenceteh_ 動畫串首圖談拆解參考、設計緩動、生成插畫，與 #35–36 合讀。 **處置：可回查摘要。** |
| 35 | `IMG_7707.PNG` | 動畫工具串文二：cinetic、motionmaxxing、Manim、blender-skills、Three.js 生態 | **原圖已回看**。同 #34，續列動態視覺、數學動畫、3D 粒子、後製與參數調整工具。 **處置：可回查摘要。** |
| 36 | `IMG_7708.PNG` | 動畫工具串文三：EffectCraft、Openverse、librosa、WhisperX、Remotion Skills、FFmpeg | 既有 `ffmpeg`（同圖其餘工具見摘要） · [FFmpeg/FFmpeg](https://github.com/FFmpeg/FFmpeg/blob/master/README.md)（README 可讀）。**原圖已回看**。同 #34–35，續列音訊素材檢索、節拍偵測、逐詞字幕與影音匯出；素材需逐件核授權。 [上游專案](https://github.com/FFmpeg/FFmpeg)（GitHub 授權欄位：未辨識單一授權）。 **處置：可回查摘要。** |
| 37 | `IMG_7709.PNG` | ComfyUI Manager | [Comfy-Org/ComfyUI-Manager](https://github.com/Comfy-Org/ComfyUI-Manager/blob/main/README.md)（README 可讀）。**原圖已回看**。aiposthub 描述以 ComfyUI Manager 管理缺失的自訂節點與更新，未安裝第三方節點。 [上游專案](https://github.com/Comfy-Org/ComfyUI-Manager)（GitHub 授權欄位：GPL-3.0）。 **處置：可回查摘要。** [上游 README](https://github.com/Comfy-Org/ComfyUI-Manager)確認可管理自訂節點的安裝、停用與移除。各節點的程式碼、相容性及授權需各自確認。 |
| 38 | `IMG_7723.PNG` | OpenClaw 與 Google 整合 | **原圖已回看**。截斷的留言建議另設工作帳號讓 OpenClaw 參與團隊文件；未見整合實作，排除同畫面無關個資。 **處置：可回查摘要。** |
| 39 | `IMG_7743.PNG` | Awesome LLM Apps | **原圖已回看**。oso_cy 分享按應用情境查找 LLM 範例程式的集合；開發者經歷與人氣數字未核。 [上游專案](https://github.com/Shubhamsaboo/awesome-llm-apps)（GitHub 授權欄位：Apache-2.0）。 對應[既有條目](../data/resources/shubhamsaboo-awesome-llm-apps.json)。 **處置：正式條目。** |
| 40 | `IMG_8812.PNG` | Qiaomu Anything to NotebookLM | **原圖已回看**。govin999999 分享將音訊、文件及網頁來源整理至 NotebookLM 的工具。 [上游專案](https://github.com/joeseesun/qiaomu-anything-to-notebooklm)（GitHub 授權欄位：MIT）。 **處置：可回查摘要。** |
| 41 | `IMG_1244.PNG` | Claude Code Mod（同系列） | 同主題合併覆核。**原圖已回看**。darrell_tw_ 以部署進度條展示自訂終端介面；與 #42 為同作者系列。 **處置：可回查摘要。** |
| 42 | `IMG_1246.PNG` | Claude Code Mod（同系列） | 同主題合併覆核。**原圖已回看**。續 #41，顯示股市資訊面板原型；作者表示仍待接上真實資料。 **處置：可回查摘要。** |
| 43 | `IMG_1305.PNG` | GitLab Orbit | **原圖已回看**。xiaogang.tw 區分 GitLab Orbit 的本機程式圖譜與遠端群組索引。 [來源對照](https://docs.gitlab.com/orbit/quickstart/)。 **處置：可回查摘要。** [GitLab 官方快速入門](https://docs.gitlab.com/orbit/quickstart/)可回查群組啟用及 Agent 設定。貼文的本機索引比較留作情境摘要。 |
| 44 | `IMG_7143.PNG` | 數位發展部 AI 算力平台活動（同活動） | 同主題合併覆核。**原圖已回看**。topwinfix 分享 115 年度算力活動，畫面期限為 10 月 30 日；作歷史活動留存。 **處置：可回查摘要。** |
| 45 | `IMG_7144.PNG` | 數位發展部 AI 算力平台活動（同活動） | 同主題合併覆核。**原圖已回看**。同 #44。相同帳號、宣傳圖與期限，僅周邊動態不同。 **處置：可回查摘要。** |
| 46 | `IMG_7145.PNG` | MuseAI 方案活動（同系列） | 同主題合併覆核。**原圖已回看**。畫面推廣邀請點數及非官方機器人；同 Muse 系列僅記歷史活動，不留代碼。 **處置：可回查摘要。** |
| 47 | `IMG_7170.PNG` | Herdr 多 Agent 終端工具 | **原圖已回看**。slavdoge.kg 分享 Herdr 遠端斷線重連與 worktree 使用經驗；沿用 Repo #18，未驗 Windows 機制。 [上游專案](https://github.com/herdrdev/herdr)（GitHub 授權欄位：Apache-2.0）。 對應[既有條目](../data/resources/herdrdev-herdr.json)。 **處置：正式條目。** |
| 48 | `IMG_7391.PNG` | MuseAI 可用性討論（同系列） | 同主題合併覆核。**原圖已回看**。grace_myy 分享地區註冊經驗與推薦碼；與 #46 同產品，排除代碼及操作細節。 **處置：可回查摘要。** |
| 49 | `IMG_7393.PNG` | MuseAI 使用經驗（同系列） | 同主題合併覆核。**原圖已回看**。Muse 使用者列出模擬盤、社群選題與優惠彙整三個空間案例；未提供可重現設定。 **處置：可回查摘要。** |
| 50 | `IMG_7409.PNG` | MuseAI 可用性與帳號設定（同系列） | 同主題合併覆核。**原圖已回看**。ray_neeq_aiscount 分享區域帳號設定；併入 Muse 系列，不收繞過限制的步驟。 **處置：可回查摘要。** |
| 51 | `IMG_7410.PNG` | Simular Box；Perch | [來源線索](https://box.simular.ai/)。**原圖已回看**。同圖介紹 Simular 雲端桌面及名為 Perch AI 的模型點數服務；依 Starter 名稱、模型清單與限時日期比對 Perch AI FAQ，另與 #71 的 Mac 工具區分。 [官方來源](https://www.perchai.app/faq)。 **處置：可回查摘要。** |
| 52 | `IMG_7415.PNG` | Hermes Agent 組合：OpenCode、DeepSeek、OpenWhisper、Edge TTS、yt-dlp、FFmpeg、Obsidian、Notion | [FFmpeg/FFmpeg](https://github.com/FFmpeg/FFmpeg/blob/master/README.md)（README 可讀）。**原圖已回看**。ta3rvan 列出 Hermes、模型、語音與影片處理的組合；筆記部分寫作 Google Notion，實際產品未確認。 [上游專案](https://github.com/FFmpeg/FFmpeg)（GitHub 授權欄位：未辨識單一授權）。 **處置：可回查摘要。** |
| 53 | `IMG_7416.PNG` | MuseAI 使用經驗（同系列） | 同主題合併覆核。**原圖已回看**。截圖展示 Muse 助理命名與邀請獎勵，與 #46 合併；不留代碼。 **處置：可回查摘要。** |
| 54 | `IMG_7417.PNG` | MuseAI 使用經驗（同系列） | 同主題合併覆核。**原圖已回看**。mileson007 分享個人帳號點數消耗經驗；同 #46，不作通用配額依據。 **處置：可回查摘要。** |
| 55 | `IMG_7452.PNG` | Remotion 與 HyperFrames 討論 | **原圖已回看**。will_ai_lab 回覆 Remotion 與 HyperFrames 的製作經驗；速度比較沒有相同專案基準。 **處置：可回查摘要。** |
| 56 | `IMG_7490.PNG` | Matt Pocock Skills、Ponytail、Impeccable、Anatomy、Claude Video、Claude Mem、Obsidian Skills（合輯） | **原圖已回看**。isaac.startup 列舉寫作、視覺化、安全審查、影片與記憶 Skill；名稱不足以唯一定位所有版本。 **處置：可回查摘要。** |
| 57 | `IMG_7569.PNG` | MuseAI 教學（同系列） | 同主題合併覆核。**原圖已回看**。二代學網站的 Muse 註冊教學，與 #46 同系列；畫面只見文章標題，地區可用性未核。 **處置：可回查摘要。** |
| 58 | `IMG_7577.PNG` | ChatGPT 訂閱的 API 點數教學 | **原圖已回看**。拓曜知識宇宙的圖卡指向 ChatGPT Pro／Business 帳單與 API 組織選擇。是第三方教學，非個人帳單或官方活動條款。 [來源對照](https://help.openai.com/zh-hant/articles/20001626-api-credits-benefit-for-eligible-chatgpt-subscriptions)。 **處置：可回查摘要。** |
| 59 | `IMG_7590.PNG` | Cognition Poke／Devin 活動 | [來源線索](https://poke.com/bots)。**原圖已回看**。cup0319 分享 Poke 與 Devin Bot 提案活動；期限與優惠僅作當時的貼文紀錄。 **處置：可回查摘要。** |
| 60 | `IMG_7591.PNG` | FFmpeg Skill 剪輯示例 | **原圖已回看**。wendyai__ 分享以自然語言指示 ffmpeg-skill 裁剪與轉直式；畫面未顯示完整 Repo 連結。 **處置：可回查摘要。** |
| 61 | `IMG_7592.PNG` | VS Code、Antigravity 與 Claude 多工具討論 | **原圖已回看**。arseface.foolme 自述使用 IDE 配合 Claude 摘要影音並輔助研發；無實作與計時資料。 **處置：可回查摘要。** |
| 62 | `IMG_7598.PNG` | Editkin × Social Post | 已對應站內條目 [Editkin v0.16.0 — 本機優先 AI 協作影片剪輯器（可編輯時間軸／MCP）](../data/resources/hao0321-editkin.json) · [Hao0321/EditKin](https://github.com/Hao0321/Editkin/blob/main/README.md)（README 可讀）。**原圖已回看**。hao0321_studio 將 Editkin 與 Social Post 配合產出社群內容，流量畫面不能證明因果。 [上游專案](https://github.com/Hao0321/Editkin)（GitHub 授權欄位：GPL-3.0）。 **處置：正式條目。** |
| 63 | `IMG_7605.PNG` | Editkin 公開資訊 | 已對應站內條目 [Editkin v0.16.0 — 本機優先 AI 協作影片剪輯器（可編輯時間軸／MCP）](../data/resources/hao0321-editkin.json) · [Hao0321/EditKin](https://github.com/Hao0321/Editkin/blob/main/README.md)（README 可讀）。**原圖已回看**。同 #62，創作者發布 Editkin，留言提出跨片段音量一致化需求；需求與已推出功能分列。 [上游專案](https://github.com/Hao0321/Editkin)（GitHub 授權欄位：GPL-3.0）。 **處置：正式條目。** |
| 64 | `IMG_7607.PNG` | Editkin 產品與社群營運 | 已對應站內條目 [Editkin v0.16.0 — 本機優先 AI 協作影片剪輯器（可編輯時間軸／MCP）](../data/resources/hao0321-editkin.json) · [Hao0321/EditKin](https://github.com/Hao0321/Editkin/blob/main/README.md)（README 可讀）。**原圖已回看**。同 #62，創作者分享產品營運與成長，數字屬帳號個案。 [上游專案](https://github.com/Hao0321/Editkin)（GitHub 授權欄位：GPL-3.0）。 **處置：正式條目。** |
| 65 | `IMG_7618.PNG` | Editkin 功能說明 | 已對應站內條目 [Editkin v0.16.0 — 本機優先 AI 協作影片剪輯器（可編輯時間軸／MCP）](../data/resources/hao0321-editkin.json) · [Hao0321/EditKin](https://github.com/Hao0321/Editkin/blob/main/README.md)（README 可讀）。**原圖已回看**。同 #62，創作者提到可編輯動態文字、3D 引擎與發文功能；未執行產品驗證。 [上游專案](https://github.com/Hao0321/Editkin)（GitHub 授權欄位：GPL-3.0）。 **處置：正式條目。** |
| 66 | `IMG_7641.PNG` | Claude Pro、Google Ultra、Cursor、Wgetcloud、ChatGPT Plus 方案比較 | **原圖已回看**。pandalucky77 列出多項訂閱，留言評價分歧；保留偏好紀錄，不作定價或購買結論。 **處置：可回查摘要。** |
| 67 | `IMG_7646.PNG` | OpenUsage；同圖 Mac 工具合集 | **原圖已回看**。raymond0917 示範 Mac 選單列彙整多服務用量與重置時間；同串 #68–70 分別辨識不同 App。 **處置：可回查摘要。** [官方頁](https://www.openusage.ai/)確認以 macOS 選單列呈現多服務用量及重置時間。服務支援依版本變動，未比較數值與各服務帳單。 |
| 68 | `IMG_7647拷貝.PNG` | EmojiCue | **原圖已回看**。同 #67，EmojiCue 透過冒號及關鍵字插入表情；促銷與付費權益未核。 **處置：可回查摘要。** |
| 69 | `IMG_7648.PNG` | CleanShot X | **原圖已回看**。同 #67，CleanShot X 示範截圖標記、遮蔽與錄影。 **處置：可回查摘要。** [官方頁](https://cleanshot.com/)確認 macOS 截圖、標記及螢幕錄影用途。保留作為文件回饋和敏感欄位遮蔽的工具例。 |
| 70 | `IMG_7649.PNG` | PopClip | **原圖已回看**。同 #67，PopClip 依所選文字提供動作，延伸用於翻譯或筆記；各擴充權限另計。 **處置：可回查摘要。** [官方頁](https://www.popclip.app/)確認選取文字後可啟用延伸動作。使用翻譯或筆記擴充時須另核各擴充的資料流。 |
| 71 | `IMG_7675.PNG` | Perch | [來源線索](https://perchapp.dev)。**原圖已回看**。pan_0709 分享 perchapp.dev 的 Mac 代理切換工具，與 #51 的點數服務分列。 **處置：可回查摘要。** [官方頁](https://perchapp.dev/)確認可切回對應的 Mac 代理 Session 或終端分頁。保留本機工作切換用途，與 #51 分列。 |
| 72 | `IMG_7730.PNG` | DIVE into Pondlife（休閒 App） | 其他用途，暫不收錄。**原圖已回看**。App Store 預覽為淡水生物休閒 App，無可辨識 AI 用途，排除。 **處置：排除。** |
| 73 | `IMG_8768.PNG` | Bevel（健康與運動 App） | 其他用途，暫不收錄。**原圖已回看**。gnehsowo 分享 Apple Watch 健康 App 的使用經驗；排除健康數值及舊方案，不納 AI 工具庫。 **處置：排除。** |

<a id="interview-pack"></a>
### IMG_1237.PNG 的公開資料摘要

Prepare Interview Pack 是可在 Codex 或 WorkBuddy 使用的面試準備 Skill。依上游 README，使用者提供職缺說明、履歷、專案經歷及面試輪次，工具將職缺要求對應到可佐證的經歷，再產生口述案例、模擬追問與考前複習卡。個人貢獻、團隊成果和待確認數字應分開標記。可輸出 Markdown；發佈到外部文件服務取決於宿主的連接器與使用者選擇。這項用途可與履歷編輯工具分開檢索。

[上游說明](https://github.com/qinkio/prepare-interview-pack) · 本次核對公開文件，未使用個人履歷執行。再散布授權未確認，僅留自撰摘要及來源連結。已核對本機原圖：作者貼文的連結預覽明列同一個儲存庫。貼文補充，職缺說明可用截圖提供，準備時可附面試官職位、面試時間與相關專案文件，據以挑選能支撐回答的個人經歷。

## 本機備份驗收

已將知識整理 153 張、Repo 推薦 40 張、軟體與工具推薦 33 張的分類相對路徑，逐一與本機備份 ZIP 的成員清單比對。兩側均為 226 個檔案，每一對解壓內容與原圖的 SHA-256 均相符。226 個原圖雜湊值皆不同。逐檔雜湊清單存於本機 `work/verified-originals-sha256.json`。此項驗收涵蓋檔案完整性；內容收錄與正式站可查性仍須分別驗證。

<a id="web-mcp-tools"></a>
### IMG_7523.PNG 的三種網頁工具

| 手上的任務 | 工具與操作 | 得到的結果 |
|---|---|---|
| 須開啟頁面並操作按鈕或表單 | Playwright MCP 先讀頁面的無障礙結構快照，定位控制項後操作，再讀取更新後的頁面。 | 可確認操作前後的頁面狀態。 |
| 只有研究問題，尚無來源網址 | Tavily MCP 先用 `tavily-search` 找候選來源，再用 `tavily-extract` 讀取選定頁面。 | 可分開檢查搜尋結果與來源內文。 |
| 已有網址，需要整理全文或同站多頁 | Firecrawl MCP 可用 `firecrawl_scrape` 取得單頁 Markdown；同站多頁使用 `firecrawl_crawl`，限制路徑、深度或頁數。 | 取得指定範圍的網頁內容。 |

以上為第 17 列所連三份上游 README 的整理。原圖中的額外操作細節仍待本機覆核，授權證據以各專案分別記錄。
