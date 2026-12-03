# 知識整理截圖｜2026-11-30

將「知識整理」153 張歸入 12 個主題，合併連續截圖的觀點。來源以使用者提供的截圖為主，社群經驗只作參考，版本、活動、成效與產品細節需另核。本文收錄可辨識的知識摘要與逐圖回查，原圖仍保留供後續驗收。

截至 2026-12-03，已實際開圖回看知識整理第 3–32、34–52 筆，共 49/153 張；第 1、2、33 筆尚未列為「原圖已回看」，仍待補核。Repo 推薦已回看 2/40 張（`IMG_1237.PNG`、`IMG_1283.PNG`），軟體與工具推薦 0/33；合計 51/226，尚有 175 張待核。#43 與 #45–47 已按官方來源建立 Resource；#44、#48–52 已自撰摘要、記錄來源缺口及去重結果。下一張依清單為 `IMG_7382.PNG`（#53）。截圖／社群內容授權不明時不轉載原圖或原文。

2026-12-03 本輪可讀取指定 Mac 原圖目錄。三個目標資料夾分別有知識整理 153、Repo 推薦 40、軟體與工具推薦 33 張。逐一比對 manifest、原圖及本機備份 ZIP：226 個檔名完全相同、原圖 SHA-256 226/226 相符，ZIP 內 226/226 檔名與 SHA-256 皆相符；未移動原圖。

## Agent 工作環境與 Harness

把模型、工具、狀態、驗收拆開。步驟固定的流程先用規則或排程，只有路徑需動態判斷時才交給 Agent。把固定 I/O 和驗收條件放在 Harness；模型可換，測例及輸出格式應保持可比較。代理編排先以單 Agent 基準量測，再比較多角色的品質、延遲和成本。快速原型可先交由熟悉的可操作工具完成，再讓人實際試用並用回饋修正；明確寫出完成、檢查及交還控制的條件。這是個人文章提供的工作方式示例，成效需按具體任務另驗。

已回看 `IMG_1169.PNG`、`IMG_1170.PNG` 原圖。前圖是社群貼文，但截圖沒有可驗證的貼文連結；後圖是「美妝業的四層應用」投影片，無法由截圖確認作者。兩圖可用摘要已對照正式條目 [Agent Runtime & Harness](../data/concepts/agent-runtime-harness.json)：按下一步是否需要動態判斷選擇 Agent；流程預先設計、部分步驟交給模型時選工作流；模型需接資料檢索或工具時採 Augmented LLM；輸入與處理規則穩定時使用規則自動化。美妝案例分別是缺貨時查庫存並選替代品、新品資料整理與宣稱審核、依成分／膚質／庫存推薦，以及按規則更新促銷價和通知。帳號與原作者授權未獨立確認；僅收錄自撰摘要，不轉載原圖或原文。

已回看 `IMG_1299.PNG`。Threads 貼文介紹 Chat On Steroids，畫面描述透過 MCP 在 ChatGPT 對話中操作本機專案；上游文件確認檔案與終端功能，但明確表示 ChatGPT Work 和 Codex 共用用量限制，因此不採信貼文的「免費／無限」說法。已新增正式 Resource [Chat On Steroids](../data/resources/chat-on-steroids.json)，並連結本節的 Harness Concept。貼文 permalink 與再散布授權未確認；只留自撰摘要，不公開截圖、原文或嵌入的私人工作區內容。程式碼未檢視，工具未安裝或執行。

**整合位置與待核項目**　Concept `agent-runtime-harness`；與 `cross-agent-harness-portability` 比對相容性。模型名稱、社群成效數字及投影片來源待核。

## Context、Skill 與記憶

Context 放當前任務所需材料，Skill 保存可反覆執行的步驟與驗收方式，記憶保存跨回合仍有效的事實和決策。個人偏好、專案狀態和操作規則應分開更新。相同規則可以透過全域工作區、專案檔案或單次對話提供，但實際載入範圍依 Host 與版本而異；不可只憑檔名假設已載入。先顯示摘要與索引，再依需求載入原文。工作切換時，保留決策與測試證據後再開新回合。社群貼文對 Codex 實驗性 Context Management 的設定與 Token 節省說法，只作版本線索；目前行為需回查官方文件和實測，見第 12 筆。

**整合位置與待核項目**　Concept `context-governance`、`progressive-context-recall`；產品快捷指令和模型行為需依版本確認。

## 工作交接與決策紀錄

每筆決策記錄問題、選項、理由、影響及何時重新檢查，並連到實作或測試。需求規格說明目標與驗收，決策記錄保存技術取捨，接續摘要保存當前分支、斷點與下一步。讓新 Session 能用少量必讀資料恢復工作。 專案圖可用來定位模組、入口與責任範圍，交接筆記應同時保留圖解對應的文字路徑。

**整合位置與待核項目**　與 Prompt `knowledge-vault-session-handoff` 及 Codebase Agent Context Stack 對照；補充 ADR 與交接摘要的欄位分工。

## 程式庫索引、Git 與驗收

用入口索引把領域問題指到檔案、測試與資料契約。平行任務用獨立 worktree 檢查各自 diff，再合併與重跑驗收。規格應列出正常、錯誤及重試情境。熟悉工作目錄、暫存區、本機 commit、遠端分支的差異，再選擇 fetch、merge 或 pull。

**整合位置與待核項目**　對照 `codebase-agent-context-stack`；現有圖解或導覽應補充可定位入口，避免再建同義條目。

## 個人知識庫與檢索

使用擷取、組織、提煉、表達四步，把素材轉成正在做的專案用得上的知識。保留原文與摘要連結。大資料庫先建索引，再按主題、型態或權限檢索；手動審查 OCR／逐字稿與摘要。NAS、Notion、Obsidian 可承擔不同角色，先決定資料放哪裡及誰能看。

**整合位置與待核項目**　Concept `retrieval-grounded-knowledge-layer`；第二大腦系列合成同一筆閱讀筆記。個人分享畫面只保留權限概念。

## 安全、金鑰與執行隔離

列出 Agent 可讀、可寫與可呼叫的資源；依任務採最小權限。把憑證按用途分開，檢查授權範圍、輪替、撤銷及存取紀錄。金鑰庫或簽章機制不等同逐 Agent 權限隔離。Worktree 可隔離檔案改動，執行隔離還要檢查檔案掛載、網路和憑證邊界。帳號保護應同時考慮防釣魚、復原與設備遺失。

**整合位置與待核項目**　依現有安全條目補充；社群來源的產品配置與風險描述需官方核對。

## API、雲端與部署

API 整合先辨識方法、認證、欄位契約與錯誤回應。部署時分辨需要後端執行、靜態頁面、資料庫、物件儲存或搜尋服務，再比較可用方案。將本機、遠端與備份的用途分清楚，並另外驗證環境差異與使用成本。遠端工作站應先測試連線、睡眠／重啟、檔案存取與備援；不要把貼文中的個人設備或家庭網路配置直接當成操作指南。Cloudflare 服務清單僅作架構索引，不代表方案免費或功能保證；名稱與限制須查官方文件。

**整合位置與待核項目**　WebMCP、Cloudflare、Oracle Cloud、iCloud 與 TPU 說明涉及版本或方案，正式條目前需核對。

## SQL、分析、BI 與統計

SQL 練習由實務指標開始，先定義資料粒度，再練 JOIN、CTE 與視窗函數（含 RANK、DENSE_RANK、ROW_NUMBER）。分析產出要能回到問題、資料來源、假設與驗證。面試也可練習由資料發現模式、提出關鍵問題及根因假設，再說明商業判斷；這是社群回覆建議，不代表所有面試流程。Power BI 提示可補足比較基準與商業意義；發布前用實際版本確認介面支援。

**整合位置與待核項目**　合併 SQL 討論串與統計課程經驗；第 126 號 HEIC 細字未完整辨讀，原圖保留待核。

## 內容與影音製作

把內容製作拆成構思、素材、生成、編排、人工審核與發布。影片工具按輸入和輸出比較，包括 2D 動畫、3D 場景、字幕及編碼。相機設定保留作特定裝置的待測組合。文稿可用人工標註的句子做多輪評比，保留目標語氣與引用。

**整合位置與待核項目**　第 111–112 號是同一組設定。社群案例的產出、平台方案與商業成果需獨立核對。

## 課程、認證與活動

Agent 課程可用同一個小案例比較工具呼叫、記憶、評估與驗收。認證及競賽應保存名稱與來源，活動日期、費用及報名資格需以簡章為準。

**整合位置與待核項目**　合併 Create AI Agents Championship 三張；Claude Certified Architect 兩張對照同一認證。

## 工作流程與團隊採用

先盤點高頻工作、實際瓶頸與責任邊界，再用 AI 做可驗收的小範圍試點。評估應看交付品質、可追溯性和持續維護成本。

**整合位置與待核項目**　保留可重用的採用觀點；個案與發言只作背景資料。

## 工作與其他素材

畫面包含工作討論、開發問題回報或法律文件。保留本機原圖；公開知識庫可萃取的部分需先確認資訊邊界與原始來源。

**整合位置與待核項目**　三張需另行覆核，公開文件省略個人及內部細節。

## 正式條目整合進度

| 主題 | 相關正式條目 | 已寫入內容 | 驗收狀態 |
|---|---|---|---|
| Context、Skill 與記憶 | [Context Governance](../data/concepts/context-governance.json) | 任務素材、可重用操作步驟與跨回合記憶的載入責任及更新驗收 | 條目收錄檢查通過 |
| Context、Skill 與記憶 | [Progressive Context Recall](../data/concepts/progressive-context-recall.json) | 以分支、交接摘要與原始測試紀錄示範何時展開來源 | 條目收錄檢查通過 |
| Agent 工作環境與 Harness | [Agent Runtime & Harness](../data/concepts/agent-runtime-harness.json) | 固定流程與動態路由的選用、沿用同組測例比較品質／延遲／成本；補入可逆實作細節自主判斷、關鍵缺口或超出授權時停止、完成後列假設與驗證 | PR head `73c0c1184d6ffb7a2f37c09f7733a2a1a1901e1e` 的 V2 Data Validate、Unified Intake Gate、P1 與瀏覽器 smoke 均通過；正式站未驗 |
| Agent 工作環境與 Harness | [Evidence-Gated Verification](../data/concepts/quality-gates-verification.json) | 將 `IMG_1292.PNG` 的 Implement → Run → Verify → Fix 摘要對照既有驗證概念；原圖未帶來需另建的概念 | 既有條目相符；未重複建立 |
| 個人知識庫與檢索 | [Retrieval-Grounded Knowledge Layer](../data/concepts/retrieval-grounded-knowledge-layer.json) | 保留掃描、逐字稿的頁碼／時間碼與文字辨識缺口 | 條目收錄檢查通過 |
| Agent 工作環境與 Harness | [Pi Coding Agent](../data/resources/earendil-works-pi-coding-agent.json) | 已核對固定版本官方 README 與 MIT 授權；補上無內建權限隔離限制，並連結既有 Agent Runtime & Harness Concept | 來源核對通過；未安裝執行 |
| Agent 工作環境與 Harness | [Chat On Steroids](../data/resources/chat-on-steroids.json) | 官方固定版本文件、MIT LICENSE、核准資料夾／終端權限與用量限制摘要；連結既有 Agent Runtime & Harness Concept | Resource 已建立；程式碼與執行未測；Threads permalink／授權未知；本次 CI 待確認 |
| 安全、金鑰與執行隔離 | [Agent Credential Isolation](../data/concepts/agent-credential-isolation.json) | 對照高層次金鑰管理原則；工作背景與敏感配置細節不公開 | 既有 Concept；原圖已回看 |
| 安全、金鑰與執行隔離 | [Cloudflare Security Audit Skill](../data/resources/cloudflare-security-audit-skill.json) | 正式記錄官方文件所述六階段程式庫審查流程及 MIT 授權；未查核程式碼、權限隔離或執行結果 | 與 Repo 原圖 `IMG_1283.PNG` 去重；來源已固定版本，未安裝或執行 |
| 課程、認證與活動 | [Stanford CS329Z — Engineering AI Agents](../data/resources/stanford-cs329z-engineering-ai-agents.json) | 依官方 Fall 2026 overview、logistics、project 頁自撰整理課程範圍與時效限制 | Resource 新增；官方來源已核，V2 Data Validate run 502、Unified Intake Gate run 433、P1 Graph Unit Tests run 564 均 PASS；未合併／部署，原貼文與教材授權未知 |
| 課程、認證與活動 | [Harvard CS2680 — Modern AI Systems](../data/resources/harvard-cs2680-modern-ai-systems-agent-optimization.json) | 依官方課程及 assignments 頁自撰整理五階段系統學習路線 | Resource 新增；官方來源已核，V2 Data Validate run 502、Unified Intake Gate run 433、P1 Graph Unit Tests run 564 均 PASS；未合併／部署，原貼文與教材授權未知 |
| Context、Skill 與記憶 | IMG_7073.PNG 查核筆記 | 將 OpenCode、DeepSeek 與 Claude Code 的互通主張列為未證實；僅連結既有 OpenCode Resource 與官方文件 | 不新增重複 Resource；原貼文作者、連結及授權缺口已記錄 |
| 課程、認證與活動 | IMG_7112.PNG 個人內容排除紀錄 | 只保留隱私排除理由，不公開個人認證／考試內容 | 無正式公開條目；原圖僅應留在本機備份 |

| 課程、認證與活動 | [NVIDIA Certified Professional: AI Infrastructure](../data/resources/nvidia-certified-professional-ai-infrastructure.json) | 依 NVIDIA 官方認證頁自撰整理認證範圍、考試資訊及準備方式；不納入個人應考細節或考題 | 官方頁已核；台灣價格／供應與個人貼文連結及授權未確認 |
| 課程、認證與活動 | [Create AI Agents Championship](../data/resources/create-ai-agents-championship-dubai-chambers.json) | 將 #45–47 三張同活動截圖合併為一筆；整理官方規則、時程、開發成本及學習活動 | Dubai Chambers 官方頁已核；活動資料具時效，原貼文與宣傳圖授權未知 |
| Context、Skill 與記憶 | #44 SQLite 記憶與檢索摘要 | 以自撰摘要記錄儲存層與檢索架構需分開評估，未採用無基準的速度或語意搜尋主張 | 重用既有 Progressive Context Recall 與 Retrieval-Grounded Knowledge Layer；原貼文來源／授權未知 |
| 工作交接與決策紀錄 | #48 原型與需求探索摘要 | 依 Matt Pocock 官方影片及 Agile 3 Uncles 官方課程頁核對；合併至既有原型／人工回饋原則，不建立同義條目 | 官方頁可回查；Threads permalink 與貼文／截圖再散布授權未知；影片與教材未複製 |

| 工作流程與團隊採用 | #49 AgeTech 數位友善大賞摘要 | 核對 115 年公告及申請須知；更正「每案 20 萬」的初審撥付條件並註明截止日期已過 | 官方來源可回查；Threads 作者、permalink 與再散布授權未確認；完整摘要留於逐圖列 |
| 職涯、招聘與面試 | [履歷導向模擬面試 Workflow](../data/workflows/multi-model-interview-followup-and-feedback-practice.json)＋#50 留存摘要 | 保存 before／after、影響與執行細節的自撰回答提示；不將社群意見當錄取預測 | Workflow 去重已查；原帖來源／授權未知，未新增 Prompt |
| Agent 工作環境與 Harness | [Agent Runtime & Harness](../data/concepts/agent-runtime-harness.json)＋#51 留存摘要 | 將 Context、流程／工具路由及驗證框架歸回既有 Harness Concept | 個人社群整理；permalink、實作與授權未核實，不新增 Concept |
| 個人知識庫與檢索 | [Retrieval-Grounded Knowledge Layer](../data/concepts/retrieval-grounded-knowledge-layer.json) 與 [Context Governance](../data/concepts/context-governance.json)＋#52 留存摘要 | 記錄 raw／wiki／LLM 規則三層例子及來源衝突處理，忽略截圖內無關動態 | 個人使用案例，成效未驗；permalink／再散布授權未知，不新增重複條目 |

以上是部分主張已寫入正式條目，仍須驗證整體建置、部署及逐張清理資格。

## 原圖對照

| 編號 | 原圖 | 主題 | 判讀狀態 |
|---:|---|---|---|
| 1 | `Codex 圖像 2026年8月24日 下午01_54_54.png` | 程式庫索引、Git 與驗收 | 圖解 worktree、分支與 PR 的關係。各工作目錄分別修改與提交，送出 PR 後再審查合併。 |
| 2 | `Codex 圖像 2026年8月29日 下午10_53_00.png` | 程式庫索引、Git 與驗收 | 已歸類及彙整 |
| 3 | `IMG_0753.JPG` | API、雲端與部署 | **原圖已回看**：圖解 endpoint、GET／POST／PUT／PATCH／DELETE、query／path／body 參數、JSON 請求與回應、常見狀態碼及 CRUD 流程。範例姓名與電子郵件未複製。圖像來源與授權未辨識；只留自撰摘要。 |
| 4 | `IMG_0910.PNG` | API、雲端與部署 | **原圖已回看（歷史資訊）**：社群貼文提及瀏覽器工具權限、模型 context 注入時機及 WebMCP 挑戰；內容含特定版本、舊 PR 和已截止活動，未獨立確認，故不作目前產品功能或活動資訊收錄。原作者／貼文連結及授權未確認。 |
| 5 | `IMG_0911.JPG` | Agent 工作環境與 Harness | **原圖已回看**：Pi Coding Agent 圖解 coding agent 的目標理解、規劃、執行、觀察及修正循環。已對照正式條目 [Pi Coding Agent](../data/resources/earendil-works-pi-coding-agent.json) 與固定版本官方 README／MIT LICENSE；官方目前明載沒有內建檔案、程序、網路或憑證權限隔離，截圖本身的作者／授權未確認，圖中的費用說明不收錄。 |
| 6 | `IMG_0944.PNG` | 個人知識庫與檢索 | **原圖已回看**：流程將原始檔案保留在原處，另建摘要與索引；以 SQLite 全文檢索定位來源，再開原檔；另以唯讀方式取 Notion 標題與連結作引用，並提供搜尋、關聯及更新索引指令。貼文作者未驗證，截圖中的個人資料夾路徑不公開；作者／授權未知，僅留自撰摘要。PDF、簡報圖片及音檔在貼文中仍未處理，故標示為部分涵蓋。見 [Retrieval-Grounded Knowledge Layer](../data/concepts/retrieval-grounded-knowledge-layer.json)。 |
| 7 | `IMG_0946.PNG` | 安全、金鑰與執行隔離 | **原圖已回看**：社群討論包含憑證、金鑰庫與授權撤銷的實務細節，其中有工作系統背景；公開版不保留帳號、服務配置或內部經驗，只留安全原則摘要，並對應既有 [Agent Credential Isolation](../data/concepts/agent-credential-isolation.json)。原作者、貼文連結及授權未確認。 |
| 8 | `IMG_0995.JPG` | 程式庫索引、Git 與驗收 | **原圖已回看**：示意 Codex 執行與驗證、ChatGPT 做計畫／審查，另以唯讀 MCP 和安全通道讀取本機專案；圖注明確把最終執行留給 Codex。這是架構提案，不是已部署或產品支援證據；連線方式、權限及當前版本仍待官方核對。作者／授權未確認，對應 [Agent Runtime & Harness](../data/concepts/agent-runtime-harness.json)。 |
| 9 | `IMG_1056.PNG` | Agent 工作環境與 Harness | **原圖已回看**：圖解 Session、任務編排、提示規則、記憶／狀態、工具路由、安全守護、執行環境與觀測日誌，並列外部模型、API、工具及資料系統；下方另列評估、監控、設定和 CI/CD。這是單一架構示意清單，不視為標準架構或已驗證實作。圖角標有 Nexus AI Club，無可驗證原文連結，授權未確認；對應 [Agent Runtime & Harness](../data/concepts/agent-runtime-harness.json)。 |
| 10 | `IMG_1058.JPG` | Context、Skill 與記憶 | **原圖已回看**：比較 ChatGPT Work 已安裝 Skill、專案內的 `SKILL.md`、以及一般新聊天臨時附檔三種提供方式，並說明長期、專案或單次用途。這些載入行為會依 Host 與版本改變，未逐項查核；圖像來源及授權未辨識。概念摘要對應 [Context Governance](../data/concepts/context-governance.json)。 |
| 11 | `IMG_1059.JPG` | Context、Skill 與記憶 | **原圖已回看**：圖解以「記住誰」與「記住怎麼做」區分 Memory 和 Skill。Memory 保存偏好、習慣、背景，允許整理濃縮；Skill 保存 SOP、固定步驟、輸出格式與 QA 規則，可版控、搬移及分享。對應 [Context Governance](../data/concepts/context-governance.json)。原圖沒有可驗證作者或來源連結；授權未確認，公開版採自撰摘要。 |
| 12 | `IMG_1088.JPG` | Context、Skill 與記憶 | **原圖已回看**：截圖主張 Codex 的實驗性 Context Management 以筆記及可搜尋歷史協助延續長任務，並稱 Token 消耗下降；模型版本、設定及效益不視為目前功能承諾。找到同主題的 [OpenAI Developer Community 討論](https://community.openai.com/t/experimental-context-management-compaction-in-codex/1395578)，但它不是正式產品文件，仍需官方說明或實測佐證。原貼文／圖像作者與授權未確認。只對照既有 [Progressive Context Recall](../data/concepts/progressive-context-recall.json)；未據此新增功能或效能主張。 |
| 13 | `IMG_1096.JPG` | 程式庫索引、Git 與驗收 | **原圖已回看**：上半圖示同一 Git repository 的 feature-a／feature-b 分支各有工作目錄；下半圖示多個 Claude Code Session 共用資料夾，並提示協調修改以避免衝突。Git 官方文件確認 worktree 可讓同一 repository 同時在多個工作目錄 checkout 不同分支（[git-worktree](https://git-scm.com/docs/git-worktree)）。圖中產品行為未另行測試；截圖未提供作者／授權資料，公開版只留自撰摘要。 |
| 14 | `IMG_1169.PNG` | Agent 工作環境與 Harness | **原圖已回看**：依下一步是否固定，分成 Agent 動態決策、Augmented Workflow、Augmented LLM 與規則自動化。已對照 [Harness 選型示例](../data/concepts/agent-runtime-harness.json)。截圖可見帳號 `ivychenhb`，但沒有貼文 permalink；作者及授權未確認，採自撰摘要。 |
| 15 | `IMG_1170.PNG` | Agent 工作環境與 Harness | **原圖已回看**：補充美妝情境：Agent 查各店庫存並決定替代品；工作流整理新品資料、生成文案並檢查宣稱；Augmented LLM 連結成分、膚質需求和庫存來產生推薦；規則自動化更新促銷價格、彙整銷售並通知庫存。與第 14 張合併收錄於 [Harness 選型示例](../data/concepts/agent-runtime-harness.json)。投影片作者／授權未確認，僅留自撰摘要。 |
| 16 | `IMG_1196.PNG` | Agent 工作環境與 Harness | **原圖已回看**：同一社群分享串的導言與文章預覽，回顧先前用大量 Skill／規則仍難完成 3D 樂高模型，提出改用新模型搭配既有工具的個人經驗。原文可回查至 OpenAI DevX 工程師 Dominik Kundel 的[LinkedIn 分享](https://www.linkedin.com/posts/dkundel_five-things-i-learned-from-using-astra-activity-7501743287230406657-tIeL)；效能主張不作一般結論，文章授權未確認，僅留自撰摘要。對照既有 [Agent Runtime & Harness](../data/concepts/agent-runtime-harness.json)。 |
| 17 | `IMG_1197.PNG` | Agent 工作環境與 Harness | **原圖已回看（同一分享串）**：建議先以新模型原生能力試做，再按失敗點添加 Skill；把 AI 交給合適的既有工具（截圖舉 Blender、BrickLink Studio、DaVinci Resolve）；先做可操作原型，再由人試用並提供回饋。這是作者個人經驗，工具整合與成效未獨立驗證；同串來源及授權見第 16 筆。 |
| 18 | `IMG_1198.PNG` | Agent 工作環境與 Harness | **原圖已回看（同一分享串後段）**：建議不要預設使用最高推理設定，可先從較低等級試作；也要求說明何謂完成、應驗證什麼，以及何時停止並交還控制。作者並提到改以工具、參考資料和完成標準改善成果；這些屬個人觀察，未獨立測試。來源及授權見第 16 筆。 |
| 19 | `IMG_1199.PNG` | Agent 工作環境與 Harness | **原圖已回看（同一分享串結尾）**：結尾指出先前作品可用新模型再試一次，並列出原文章名稱及作者，完成來源回查。第 16–19 筆視為同一文章及分享串，合併去重，不視為四份獨立證據；授權未確認。 |
| 20 | `IMG_1200.PNG` | Agent 工作環境與 Harness | **原圖已回看**：社群貼文列出工具分工案例：Claude 協助程式除錯、NotebookLM 回答 API 文件問題、Zapier 自動化 Jira 通知與文件更新、Fomofly 從分享會錄影整理架構／效能／踩坑摘要。貼文無 permalink；作者、工具當前功能與再散布授權未確認，個人效率說法不採為成果。僅留待核線索，不新增推薦 Resource；對照既有 [Agent Runtime & Harness](../data/concepts/agent-runtime-harness.json) 與 [Retrieval-Grounded Knowledge Layer](../data/concepts/retrieval-grounded-knowledge-layer.json)。 |
| 21 | `IMG_1202.PNG` | API、雲端與部署 | **原圖已回看**：貼文提供出遠門前的遠端 Mac 工作站檢查方向：驗證私有網路與 SSH／Mosh 連線、維持可連線的電源／睡眠與自動重啟狀態、設定需要的檔案存取、先確認 CLI 登入有效，並保留另一裝置作故障備援。公開摘要不含帳號、主機、家庭網路或存取細節。貼文無 permalink；作者與授權未確認，Herd 相關模式未獨立核對；不新增 Resource。 |
| 22 | `IMG_1203.PNG` | API、雲端與部署 | **原圖已回看**：Cloudflare 服務清單列出 Workers、Pages、R2、D1、Vectorize、Workers AI、AI Gateway、Browser Rendering、Turnstile、Tunnel 與 Zero Trust，嘗試按運算、網站、儲存／資料、AI 與安全服務分組。官方文件目前可回查 [Workers 產品說明](https://developers.cloudflare.com/workers/)及 [AI 相關產品](https://developers.cloudflare.com/ai/related-products/)；截圖所稱「免費」未納入，方案、限制與名稱需逐項依官方文件確認。畫面另有社群帳號資料擷取貼文，因來源連結、資料授權及同意均未確認，不納入公開摘要。原截圖作者與授權未知，只保留自撰摘要。 |
| 23 | `IMG_1207.PNG` | SQL、分析、BI 與統計 | **原圖已回看**：社群提問詢問如何準備 SQL 面試，提到 LeetCode 與 DataLemur；回覆建議除查詢能力外，也要展示洞察、模式、關鍵問題與根因分析，再說明策略。畫面資料表和程式碼只作背景，未複製可識別資料。第 23–26 筆是同一討論串；permalink、作者與授權未確認，僅留自撰摘要。 |
| 24 | `IMG_1208.PNG` | SQL、分析、BI 與統計 | **原圖已回看（同一討論串續圖）**：畫面有 SQL quiz 的 Google 文件預覽與進階 LeetCode 練習建議；實際網址被截斷，未下載或轉載文件內容。與第 23、25、26 筆合併為同一來源；作者及分享文件授權未確認。 |
| 25 | `IMG_1209.PNG` | SQL、分析、BI 與統計 | **原圖已回看（同一討論串）**：回覆建議練習常用函數及視窗函數，特別比較 RANK、DENSE_RANK、ROW_NUMBER；另有人建議熟悉 CTE 與視窗函數。這是面試經驗交流，不是題庫或錄取保證；來源與授權狀態見第 23 筆。 |
| 26 | `IMG_1210.PNG` | SQL、分析、BI 與統計 | **原圖已回看（同一討論串續圖）**：討論延伸至 LeetCode／HackerRank 練習、CTE 與視窗函數，並質疑以「每天寫兩年 SQL」作為能力標準；對話沒有證據支持固定年資門檻。與第 23–25 筆合併去重；未複製程式練習資料，來源及授權見第 23 筆。 |
| 27 | `IMG_1212.PNG` | 程式庫索引、Git 與驗收 | **原圖已回看**：社群貼文整理 AI Coding 教學主題：AI 編輯器、規格驅動開發、自動化測試、Agent Skills、Git Worktree、多 Agent 協作、OpenSpec 與 Docker 隔離。縮圖連到 YouTube，但網址不完整；已找到疑似的[頻道頁](https://www.youtube.com/@dlcorner)，仍無法確認是哪一支影片。原帖作者與授權未確認；Docker 圖示不當作完整安全設計。對照既有 [Agent Runtime & Harness](../data/concepts/agent-runtime-harness.json)、[Reusable Agent Skills](../data/concepts/reusable-agent-skills.json) 與 [Evidence-Gated Verification](../data/concepts/quality-gates-verification.json)，不另建重複條目。 |
| 28 | `IMG_1225.PNG` | 個人知識庫與檢索 | **原圖已回看**：討論如何管理社群靈感、草稿與發布狀態，列出 Google Sheets、Obsidian Bases、Trello、Things 等候選；回覆者描述用 Obsidian、Claude／Codex Skills 與 Typefully 管理內容並批次起稿。貼文連結、作者及授權未確認，回覆中的流量與產量數字不採用；只保留自撰流程摘要。對照既有 [Composable Content Production Pipeline](../data/concepts/content-production-pipeline.json) 與 [Closed-Loop Social Content System](../data/concepts/closed-loop-social-content-system.json)，不重複建立工具條目。 |
| 29 | `IMG_1241.PNG` | 安全、金鑰與執行隔離 | **原圖已回看**：社群貼文以四步概述 security audit skill：建立架構與信任邊界、驗證候選漏洞、獨立核對來源與安全影響，再產生報告。已與正式條目 [Cloudflare Security Audit Skill](../data/resources/cloudflare-security-audit-skill.json) 的固定版本 README 對照；官方 README 描述六階段，畫面是簡化整理，不能視為安全保證。Cloudflare 原始碼庫 MIT 授權已核對；社群貼文作者及圖像授權未知。與 Repo 類原圖 `IMG_1283.PNG` 指向同一專案，只建一筆 Resource。 |
| 30 | `IMG_1243.PNG` | 工作與其他素材 | **原圖已回看**：貼文建議依職缺內容挑出作品集亮點與思考方式，整合成個人網站，再實際確認頁面及按鈕可用；並提及 AI 工作模式與 Cloudflare 部署。這是未附 permalink 的社群建議，工具配置、成效、作者及授權未核實。只留自撰摘要，對照既有 [Outcome-first Minimal Brief AI Web Design](../data/concepts/outcome-first-minimal-brief-ai-web-design.json)，不建立新 Resource。 |
| 31 | `IMG_1247.PNG` | Agent 工作環境與 Harness | **原圖已回看**：貼文轉述 Rachel Woods 的建議，先把熟悉的重複工作拆成 playbook／Skill，跑過後再判斷是否需要 Agent；不要先建 Agent 再找任務。截圖顯示 The Calum Johnson Show，但影片網址裁切，精確影片無法回查；原作者及授權未確認。對照既有 [Reusable Agent Skills](../data/concepts/reusable-agent-skills.json) 與 [Agent Runtime & Harness](../data/concepts/agent-runtime-harness.json)，不另建重複 Concept。 |
| 32 | `IMG_1256.PNG` | 內容與影音製作 | **原圖已回看**：社群貼文聲稱 Codex 可透過 Motion MCP，依素材與簡短需求建立場景、動畫及轉場；畫面顯示一個渲染中的專案。找不到可回查的原貼文連結或官方整合文件，因此不把相容性、產品功能或授權當成已證實，不新增 Resource。對照既有 [Agentic Media Pipeline](../data/concepts/agentic-media-pipeline.json) 與 [Editable Agentic Timeline](../data/concepts/editable-agentic-timeline.json)；其他無關動態內容不納入。 |
| 33 | `IMG_1257.PNG` | Agent 工作環境與 Harness | 已歸類及彙整 |
| 34 | `IMG_1273.PNG` | Agent 工作環境與 Harness | **原圖已回看**：Threads 貼文提出一種 Codex 任務提示方式：給定目標後，讓 Agent 依專案慣例決定一般、可逆的實作細節，持續執行及驗證；只有缺少的關鍵需求會改變結果時才詢問，完成後列出假設。工具權限仍按 Host 的核准政策處理。截圖聲稱此建議來自 OpenAI GPT-6 Astra，但沒有原貼文 permalink 或官方引用，未核實且不作產品行為主張；貼文作者與圖像授權未知。只留自撰摘要，對照 [Agent Runtime & Harness](../data/concepts/agent-runtime-harness.json)，不另建重複 Concept。 |
| 35 | `IMG_1275.PNG` | 課程、認證與活動 | **原圖已回看**：社群貼文分享 Udemy 課程 *Docker for the Absolute Beginner – Hands On – DevOps*；截圖中的連結雖被截斷，已按課名對到[官方課程頁](https://www.udemy.com/course/learn-docker/)，列出的講師為 Mumshad Mannambeth、KodeKloud Training。課程頁載明包含 Docker 指令、Dockerfile、Compose 的 coding exercises，並提供 Code Cloud 瀏覽器實作；這修正了貼文所述「沒有實作環境」的印象。課程內容受原平台條款保護，未複製教材；截圖貼文作者及再散布授權未知。畫面其他商品／飲食貼文不納入。 |
| 36 | `IMG_1292.PNG` | Agent 工作環境與 Harness | **原圖已回看**：社群貼文轉述 Lauren Tan（@poteto）的 *The Complete Guide to pstack Pt. 1*，圖卡可辨識的工作迴圈為 Implement → Run → Verify → Fix，重點是實際執行並依驗證結果修正，而非把程式生成當作完成。已找到[原文連結](https://x.com/poteto/article/2094457600259842065)，但 X 頁面回應 403，無法核對全文；轉述圖卡中的產出數字不採用。原圖作者及轉載授權未確認；只留自撰摘要，對照既有 [Evidence-Gated Verification](../data/concepts/quality-gates-verification.json)，不另建重複 Concept。 |
| 37 | `IMG_1299.PNG` | Agent 工作環境與 Harness | **原圖已回看**：Threads 貼文可見作者帳號 `inkchen.rvrpa`，介紹 Chat On Steroids 透過 MCP 將 ChatGPT 對話連到本機專案；官方固定版本 README／Setup／Security policy 確認檔案及終端功能，同時明載帳戶用量限制仍適用，故不採信貼文的「免費／無限」說法。已建立正式 [Chat On Steroids Resource](../data/resources/chat-on-steroids.json)，重用 [Agent Runtime & Harness](../data/concepts/agent-runtime-harness.json)；GitHub Code Search 未找到同名或同 upstream Resource。上游程式與文件 MIT 已核對；Threads 原貼文 permalink、貼文／截圖授權未知，沒有轉載截圖或原文，嵌入的私人工作區畫面不公開。未安裝、執行或檢視完整程式碼。 |
| 38 | `IMG_7056.PNG` | 課程、認證與活動 | **原圖已回看**：Threads 貼文提到 Stanford CS329Z Engineering AI Agents。Stanford 官方課程頁確認 Fall 2026，內容從 RAG、工具使用與 Agent loop 開始，包含應用作業及專題；見 [正式 Resource](../data/resources/stanford-cs329z-engineering-ai-agents.json)、[官方課程頁](https://cs329z.stanford.edu/) 和 [課程專案](https://cs329z.stanford.edu/project.html)。畫面可見作者 handle `whiteboardvy`；原貼文連結未取回，貼文／截圖授權未知；官方頁未找到教材再利用授權，未複製投影片或作業。去重：PR 分支 manifest 無同課程 Resource，連結既有 Harness Concept。 |
| 39 | `IMG_7057.PNG` | 課程、認證與活動 | **原圖已回看**：Threads 貼文介紹 Harvard CS2680 的五階段 Agent 學習路線。Harvard 官方頁核實作業順序涵蓋觀察 coding agent、建立 loop、改善成本與延遲、自己提供模型 serving，再最佳化整體系統；見 [正式 Resource](../data/resources/harvard-cs2680-modern-ai-systems-agent-optimization.json)、[官方課程頁](https://cs2680.seas.harvard.edu/) 和 [作業頁](https://cs2680.seas.harvard.edu/assignments/)。畫面可見作者 handle `reyne7_`；原貼文連結未取回，貼文／截圖授權未知；已檢視課程頁未找到教材再利用授權，未複製教材。去重：PR 分支 manifest 無同課程 Resource，連結既有 Harness Concept。 |
| 40 | `IMG_7073.PNG` | Context、Skill 與記憶 | **原圖已回看**：貼文提出在 Claude Code 工作中使用 OpenCode 與 DeepSeek V4.1 Flash 作為子代理的做法。官方資料分別確認 DeepSeek-V4.1-Flash 與 OpenCode 的支援，以及 OpenCode 可為自己的 agent 指定模型；這些頁面不證明 OpenCode 可作為 Claude Code 子代理互通執行，故不把它記為已驗證流程。見既有 [OpenCode Resource](../data/resources/anomalyco-opencode.json)、[DeepSeek 官方公告](https://www.deepseek.com/en/news/deepseek-v4-1-flash/)、[OpenCode Agents 文件](https://opencode.ai/docs/agents/) 和 [Claude Code 子代理文件](https://code.claude.com/docs/en/sub-agents)。原作者／貼文連結無法辨清或取回，授權未知；不轉錄留言、不新增重複 Resource，查核摘要留於此列。 |
| 41 | `IMG_7112.PNG` | 課程、認證與活動 | **原圖已回看**：包含個人認證與考試經驗；因為涉及個人資訊，只記錄此項排除判斷，不公開貼文內容、結果或帳號細節，也不新增正式 Resource。畫面中的作者身分未獨立確認，原貼文連結與再散布授權未取得。原圖／敏感原文應只留在使用者本機備份；目前執行器無法再次讀取或比對此圖的 SHA-256。 |
| 42 | `IMG_7136.PNG` | 工作與其他素材 | **原圖已回看**：社群貼文提出以 AI 協助製作可自訂的履歷編輯器；畫面列出 TeX 樣板與 React／Node.js／Tectonic，並展示中／英履歷草稿。此為貼文構想及範例畫面，沒有程式碼、部署資料流或安全驗證，不能據此認定個資留在本機或不會外流；底圖中的示範履歷欄位未轉錄。原作者與 permalink 未能確認；貼文／截圖再利用授權未知，不轉載原圖或原文。去重：不新增 Resource／Prompt；連結既有 [Local-First Sensitive Data Processing](../data/concepts/local-first-sensitive-data-processing.json)、[Reactive Resume](../data/resources/reactive-resume.json) 及現有 CV Prompt 條目。完整留存於本列，作為可回查的使用者提供材料摘要。 |
| 43 | `IMG_7174.PNG` | 課程、認證與活動 | **原圖已回看**：Threads 貼文（畫面可見帳號 `dorothyc515`）分享個人 NVIDIA Certified Professional: AI Infrastructure（NCP-AII）應考與準備經驗；不公開個人背景、應考過程或結果。已查 NVIDIA [官方認證頁](https://www.nvidia.com/en-us/learn/certification/ai-infrastructure-professional/)並以自撰摘要建立 [NCP-AII Resource](../data/resources/nvidia-certified-professional-ai-infrastructure.json)。美國頁列出的考試安排及費用不代表台灣，且可能變動。原貼文 permalink 未取回；貼文／截圖再散布授權未知，不轉載截圖、原文、考題或課程教材。 |
| 44 | `IMG_7175.PNG` | Context、Skill 與記憶 | **原圖已回看**：Threads 討論（可見帳號 `chinghanyu`）提出以 SQLite 儲存記憶，減少分散的 Markdown 檔；回覆提醒資料庫選型與檢索架構是不同問題。截圖未提供基準測試，不能據此推論 SQLite 保證語意搜尋、特定時間複雜度或檢索成效。原貼文連結未取得，作者／再散布授權待核；僅留自撰摘要。去重後連結既有 [Progressive Context Recall](../data/concepts/progressive-context-recall.json) 與 [Retrieval-Grounded Knowledge Layer](../data/concepts/retrieval-grounded-knowledge-layer.json)，不新增重複條目。 |
| 45 | `IMG_7189.PNG` | 課程、認證與活動 | **原圖已回看**：與 #46–47 為同一 Create AI Agents Championship 宣傳串，畫面可見帳號 `trpgtaiwan`，並有截斷的 Howspace 連結。已按 Dubai Chambers [官方競賽頁](https://www.dubaichamberdigital.com/en/create-ai-agents)核對時程、參與規則、原創要求與學習活動，自撰整理於 [Create AI Agents Championship Resource](../data/resources/create-ai-agents-championship-dubai-chambers.json)。官方頁 2026-11-24 更新資訊列出全球參與、個人或最多 6 人組隊、免報名費但須自負開發成本；活動時程具時效，參與前須回查。原貼文 permalink／原作者未能確認，貼文及活動圖像授權未知；三張合併為一筆，不轉載宣傳圖或教材。 |
| 46 | `IMG_7190.PNG` | 課程、認證與活動 | **原圖已回看（同一活動）**：補充同一 Create AI Agents Championship 的活動資訊與宣傳內容；與 #45、#47 去重，共用 [正式 Resource](../data/resources/create-ai-agents-championship-dubai-chambers.json)。來源及授權缺口、官方規則查核與不轉載決定見 #45。 |
| 47 | `IMG_7191.PNG` | 課程、認證與活動 | **原圖已回看（同一活動）**：為 Create AI Agents Championship 同一宣傳串的續圖；合併連結 #45 的單一正式 Resource，不另建條目或重複保存宣傳圖。原貼文 permalink 與再散布授權未知；詳細來源查核見 #45。 |
| 48 | `IMG_7276.PNG` | 工作交接與決策紀錄 | **原圖已回看**：Threads 貼文（畫面顯示帳號 `kojenchieh`）以 spec-driven development 為題，主張當不確定點涉及互動與使用感受時，先做可操作原型並用它回答問題、取得回饋；不把「減少 spec」解讀為不做需求探索或驗收。已找到 Matt Pocock 的[官方 YouTube 影片 *Don't waste time on specs: /prototype instead*](https://www.youtube.com/watch?v=n0VhIVtviC0)，可回查其原型迭代與 fidelity 討論；另按截圖連結找到[敏捷三叔公「GenAI 時代的敏捷需求探索力」官方課程頁](https://agile3uncles.com/products/p003/)，頁面列出產品探索、使用者研究與快速實作／Pretotyping，截圖所示 2026-11-21 場次已過，官方頁目前另列 2027-05-29 場次。只摘述並連結官方來源，不複製影片縮圖、逐字稿或課程教材。Threads permalink 與貼文／截圖再散布授權未知。去重後連結既有 [Agent Runtime & Harness](../data/concepts/agent-runtime-harness.json) 原型與回饋原則；保留本列作完整可回查摘要，不新增同義 Concept 或工具 Resource。 |
| 49 | `IMG_7349.PNG` | 工作流程與團隊採用 | **原圖已回看**：Threads 貼文（可見帳號 `sberrychang`）介紹數位發展部數位產業署 115 年度 AgeTech 數位友善大賞，並看好 AI 樂齡學習與生活服務；後者是貼文觀點，不是官方指定技術。已查[數產署公告](https://moda.gov.tw/ADI/news/events/21088)及[官方申請須知 PDF](https://www-api.moda.gov.tw/File/Get/adi/zh-tw/FTsEgU7quUKbtNP)：以 55 歲以上使用者需求為核心，分「健康安全」「友善生活」兩組，並非 AI 限定。申請截止為 2026-11-13，已截止；官方須知列初審每組 15 案、每案 20 萬元，但撥付須完成共創工作坊、階段 PoS 成果及領據等條件。另有合格業者、至少 3 人團隊、指定 PoS 場域 MOU 及供應鏈限制；完整資格以官方須知為準。官方公告頁標示 CC0；Threads 貼文 permalink／再散布授權未知，不轉載原文或圖卡。去重：GitHub 搜尋未找到既有 AgeTech 條目；因本屆已截止，完整查核摘要留於此列，不新增過期活動 Resource。 |
| 50 | `IMG_7360.PNG` | 工作與其他素材 | **原圖已回看**：Threads 貼文（可見帳號 `johnny850807`）分享面試回答的自我整理框架：先說明問題及 before／after 成效，再交代採取方式、實驗／挫折與突破點。畫面另列「回答缺口可反思影響力、成效衡量或研究細節」等個人觀察；不作錄取預測或通用能力評分。原貼文 permalink 未取得，作者身分未獨立確認，貼文／截圖授權未知；不轉載留言或原文。去重：檢查既有[面試追問與回饋 Workflow](../data/workflows/multi-model-interview-followup-and-feedback-practice.json)，保留本列摘要，不新增同義 Prompt。 |
| 51 | `IMG_7361.PNG` | Agent 工作環境與 Harness | **原圖已回看**：Threads 討論（可見帳號 `mianyang.me`、`yangmorpheus`）將 Agent 成功運作歸於三項設計：Context Engineering、流程／工具路由，以及用 eval、測試與 guardrails 驗證。這是個人整理，未提供完整方法、效能數據或可驗證實作；原帖 permalink 和授權未確認。以自撰摘要重用既有 [Agent Runtime & Harness](../data/concepts/agent-runtime-harness.json)，不新增同義 Concept；畫面中的其他貼文不納入。 |
| 52 | `IMG_7378.PNG` | 個人知識庫與檢索 | **原圖已回看**：Threads 貼文（可見帳號 `homuchen.build.ai`）以個人知識庫為例，分成不可改動的 raw 素材、由 LLM 整理並互連的 wiki，以及規定 LLM 整理方式的 `CLAUDE.md`；畫面示例含重複概念成頁與來源衝突標記規則。貼文提到的使用週期與頁數是作者自述，未驗證且不當作效果證據。原貼文 permalink／再散布授權未知；只保留自撰摘要，忽略截圖上下方無關商品與其他動態。去重：重用 [Retrieval-Grounded Knowledge Layer](../data/concepts/retrieval-grounded-knowledge-layer.json) 與 [Context Governance](../data/concepts/context-governance.json)，不新增同義條目。 |
| 53 | `IMG_7382.PNG` | SQL、分析、BI 與統計 | 已歸類及彙整 |
| 54 | `IMG_7383.PNG` | SQL、分析、BI 與統計 | 已歸類及彙整 |
| 55 | `IMG_7402.PNG` | 內容與影音製作 | 已歸類及彙整 |
| 56 | `IMG_7403.JPG` | 個人知識庫與檢索 | 已歸類及彙整 |
| 57 | `IMG_7420.PNG` | 安全、金鑰與執行隔離 | 已歸類及彙整 |
| 58 | `IMG_7442.JPG` | 工作交接與決策紀錄 | 已歸類及彙整 |
| 59 | `IMG_7454.PNG` | 個人知識庫與檢索 | 已歸類及彙整 |
| 60 | `IMG_7455.PNG` | 個人知識庫與檢索 | 已歸類及彙整 |
| 61 | `IMG_7477.jpg` | 工作與其他素材 | 公開範圍待核 |
| 62 | `IMG_7480.PNG` | Context、Skill 與記憶 | 已歸類及彙整 |
| 63 | `IMG_7481.PNG` | 個人知識庫與檢索 | 已歸類及彙整 |
| 64 | `IMG_7482.PNG` | 個人知識庫與檢索 | 已歸類及彙整 |
| 65 | `IMG_7483.PNG` | 個人知識庫與檢索 | 已歸類及彙整 |
| 66 | `IMG_7484.PNG` | 個人知識庫與檢索 | 已歸類及彙整 |
| 67 | `IMG_7485.PNG` | 個人知識庫與檢索 | 已歸類及彙整 |
| 68 | `IMG_7486.PNG` | 個人知識庫與檢索 | 已歸類及彙整 |
| 69 | `IMG_7487.PNG` | 個人知識庫與檢索 | 已歸類及彙整 |
| 70 | `IMG_7488.PNG` | 個人知識庫與檢索 | 已歸類及彙整 |
| 71 | `IMG_7489.PNG` | 個人知識庫與檢索 | 已歸類及彙整 |
| 72 | `IMG_7495.PNG` | Context、Skill 與記憶 | 已歸類及彙整 |
| 73 | `IMG_7497.PNG` | Agent 工作環境與 Harness | 已歸類及彙整 |
| 74 | `IMG_7512.PNG` | 內容與影音製作 | 已歸類及彙整 |
| 75 | `IMG_7525.PNG` | 內容與影音製作 | 已歸類及彙整 |
| 76 | `IMG_7526.PNG` | Agent 工作環境與 Harness | 已歸類及彙整 |
| 77 | `IMG_7548.PNG` | 內容與影音製作 | 已歸類及彙整 |
| 78 | `IMG_7549.PNG` | Agent 工作環境與 Harness | 已歸類及彙整 |
| 79 | `IMG_7551.JPG` | 安全、金鑰與執行隔離 | 已歸類及彙整 |
| 80 | `IMG_7552.JPG` | 安全、金鑰與執行隔離 | 已歸類及彙整 |
| 81 | `IMG_7560.PNG` | 內容與影音製作 | 已歸類及彙整 |
| 82 | `IMG_7561.PNG` | Agent 工作環境與 Harness | 已歸類及彙整 |
| 83 | `IMG_7564.PNG` | Agent 工作環境與 Harness | 已歸類及彙整 |
| 84 | `IMG_7565.PNG` | Context、Skill 與記憶 | 已歸類及彙整 |
| 85 | `IMG_7574.PNG` | Agent 工作環境與 Harness | 已歸類及彙整 |
| 86 | `IMG_7576.PNG` | Context、Skill 與記憶 | 已歸類及彙整 |
| 87 | `IMG_7580.PNG` | 工作交接與決策紀錄 | 已歸類及彙整 |
| 88 | `IMG_7581.PNG` | 工作交接與決策紀錄 | 已歸類及彙整 |
| 89 | `IMG_7582.PNG` | 工作交接與決策紀錄 | 已歸類及彙整 |
| 90 | `IMG_7583.PNG` | 工作交接與決策紀錄 | 已歸類及彙整 |
| 91 | `IMG_7584.PNG` | 工作交接與決策紀錄 | 已歸類及彙整 |
| 92 | `IMG_7585.PNG` | 工作交接與決策紀錄 | 已歸類及彙整 |
| 93 | `IMG_7586.PNG` | 工作交接與決策紀錄 | 已歸類及彙整 |
| 94 | `IMG_7587.PNG` | 工作交接與決策紀錄 | 已歸類及彙整 |
| 95 | `IMG_7588.PNG` | 工作交接與決策紀錄 | 已歸類及彙整 |
| 96 | `IMG_7589.PNG` | 工作交接與決策紀錄 | 已歸類及彙整 |
| 97 | `IMG_7593.PNG` | Context、Skill 與記憶 | 已歸類及彙整 |
| 98 | `IMG_7596.PNG` | Agent 工作環境與 Harness | 已歸類及彙整 |
| 99 | `IMG_7599.PNG` | 個人知識庫與檢索 | 已歸類及彙整 |
| 100 | `IMG_7600.PNG` | 個人知識庫與檢索 | 已歸類及彙整 |
| 101 | `IMG_7601.PNG` | 內容與影音製作 | 已歸類及彙整 |
| 102 | `IMG_7604.JPG` | Agent 工作環境與 Harness | 已歸類及彙整 |
| 103 | `IMG_7608.PNG` | Agent 工作環境與 Harness | 已歸類及彙整 |
| 104 | `IMG_7630拷貝.PNG` | 內容與影音製作 | 已歸類及彙整 |
| 105 | `IMG_7631.PNG` | 內容與影音製作 | 已歸類及彙整 |
| 106 | `IMG_7635.PNG` | Agent 工作環境與 Harness | 已歸類及彙整 |
| 107 | `IMG_7636.PNG` | 工作與其他素材 | 公開範圍待核 |
| 108 | `IMG_7637.PNG` | Agent 工作環境與 Harness | 已歸類及彙整 |
| 109 | `IMG_7639.PNG` | 個人知識庫與檢索 | 已歸類及彙整 |
| 110 | `IMG_7643.PNG` | Context、Skill 與記憶 | 已歸類及彙整 |
| 111 | `IMG_7644.PNG` | 內容與影音製作 | 已歸類及彙整 |
| 112 | `IMG_7645.PNG` | 內容與影音製作 | 已歸類及彙整 |
| 113 | `IMG_7652.PNG` | 安全、金鑰與執行隔離 | 已歸類及彙整 |
| 114 | `IMG_7673.PNG` | 課程、認證與活動 | 已歸類及彙整 |
| 115 | `IMG_7682.PNG` | 內容與影音製作 | 已歸類及彙整 |
| 116 | `IMG_7685.PNG` | 內容與影音製作 | 已歸類及彙整 |
| 117 | `IMG_7689.PNG` | Agent 工作環境與 Harness | 已歸類及彙整 |
| 118 | `IMG_7691.PNG` | Agent 工作環境與 Harness | 已歸類及彙整 |
| 119 | `IMG_7692.PNG` | API、雲端與部署 | 已歸類及彙整 |
| 120 | `IMG_7693.PNG` | API、雲端與部署 | 已歸類及彙整 |
| 121 | `IMG_7699.PNG` | 工作與其他素材 | 公開範圍待核 |
| 122 | `IMG_7704.PNG` | 個人知識庫與檢索 | 已歸類及彙整 |
| 123 | `IMG_7705.PNG` | 課程、認證與活動 | 已歸類及彙整 |
| 124 | `IMG_7995.PNG` | API、雲端與部署 | 已歸類及彙整 |
| 125 | `IMG_7996.PNG` | API、雲端與部署 | 已歸類及彙整 |
| 126 | `IMG_8008.HEIC` | SQL、分析、BI 與統計 | 細字待核 |
| 127 | `IMG_8029.PNG` | SQL、分析、BI 與統計 | 已歸類及彙整 |
| 128 | `IMG_8030.PNG` | SQL、分析、BI 與統計 | 已歸類及彙整 |
| 129 | `IMG_8048.PNG` | Agent 工作環境與 Harness | 已歸類及彙整 |
| 130 | `IMG_8267.PNG` | Context、Skill 與記憶 | 已歸類及彙整 |
| 131 | `IMG_8458.PNG` | API、雲端與部署 | 已歸類及彙整 |
| 132 | `IMG_8525.JPG` | 工作流程與團隊採用 | 已歸類及彙整 |
| 133 | `IMG_8657.PNG` | Agent 工作環境與 Harness | 已歸類及彙整 |
| 134 | `IMG_8756.PNG` | Agent 工作環境與 Harness | 已歸類及彙整 |
| 135 | `IMG_8767.PNG` | SQL、分析、BI 與統計 | 已歸類及彙整 |
| 136 | `IMG_8783.PNG` | SQL、分析、BI 與統計 | 已歸類及彙整 |
| 137 | `IMG_8828.PNG` | Agent 工作環境與 Harness | 已歸類及彙整 |
| 138 | `IMG_8998.PNG` | Agent 工作環境與 Harness | 已歸類及彙整 |
| 139 | `IMG_9006.PNG` | Agent 工作環境與 Harness | 已歸類及彙整 |
| 140 | `IMG_9010.PNG` | 程式庫索引、Git 與驗收 | 已歸類及彙整 |
| 141 | `IMG_9011.PNG` | 程式庫索引、Git 與驗收 | 已歸類及彙整 |
| 142 | `IMG_9012.PNG` | 程式庫索引、Git 與驗收 | 已歸類及彙整 |
| 143 | `IMG_9013.PNG` | 程式庫索引、Git 與驗收 | 已歸類及彙整 |
| 144 | `IMG_9014.PNG` | Agent 工作環境與 Harness | 已歸類及彙整 |
| 145 | `IMG_9015.PNG` | 安全、金鑰與執行隔離 | 已歸類及彙整 |
| 146 | `IMG_9016.PNG` | 安全、金鑰與執行隔離 | 已歸類及彙整 |
| 147 | `IMG_9017.PNG` | 安全、金鑰與執行隔離 | 已歸類及彙整 |
| 148 | `IMG_9019.JPG` | 程式庫索引、Git 與驗收 | 已歸類及彙整 |
| 149 | `IMG_9020.JPG` | 程式庫索引、Git 與驗收 | 已歸類及彙整 |
| 150 | `IMG_9021.JPG` | 程式庫索引、Git 與驗收 | 已歸類及彙整 |
| 151 | `IMG_9100.PNG` | 工作流程與團隊採用 | 已歸類及彙整 |
| 152 | `IMG_9101.PNG` | 工作流程與團隊採用 | 已歸類及彙整 |
| 153 | `IMG_9961.JPG` | 程式庫索引、Git 與驗收 | 已歸類及彙整 |
