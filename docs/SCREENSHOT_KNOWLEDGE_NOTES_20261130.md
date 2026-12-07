# 知識整理截圖｜2026-11-30

將「知識整理」153 張歸入 12 個主題，合併連續截圖的觀點。來源以使用者提供的截圖為主，社群經驗只作參考，版本、活動、成效與產品細節需另核。本文收錄可辨識的知識摘要與逐圖回查，原圖仍保留供後續驗收。

截至 2026-12-06，知識整理 153/153、Repo 推薦 40/40、軟體與工具推薦 33/33，合計 226/226 張均已開圖。此次接續 #100–153 並補核 #1、#2、#33。本機原圖 SHA-256 與既有清單相符 226/226。逐圖記錄以畫面為來源，帳號是畫面署名；未見原文永久連結或明示轉載許可時，只保留自撰摘要。相同來源的連續畫面以列號互引，未獨立證實的案例只作可回查摘要。逐列處置可由本表判讀，有正式條目時以站內連結回查，其餘採自撰摘要或保留排除理由。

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

**整合位置與待核項目**　合併 SQL 討論串與統計課程經驗；第 126 號已從 HEIC 原圖辨認為咖啡書頁，排除於本主題。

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
| 1 | `Codex 圖像 2026年8月24日 下午01_54_54.png` | 程式庫索引、Git 與驗收 | **原圖已回看**。未署名 worktree 流程圖區分工作目錄、分支與 PR，依是否有未保存或待審變更決定保留；省略專案內部清單。 [官方來源](https://git-scm.com/docs/git-worktree)。 |
| 2 | `Codex 圖像 2026年8月29日 下午10_53_00.png` | 程式庫索引、Git 與驗收 | **原圖已回看**。建立 worktree 的介面圖區分程式碼起點與側欄父層，兩者可各自選定。與 #1 合讀，省略內部路徑及分支。 |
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
| 33 | `IMG_1257.PNG` | 寫作回饋與修訂 | **原圖已回看**。frede.richhh 建議保留人工修改草稿的差異，作為下一次改稿回饋；未展示儲存或訓練實作。 |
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
| 53 | `IMG_7382.PNG` | SQL、分析、BI 與統計 | **原圖已回看**：Threads 課程分享串的第一張；畫面指向 Analyst Builder 的 *Statistics for Data Professionals*。已查官方[課程頁](https://analystbuilder.com/courses/statistics-for-data-professionals)，可回查描述統計、分布、信賴區間、相關、離群值與抽樣誤差等單元。作者 handle 由續圖 #54 可見為 `yihuei.wu`；原貼文 permalink 與社群圖文授權未知。與 #54 合併為一筆 [Statistics for Data Professionals Resource](../data/resources/analystbuilder-statistics-for-data-professionals.json)；課程教材授權未見聲明，不複製教材。 |
| 54 | `IMG_7383.PNG` | SQL、分析、BI 與統計 | **原圖已回看（同一分享串）**：補充作者 `yihuei.wu` 的學習心得，提到完成第五門統計課程及喜歡程式與統計結合；這是作者自述，不作能力或成效證據。官方課程內容與授權缺口見 #53 及 [正式 Resource](../data/resources/analystbuilder-statistics-for-data-professionals.json)。貼文 permalink、貼文／截圖再利用授權未取得；與 #53 去重，不轉載原文或教材。 |
| 55 | `IMG_7402.PNG` | 內容與影音製作 | **原圖已回看**：Threads 帳號 `clementtang` 分享以 Muse Space 建置繁中優惠／送禮資訊彙整的個人做法，包含設定納入與排除類別、檢視結果數及資訊新鮮度。畫面未提供可核實的產品頁、完整提示或資料來源；作者所示結果不視為已驗證功能。原貼文 permalink、作者身分與再散布授權未確認；只保留上述自撰流程摘要，不公開商家清單或原提示。未找到足以建立正式產品 Resource 的可核實來源。 |
| 56 | `IMG_7403.JPG` | 安全、金鑰與執行隔離 | **原圖已回看**：私人分享／權限對話畫面含工作資訊及可識別的姓名、電子郵件與存取設定。為保護隱私，公開記錄只保留「含敏感分享權限資訊，內容排除」；不轉錄、摘要或公開任何識別資料、權限細節或原圖。來源是私人工作畫面，作者／再利用授權不適用於公開；沒有建立 Resource。 |
| 57 | `IMG_7420.PNG` | 安全、金鑰與執行隔離 | **原圖已回看**：Threads 帳號 `perkin0909` 聲稱 ChatGPT Desktop 會把私人 SSH 金鑰送到遠端機器，讓 Agent 存取私人 GitHub。此為未證實的社群說法，不能當作產品行為事實。OpenAI [Work 與 Codex 說明](https://help.openai.com/en/articles/20001275-chatgpt-work-and-codex)及[Codex Cloud 說明](https://help.openai.com/en/articles/20001545-using-codex-cloud)區分本機資料存取與雲端工作環境，但未支持截圖對私鑰轉送的具體描述。原貼文 permalink／再散布授權未知；只留自撰查核結論，重用既有安全與 Harness Concepts，不新增產品條目。 |
| 58 | `IMG_7442.JPG` | 工作交接與決策紀錄 | **原圖已回看**：Project Hub 流程示意，串起任務、Hub／AI 工作副本、正式版本及發布／核准步驟。圖像看來是自製流程圖，但無法確認其中是否含第三方素材；未轉載原圖。與既有 [Project Hub Resource](../data/resources/kieiken-project-hub.json) 完全去重，該條目保留可回查的文字說明；圖中超出正式條目範圍的個人工作流不另作產品事實。 |
| 59 | `IMG_7454.PNG` | 安全、金鑰與執行隔離 | **原圖已回看**：Threads 帳號 `luijunyi3517` 分享 Synology NAS 安全建議第一部分，重點為先建立並測試替代管理員再停用預設 admin、啟用 MFA、限制遠端暴露並使用防火牆。已對照 Synology [官方 NAS 安全指南](https://kb.synology.com/en-us/DSM/tutorial/How_to_add_extra_security_to_your_Synology_NAS)；以官方目前文件為準，不複製圖中網路／IP 細節。與 #60 合併建立 [Synology NAS Security Resource](../data/resources/synology-nas-security-guide.json)。原貼文 permalink 與貼文／圖卡授權未知，僅用自撰摘要。 |
| 60 | `IMG_7455.PNG` | 安全、金鑰與執行隔離 | **原圖已回看（同一安全建議串）**：續列 DSM 帳戶保護、自動封鎖、更新及備份等安全層次；具體設定須依官方文件與 NAS 型號核對。已查 Synology [官方安全指南](https://kb.synology.com/en-us/DSM/tutorial/How_to_add_extra_security_to_your_Synology_NAS)，不採用或轉錄截圖中的精確網路範圍。與 #59 去重，共用 [正式 Resource](../data/resources/synology-nas-security-guide.json)；社群作者／貼文授權缺口見 #59。 |
| 61 | `IMG_7477.jpg` | 工作與其他素材 | **原圖已回看**：私人訊息含可識別個人、雇用系統與家庭資訊的敏感主張。為保護當事人，只記錄「私人訊息含個資／工作資訊，排除公開」；不記人名、郵件、家庭細節、系統查詢內容或未經驗證的安全說法。來源與授權未知，不建立公開 Resource；原文只留本機受保護備份。 |
| 62 | `IMG_7480.PNG` | Context、Skill 與記憶 | **原圖已回看**：Threads 帳號 `hao0321_studio` 提出以 Claude 規劃、Codex 執行、Claude 整合驗收並持續處理技術債的協作分工。這是個人建議，沒有對照測試或相容性證據；只保留角色分工與整合驗收的自撰摘要。原貼文連結／再散布授權未知；去重連結既有 [Agent Runtime & Harness](../data/concepts/agent-runtime-harness.json)，不新增同義 Concept。 |
| 63 | `IMG_7481.PNG` | 個人知識庫與檢索 | **原圖已回看**：Threads 帳號 `mocoo.lee` 介紹第二大腦檔案整理影片，主題依 PARA 分成 Projects、Areas、Resources、Archives。已對照 Tiago Forte 的[官方 PARA 說明](https://fortelabs.com/blog/para/)。原貼文連結／圖文授權未知；#63–70 是同一方法的連續畫面，合併建立 [CODE 與 PARA Resource](../data/resources/tiago-forte-code-para-methods.json)，只引用官方文章、不複製書籍或影片。 |
| 64 | `IMG_7482.PNG` | 個人知識庫與檢索 | **原圖已回看（同一影片）**：畫面標示 Tiago Forte 的《打造第二大腦》，作為 PARA／CODE 方法的來源線索；沒有轉載書頁或影片內容。作者方法已用 Tiago Forte [官方 PARA 頁](https://fortelabs.com/blog/para/)及[官方 CODE 文章](https://fortelabs.com/blog/why-the-most-successful-people-sharpen-their-memory-power-cnbc-oped/)核對。與 #63、#65–70 合併於 [正式 Resource](../data/resources/tiago-forte-code-para-methods.json)；社群作者與再利用授權未知。 |
| 65 | `IMG_7483.PNG` | 個人知識庫與檢索 | **原圖已回看（同一影片）**：示範用 Project、Area、Resource、Archive 四類判斷新資訊的歸屬。官方 PARA 方法支持這四類名稱；本摘要自撰，未把影片演示視為唯一適用分類法。與 #63–64、#66–70 去重，詳見 [CODE 與 PARA Resource](../data/resources/tiago-forte-code-para-methods.json)。原 Threads permalink 與影像授權未知，不重製影片畫面。 |
| 66 | `IMG_7484.PNG` | 個人知識庫與檢索 | **原圖已回看（同一影片）**：列出 CODE 的 Capture、Organize、Distill、Express 四步。已對照 Tiago Forte [官方 CODE 說明](https://fortelabs.com/blog/why-the-most-successful-people-sharpen-their-memory-power-cnbc-oped/)；這是方法名稱與簡述，不複製課程、書籍或影片文字。與 #63–65、#67–70 合併於 [正式 Resource](../data/resources/tiago-forte-code-para-methods.json)；原社群貼文授權未知。 |
| 67 | `IMG_7485.PNG` | 個人知識庫與檢索 | **原圖已回看（同一影片）**：延伸整理時遇到不適用分類的項目可先存檔，避免為分類而過度思考。這是影片中的工作建議，不是已驗證的通用規則；保存原意的自撰摘要。對照 #63 的 [PARA 官方來源](https://fortelabs.com/blog/para/)，與 #63–66、#68–70 去重，共用 [正式 Resource](../data/resources/tiago-forte-code-para-methods.json)。作者／再利用授權未知。 |
| 68 | `IMG_7486.PNG` | 個人知識庫與檢索 | **原圖已回看（同一影片）**：建議把桌面檔案移入 Archive，以清空工作桌面並保留可回找的材料；此為該影片的個人操作示例，不代表要刪除來源或清空備份。與 #63–67、#69–70 合併於 [CODE 與 PARA Resource](../data/resources/tiago-forte-code-para-methods.json)。方法名以官方 PARA 頁核對；原影片／貼文授權未知，沒有複製畫面。 |
| 69 | `IMG_7487.PNG` | 個人知識庫與檢索 | **原圖已回看（同一影片）**：再次顯示 CODE 流程，與 #66 為同一方法的重複畫面；保留逐圖對照但不另建內容或 Resource。採自撰摘要並連結 [Tiago Forte 官方 CODE 說明](https://fortelabs.com/blog/why-the-most-successful-people-sharpen-their-memory-power-cnbc-oped/)及[正式 Resource](../data/resources/tiago-forte-code-para-methods.json)。社群來源及圖像再利用授權未知。 |
| 70 | `IMG_7488.PNG` | 個人知識庫與檢索 | **原圖已回看（同一影片結尾）**：補充以 PARA 分類資料的影片示例，與 #63–69 合併為一筆方法索引。四類與 CODE 四步均已對照官方文章，細節見 [CODE 與 PARA Resource](../data/resources/tiago-forte-code-para-methods.json)。原 Threads permalink 與影片／截圖授權未取得；未轉載影像、逐字稿或書籍段落。 |
| 71 | `IMG_7489.PNG` | Agent 工作環境與 Harness | **原圖已回看**：畫面截取 AVENTUS（可見名稱，handle 不完整）的模型分工主張，提到以 Fable 作規劃者、Opus 作執行者及 `/model`／`/advisor` 指令。與 #73 都談模型角色分工，但原始貼文連結不足以判斷是否同一貼文；分別保留逐圖紀錄，不另建 Resource。官方 Anthropic 文件可回查一般子代理概念，未支持圖中精確指令與模型對應。貼文／截圖授權未知，摘要自撰。 |
| 72 | `IMG_7495.PNG` | Context、Skill 與記憶 | **原圖已回看**：Threads 帳號 `peter_career_hack` 主張將重複工作整理成 Skill、反覆迭代後再協調多個 Skill。畫面中的自動化比例屬作者自述，未驗證且不採為成效數字。原貼文 permalink／再散布授權未知；自撰摘要重用 [Agent Runtime & Harness](../data/concepts/agent-runtime-harness.json) 的測試與編排概念，不複製原文。 |
| 73 | `IMG_7497.PNG` | Agent 工作環境與 Harness | **原圖已回看**：X 驗證帳號 AVENTUS（完整 handle 僅部分可見）分享 Fable 5.2 規劃者、Opus 5.5 工作者的 Claude Code 設定，包含 `/model fable`、`.claude/agents/worker.md` 的 `model: opus` 及任務分派提示。模型名稱、指令與版本尚無官方文件佐證，全部標記為未核實，不作可執行指引。原貼文網址／圖文授權未知；只摘要其「規劃與執行分工」概念，連結既有 [Agent Runtime & Harness](../data/concepts/agent-runtime-harness.json)，不新增工具或能力條目。 |
| 74 | `IMG_7512.PNG` | 工作流程與團隊採用 | **原圖已回看**：Threads 帳號 `homuchen.build.ai` 自述以 Claude Code 建立個人台股監看程式：定期讀 watchlist 條件、取得報價、檢查條件並經 Telegram 通知，另提醒其 FinMind 即時資料方案限制。這是個人案例，程式、資料方案現況與結果未獨立驗證；不提供交易建議，不公開投資標的或績效。連結僅顯示截斷的 `homuchen.com/posts...`，原貼文與截圖授權未知。留存自撰架構摘要，重用既有 Agent/Harness Concept，不新增 Resource。 |
| 75 | `IMG_7525.PNG` | 內容與影音製作 | **原圖已回看**：帳號 `ai.lanrenbao` 分享 AI 內容製作與商業化經驗；圖中文字含創作者自行陳述的成長／收入主張，沒有可供獨立核對的資料。本列不公開或重述數字，只留下「個人內容自動化與推廣案例，成效未驗證」作為查核索引。原貼文 permalink、作者身分及再散布授權未知；不新增 Resource，不轉載圖卡或原文。 |
| 76 | `IMG_7526.PNG` | Agent 工作環境與 Harness | **原圖已回看**：Threads 動態中 `hsu_wenyen` 描述 Claude Code `/advisor fable` 指令及特定版本的顧問／執行模型分工。官方 Anthropic 文件可支持一般子代理協作概念，未支持截圖所示精確指令或 2.1.321+ 相容性；標為未核實且版本敏感，不提供安裝／使用指引。原貼文 permalink 與授權未知；概念去重連結既有 [Agent Runtime & Harness](../data/concepts/agent-runtime-harness.json)，不建立同義 Resource。 |
| 77 | `IMG_7548.PNG` | 內容與影音製作 | **原圖已回看**：Threads 帳號 `ai5h6ly.k.126` 分享數個自行製作的產品與推廣經驗。時間、成長、合作及觸及等數字皆屬作者自述，沒有獨立證據；不把它們轉寫為可驗證成果。原貼文連結及再利用授權未知；只保留「個人產品探索與推廣案例」的自撰摘要，不公開截圖或原文，不新增 Resource。 |
| 78 | `IMG_7549.PNG` | Agent 工作環境與 Harness | **原圖已回看**：Threads 帳號 `ci.fullstack` 分享 Google Cloud Tech 的 *AI Harness Crash Course*。已查[官方影片頁](https://www.youtube.com/watch?v=2C_CefSQEAQ)，可回查 context／state／memory、tools／execution、runtime／security／privacy／approval 與 evaluation 等主題。與 #82 的同一影片／討論去重，建立一筆 [Google AI Harness Crash Course Resource](../data/resources/google-cloud-ai-harness-crash-course.json)。原 Threads permalink／貼文授權未知；影片維持官方連結，不複製縮圖或逐字稿。 |
| 79 | `IMG_7551.JPG` | 安全、金鑰與執行隔離 | **原圖已回看**：未署名的 2FA 資安資訊圖比較硬體金鑰、Passkey、密碼管理器搭配 TOTP、驗證器、電子郵件及 SMS 等方式。作者、原始來源與授權均看不出；不複製圖卡或沿用其絕對名次。改以自撰說明指出認證方式有不同安全與可用性取捨，帳號風險也受復原流程影響；對照 [FIDO Alliance 官方 Passkeys 說明](https://fidoalliance.org/passkeys/)並建立 [Passkeys Reference Resource](../data/resources/fido-alliance-passkeys-reference.json)。與 #80 合併查核。 |
| 80 | `IMG_7552.JPG` | 安全、金鑰與執行隔離 | **原圖已回看（同一張未署名資訊圖的續頁）**：補充帳號保護優先次序與不同 2FA 方式的比較；原圖沒有可驗證作者、來源或再利用授權，不引用其名次作一般安全結論。FIDO 官方頁只用來核對 Passkey 的 phishing-resistant 設計及裝置綁定／同步的取捨，不代表涵蓋所有 MFA 方法。與 #79 去重，共用 [FIDO Passkeys Resource](../data/resources/fido-alliance-passkeys-reference.json)，不轉載原圖。 |
| 81 | `IMG_7560.PNG` | 課程、認證與活動 | **原圖已回看**：Threads 帳號 `yingwei.pao` 推薦臺大科學表達工作坊「駕馭 AI：學術寫作實務」。臺大演講網[官方活動索引](https://speech.ntu.edu.tw/ntuspeech/)列出江介維講者及相關場次，說明以 AI 協助學術寫作、評估並修訂生成文字，同時保留作者判斷。沒有取回精確影片直連或逐字稿；建立 [NTU Academic Writing with AI Resource](../data/resources/ntu-academic-writing-with-ai-workshop.json)，只連官方索引，不複製影音／教材。原貼文 permalink／授權未知。 |
| 82 | `IMG_7561.PNG` | Agent 工作環境與 Harness | **原圖已回看（同一 Google 影片分享串）**：`ci.fullstack` 的續圖與 #78 指向同一官方 *AI Harness Crash Course*，沒有新增獨立來源或內容；依影片頁保留自撰課程摘要，連結 [正式 Resource](../data/resources/google-cloud-ai-harness-crash-course.json)。Threads permalink／作者貼文授權仍未知；兩張合併一筆，不轉載縮圖、貼文文字或逐字稿。 |
| 83 | `IMG_7564.PNG` | Agent 工作環境與 Harness | **原圖已回看**：面試題截圖詢問如何用 LLM API 設計 Agent；回答提議先用 ReAct 處理任務，再找出重複工作、抽成 Skill／工具、以 function calling 包裝並反覆測試。這是未署名的個人解題建議，沒有可核對的原文連結或實作證據，不視為唯一架構。只保留自撰摘要並對照既有 [Agent Runtime & Harness](../data/concepts/agent-runtime-harness.json)；作者與授權未知，不新增 Resource。 |
| 84 | `IMG_7565.PNG` | Context、Skill 與記憶 | **原圖已回看**：社群討論中可見留言帳號 `che.pen` 提到 Skill 應用黃金測例與預期答案比對版本，財務類輸出另由人覆核。這是實務建議，未提供測試集或成效數據；不宣稱可保證準確。原貼文作者、permalink 與再散布授權未確認；自撰整理連結既有 [Agent Runtime & Harness](../data/concepts/agent-runtime-harness.json)，不新增重複條目。 |
| 85 | `IMG_7574.PNG` | Agent 工作環境與 Harness | **原圖已回看**：Threads 貼文提出由一個主 Agent 建立／管理多個角色 Agent，以維持職責與人格一致，並用 HR 作比喻。作者帳號與原始貼文連結在截圖中不可辨識，沒有實作或評估證據；只作社群構想留存，不宣稱產品已具備該功能。再利用授權未知；自撰摘要對照既有 [Agent Runtime & Harness](../data/concepts/agent-runtime-harness.json)，不建立同義 Concept。 |
| 86 | `IMG_7576.PNG` | Context、Skill 與記憶 | **原圖已回看**：Threads 帳號 `wei_yu_0414` 自述用 Claude 與 GitHub 開源 Skills 製作影片並獲得收入。此為個人案例且沒有獨立因果證據；不公開其收入數字，也不據此推薦特定開源專案。原貼文 permalink／授權未知；只保留「以 Skill 輔助影片製作的個人經驗，成效未驗證」作查核摘要，不新增 Resource。 |
| 87 | `IMG_7580.PNG` | 工作交接與決策紀錄 | **原圖已回看**：Threads 討論串作者 `kaicheng.chang` 說明長對話會受早期錯誤決策污染；建議規格書之外另記 ADR，逐項記錄改了什麼、原因與放棄的方案。作者表示若 AI 解釋不出合理決策原因，就應保存狀態並以乾淨規格和決策紀錄重新開始。這是作者實務建議，原貼文 permalink／再利用授權未知；#87–93 合併作一組自撰摘要，重用 [Agent Runtime & Harness](../data/concepts/agent-runtime-harness.json) 與 [Progressive Context Recall](../data/concepts/progressive-context-recall.json)。 |
| 88 | `IMG_7581.PNG` | 工作交接與決策紀錄 | **原圖已回看（同一討論串）**：作者補充規格 Markdown 與 ADR 作為上下文護欄；每完成一個功能，要求 AI 記錄變更、決策理由及放棄的方案。畫面中的特定輪數是作者經驗法則，不能當通用門檻。來源／授權缺口見 #87；與 #87、#89–93 去重，不複製原文。 |
| 89 | `IMG_7582.PNG` | 工作交接與決策紀錄 | **原圖已回看（同一討論串）**：示範雙向護欄工作法：起始以兩份 Markdown 規格固定 UI／UX 與資料結構，執行階段按規格修改，每版更新 ADR；作者提出對話超過五輪或 AI 說不出修改理由時清空上下文重開。這個「五輪」是作者個人門檻，未經測試，不能泛化。原貼文 permalink／授權未知；與 #87–88、#90–93 合併去重。 |
| 90 | `IMG_7583.PNG` | 工作交接與決策紀錄 | **原圖已回看（同一討論串留言）**：作者回覆建議跨功能時開新 Session 隔離前後文，避免不同功能決策互相干擾；其他留言提及上下文壓縮。這些是社群經驗，未比較工具行為或品質；不宣稱每個功能都必須開新 Session。來源／授權見 #87，連結既有 Context Recall 與 Harness Concepts。 |
| 91 | `IMG_7584.PNG` | 工作交接與決策紀錄 | **原圖已回看（同一討論串留言）**：留言提出用經過測試的程式碼作強制接管，限制上下文、固定 Schema、驗證輸出、失敗單步重試，並避免授予非必要權限；作者補充 LLM 不應直接掌握控制權。這是安全設計觀點，並非本圖證明的產品功能或已驗證架構。原貼文授權未知；自撰摘要重用 [Agent Runtime & Harness](../data/concepts/agent-runtime-harness.json)，不複製留言。 |
| 92 | `IMG_7585.PNG` | 工作交接與決策紀錄 | **原圖已回看（同一討論串續圖）**：回覆討論系統提示、外部規劃文件與最大上下文限制如何配合自動壓縮，並主張設計時保留決策邊界，而非只做表面摘要。各 Host 的自動壓縮行為未核實；不將其描述為通用功能。來源／授權見 #87；與 #87–91、#93 去重。 |
| 93 | `IMG_7586.PNG` | 工作交接與決策紀錄 | **原圖已回看（同一討論串結尾）**：作者將此作法稱為把 Stateless 對話轉成 Stateful 專案管理，並討論以 System Prompt、外部規劃檔與上下文壓縮持續保存狀態；留言另問不同開發工具的實際表現。這是社群討論，未跨 Host 實測；不宣稱自動壓縮已普遍支援。保留自撰摘要，重用既有 [Agent Runtime & Harness](../data/concepts/agent-runtime-harness.json)，不複製原文；permalink／授權未知。 |
| 94 | `IMG_7587.PNG` | 工作交接與決策紀錄 | **原圖已回看**：Threads 留言串中，`feng152112` 建議任務完成後同步更新訊息與開發日誌；作者 `kaicheng.chang` 說明以任務結尾更新進度和日誌，讓新 Session 從外部狀態接續，並詢問如何精簡紀錄以控制 Context。這是個人工作經驗，未驗證跨 Host 或 Token 成效。畫面可見帳號但原貼文 permalink 未見；社群貼文／截圖再利用授權未知。與 #87–93 去重，重用既有 [Agent Runtime & Harness](../data/concepts/agent-runtime-harness.json) 及 [Progressive Context Recall](../data/concepts/progressive-context-recall.json)；只留自撰摘要，不轉錄原文。 |
| 95 | `IMG_7588.PNG` | 工作交接與決策紀錄 | **原圖已回看（同一討論串）**：`eric_rookie_ceo` 認為 PRD、SDD、ADR 能留存已完成事項、決策原因、回退理由及下一步，並指出長對話可能使 Session 混入錯誤上下文；`kaicheng.chang` 回覆以檔案中的 SSOT 作為專案狀態依據。這是社群觀點，不代表所有團隊都應採同一文件格式，也未驗證其效果。原貼文 permalink／再利用授權未知；與 #87–94 去重，連結既有 [Agent Runtime & Harness](../data/concepts/agent-runtime-harness.json)，不另建同義條目。 |
| 96 | `IMG_7589.PNG` | 工作交接與決策紀錄 | **原圖已回看（同一討論延伸）**：留言詢問把決策寫進 commit 是否足夠，另一留言只可辨識到跨裝置同步開發過程的個人經驗，畫面文字在句中截斷；`vanessachan20261001` 提到用 ADR 留決策理由並分享 AIToolMart。已查閱 [AIToolMart 官方首頁](https://aitoolmart.net/)及[服務條款](https://aitoolmart.net/terms.html)：網站自述提供 AI 工具目錄、分類與搜尋；條款表示資料整理自公開資訊且可能不完整或過時，應以各工具官方頁為準。已新增 [AIToolMart Resource](../data/resources/aitoolmart-ai-tools-directory.json) 作候選工具索引，不作品質背書；未測試登入／搜尋。Threads 原貼文 permalink 未見、可見推薦者與原串作者關係不明，貼文／截圖授權未知；只留自撰摘要，不轉載社群原文或網站內容，並與 #87–95 去重。 |
| 97 | `IMG_7593.PNG` | Context、Skill 與記憶 | **原圖已回看**：Threads 帳號 `good_job_ai` 提議回看近期對話與工作材料，把重複且每次都需重新解釋的任務列為 Skill 候選，把步驟固定、每次相同的任務列為程式／腳本候選；再記錄用途、頻率、原因和下一步，先挑最有價值的一項。這是社群整理方法，未提供可重現的判定門檻或 Skill 實作。畫面建議把近期聊天及工作資料貼入模型，未說明機密、個資或公司資料的處理邊界；不得據此外送未授權資料。原 Threads permalink／貼文和截圖授權未知；與既有 [Agent Runtime & Harness](../data/concepts/agent-runtime-harness.json) 的固定流程／動態任務區分相連，不另建 Skill 或 Resource，只留自撰摘要。 |
| 98 | `IMG_7596.PNG` | 內容創作與影片 | **原圖已回看**：Threads 留言 `bugei.design` 描述以 Claude Desktop 的 Code 介面處理影片：挑選影片資料夾、說明片段／長度／節奏／字幕，先看腳本大綱再決定剪輯，完成後以回饋迭代。官方 [Claude Code 方案說明](https://support.claude.com/en/articles/11145838-use-claude-code-with-your-pro-max-or-ultra-plan)及[桌面入門文件](https://support.claude.com/en/articles/14552382-your-first-day-in-claude-code)核實付費方案可用 Code tab、Pro 目前含 Claude Code；但官方將其描述為 coding tool，截圖未指明剪輯器、媒體工具或可驗證操作，不能據此宣稱 Claude 原生具備剪片功能。重用既有 [Claude Code 動畫 Reels Workflow](../data/workflows/claude-code-animation-reels-production-workflow.json)，不另建同義 Workflow；原貼文 permalink／再利用授權未知，未複製原文或截圖。方案內容可能變更。 |
| 99 | `IMG_7599.PNG` | 資料、搜尋與企業 Agent | **原圖已回看**：Threads 貼文 `allisonbibi` 詢問公司 AI 比賽點子；留言帳號 `vibeaico.tw` 提出以文件 chunking／embedding 建內部 RAG、用 Azure AI Search hybrid search 檢索，再由 Microsoft Foundry Agent Service 透過工具連接內部系統，並加上來源引用與人工核對準確度／權限。這是泛用建議，沒有該公司的資料、權限模型、成本或實測，不構成已驗證的企業方案。Microsoft 官方文件分別支持 [Azure AI Search hybrid search](https://learn.microsoft.com/en-us/azure/search/vector-search-overview)、[Foundry IQ 的 Agent grounding](https://learn.microsoft.com/en-us/azure/foundry/agents/how-to/tools/ai-search)、[MCP 連線](https://learn.microsoft.com/en-us/azure/foundry/agents/how-to/tools/model-context-protocol)及[Function calling](https://learn.microsoft.com/en-us/azure/foundry/agents/how-to/tools/function-calling)的存在；Function calling 與 MCP 是不同工具接法，實際權限、引用與資料隔離仍需按環境設計。原 Threads permalink／授權未知，只留自撰摘要，重用既有 [Retrieval-Grounded Knowledge Layer](../data/concepts/retrieval-grounded-knowledge-layer.json) 與 [Agent Runtime & Harness](../data/concepts/agent-runtime-harness.json)，不另建 Concept 或 Resource。 |
| 100 | `IMG_7600.PNG` | Notion 專案索引與 NAS 檔案 | **原圖已回看**。Threads 留言者 `andesnice` 建議用 Notion 追蹤進度，將客戶／專案檔案留在 NAS，在索引記錄資料夾名稱或網址。[Notion 官方欄位文件](https://www.notion.com/help/database-properties)可核對 Status 與 URL 的用途。畫面未展示可用的 NAS 連結、存取權限或 Agent 串接實作。以帳號及 Notion／NAS 組合查站內 Resource 未見同案，保留為工作方法摘要。原留言永久連結與轉載授權未確認。 |
| 101 | `IMG_7601.PNG` | 內容與影音製作 | **原圖已回看**。ivan_novxxi 自述把剪輯、網站維護與廣告分析放進一人行銷流程；與 #98 同談剪輯，但本圖多了投放與網站搬遷，省下的人力未量測。 |
| 102 | `IMG_7604.JPG` | Agent 工作環境與 Harness | **原圖已回看**。無署名權責圖把工程派工、獨立測試、權限審查與稽核拆開，以 Git、CI、工單留痕。可把派工、驗收與放行交給不同角色，讓每步有可查紀錄；屬無法定位原始來源的設計示意。參照既有 [Agent Runtime & Harness](../data/concepts/agent-runtime-harness.json)。 |
| 103 | `IMG_7608.PNG` | Agent 工作環境與 Harness | **原圖已回看**。howtowen 描述旅館每日彙整網站流量、房價及社群報告，最後由人決策；亦提到覆核造成決策疲勞。 |
| 104 | `IMG_7630拷貝.PNG` | 內容與影音製作 | **原圖已回看**。社群整理者將 Lauren Tan 的演講與文章編成含時間戳的 PDF，再整理成驗證 Skill；已比對整理者公開文章；未取得圖文再利用授權。 [來源對照](https://cablate.com/articles/lauren-tan-ai-trust-pdf/)。 |
| 105 | `IMG_7631.PNG` | 內容與影音製作 | **原圖已回看**。vinterchang 與 wizerd.bache 討論透過外部工具生圖與直接產生 SVG；未展示實作或可核實的配額。 |
| 106 | `IMG_7635.PNG` | Agent 工作環境與 Harness | **原圖已回看**。johnny850807 以 Plan、Truths、Delivery 分類 AI 產出；只有課程介紹與白板預覽，沒有評量或完整教材。 |
| 107 | `IMG_7636.PNG` | 工作與其他素材 | **原圖已回看**。針對真實服務的權限疑慮。僅留防守層面的分類：服務端應驗證請求者對物件的存取權。截圖不能證明漏洞成立，排除個案細節。 |
| 108 | `IMG_7637.PNG` | Agent 工作環境與 Harness | **原圖已回看**。未署名貼文描述將轉存文章寫入 Notion，交由 AI 篩選、整理 Skill 並回報每日結果；查證品質及測試環境未知。 |
| 109 | `IMG_7639.PNG` | 個人知識庫與檢索 | **原圖已回看**。ninacheng222 自述本機 Whisper 轉錄，以 Claude 或本機 Qwen 摘要再寫入 Notion，並人工覆核模型評分；整條流程仍有外部資料傳輸。 |
| 110 | `IMG_7643.PNG` | Context、Skill 與記憶 | **原圖已回看**。無署名圖文建議按最近失誤及自動檢查覆蓋度，把規則分為保留、升級為檢查或備存；盤點與修改分兩步。 |
| 111 | `IMG_7644.PNG` | 內容與影音製作 | **原圖已回看**。限時貼文列出演唱會錄影參數，使用 SDR、4K、60 fps、點測光與固定色溫。機型及現場光線未交代，與 #112 合併。 |
| 112 | `IMG_7645.PNG` | 內容與影音製作 | **原圖已回看**。續 #111，同張設定表下半列出白平衡、防手震、自動降幀與鏡頭切換等選項；僅作特定場景設定紀錄。 |
| 113 | `IMG_7652.PNG` | 安全、金鑰與執行隔離 | **原圖已回看**。無署名貼文提出 Agent 權限盤點練習，記錄資源、最低權限、核准與撤銷，再檢查自行擴權的可能；參照 OWASP GenAI 風險分類。 |
| 114 | `IMG_7673.PNG` | 課程、認證與活動 | **原圖已回看**。aiposthub 推薦 walkinglabs/learn-harness-engineering 入門課程，畫面含儲存庫卡片；星數為截圖當時資訊。 [上游專案](https://github.com/walkinglabs/learn-harness-engineering)（GitHub 授權欄位：MIT）。 |
| 115 | `IMG_7682.PNG` | 內容與影音製作 | **原圖已回看**。aiposthub 比較程式動畫製作選項，將數學視覺化、2D 動態、互動 3D 與材質渲染分配給不同工具；未提供可重現的成品專案。 |
| 116 | `IMG_7685.PNG` | 內容與影音製作 | **原圖已回看**。無署名貼文描述以盲評比較繁中改稿 Skill，保護客戶原句是具體評分條件；沿用站內 blader/humanizer，試題與樣本未公開。 [上游專案](https://github.com/blader/humanizer)（GitHub 授權欄位：MIT）。 對應[既有條目](../data/resources/blader-humanizer.json)。 |
| 117 | `IMG_7689.PNG` | Agent 工作環境與 Harness | **原圖已回看**。nitramsaint666 等討論先閱讀第三方 Skill、區分需教導的自製工具與既有工具。權限設定與安全效果未測。 |
| 118 | `IMG_7691.PNG` | Agent 工作環境與 Harness | **原圖已回看**。devork_bu 自述以 Claude Code 語音模式練習後端與基礎設施面試；未附題庫或評分紀錄。 |
| 119 | `IMG_7692.PNG` | API、雲端與部署 | **原圖已回看**。obenroute 分享 Oracle Cloud VM 作為聊天機器人主機的構想，留言另提節點用途；資源與取得時間屬個案。 |
| 120 | `IMG_7693.PNG` | API、雲端與部署 | **原圖已回看**。telecom_zhizhi 比較外接 SSD、iCloud 與換機的容量成本；只見截短的教材網址，價格與使用年限不作現況資料。 |
| 121 | `IMG_7699.PNG` | 排除收錄 | **原圖已回看**。隱私排除。原圖含可識別個資，排除公開收錄。 |
| 122 | `IMG_7704.PNG` | 個人知識庫與檢索 | **原圖已回看**。aiposthub 介紹家庭知識庫構想，由 NAS 儲存、迷你桌機運算，用於相片搜尋和文件問答；不同於 #100 的進度索引。 |
| 123 | `IMG_7705.PNG` | 課程、認證與活動 | **原圖已回看**。aiwithshin 分享報考 Claude Certified Architect – Foundations 的動機；個人經歷及發證日期無獨立證據。 [官方來源](https://anthropic-partners.skilljar.com/claude-certified-architect-foundations-certification)。 |
| 124 | `IMG_7995.PNG` | API、雲端與部署 | **原圖已回看**。Gemini 回答把記憶體頻寬、TPU 封裝與量化並列為效能因素；沒有附研究或測試條件，與 #125 合讀。 |
| 125 | `IMG_7996.PNG` | API、雲端與部署 | **原圖已回看**。續 #124，模型回答從垂直整合延伸至能耗和 RAG 成本，未提供比較基準；不採用節能百分比。 |
| 126 | `IMG_8008.HEIC` | 排除收錄 | **原圖已回看**。書頁實為義式咖啡萃取的流速與顏色觀察，與資料分析或 AI 無關。排除；書名及權利人未見於該頁。 |
| 127 | `IMG_8029.PNG` | SQL、分析、BI 與統計 | **原圖已回看**。gary.05cx 建議從一個能收資料的 Python 專案練習，再按需要加入 PostgreSQL、API、前端與容器；保留為學習路徑示例。 |
| 128 | `IMG_8030.PNG` | SQL、分析、BI 與統計 | **原圖已回看**。kemie.lin 分享 Gemini 上的 Python 練習教練，以提問引導解題；卡片僅顯示平台網域，無法定位具體教練。 |
| 129 | `IMG_8048.PNG` | Agent 工作環境與 Harness | **原圖已回看**。gazai.ai 將 Harness 分為指令、工具、Hooks、上下文、持久記憶與驗證；併入既有 Agent Runtime & Harness 主題。 [來源對照](../data/concepts/agent-runtime-harness.json)。 |
| 130 | `IMG_8267.PNG` | Context、Skill 與記憶 | **原圖已回看**。未署名 Claude 教學圖依任務狀態整理繼續、回退、清除、壓縮與子代理；圖腳指向 Anthropic 文章，圖卡作者未確認。 [官方來源](https://claude.com/resources/articles/using-claude-code-session-management-and-1m-context)。 |
| 131 | `IMG_8458.PNG` | API、雲端與部署 | **原圖已回看**。jason8607 等討論 Vercel、Supabase 及由代理協助部署，留言提醒維運預算；不採個人免費額度或交付金鑰的建議。 |
| 132 | `IMG_8525.JPG` | 工作流程與團隊採用 | **原圖已回看**。台北 Lenny’s Newsletter 聚會圖解由 Obsidian 整理需求，經原型、Playwright 驗證，必要時在 Figma 往返；圖為活動筆記。 |
| 133 | `IMG_8657.PNG` | Agent 工作環境與 Harness | **原圖已回看**。vin.ycl 描述 GTC 工作坊觀察，把資料、權限、監控與雲地分工列為企業 Agent 所需條件；就業預測屬個人判斷。 |
| 134 | `IMG_8756.PNG` | Agent 工作環境與 Harness | **原圖已回看**。pro_ai.news 轉述工程師工作法，包括先釐清目標、比較方案、確認 mockup、定義驗收；模型命名及指令來源未證實。 |
| 135 | `IMG_8767.PNG` | SQL、分析、BI 與統計 | **原圖已回看**。la_lin_land 描述先定義分析範圍、清理規則及預期輸出，再透過 MCP 查資料倉儲，用 Clarilayer 記錄指標與 SQL；未驗實際資料流。 |
| 136 | `IMG_8783.PNG` | SQL、分析、BI 與統計 | **原圖已回看**。Warren Dean 在 LinkedIn 示範 Power BI 工具提示以句子呈現指標與同儕差距；可辨認格式面板，正式推出時間未核。 [來源對照](https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-visual-tooltips)。 |
| 137 | `IMG_8828.PNG` | Agent 工作環境與 Harness | **原圖已回看**。無署名貼文區分長任務的完成條件、輪詢頻率與平行規模；僅留設計觀點，指令可用性視產品版本。 |
| 138 | `IMG_8998.PNG` | Agent 工作環境與 Harness | **原圖已回看**。memo.cubee 示意在 VS Code 串聯受眾分析、文案、旁白、配圖與 Notion 交付；未提供可執行設定。 |
| 139 | `IMG_9006.PNG` | Agent 工作環境與 Harness | **原圖已回看**。shinychang.tw 描述以 Astro、Cloudflare Pages、天氣與地圖來源生成離線行程頁，並以路線視覺化檢查錯誤；未見成品網址。 |
| 140 | `IMG_9010.PNG` | 程式庫索引、Git 與驗收 | **原圖已回看**。q_kangber 工程詞彙串第 1 頁，從前後端、API、語言與框架說明分工，並提醒後端驗證輸入；與 #141–143 合併。 |
| 141 | `IMG_9011.PNG` | 程式庫索引、Git 與驗收 | **原圖已回看**。同 #140 第 2 頁，介紹環境設定、開發測試與正式環境、部署、CI/CD 與回滾。 |
| 142 | `IMG_9012.PNG` | 程式庫索引、Git 與驗收 | **原圖已回看**。同 #140 第 3 頁，區分本機提交、遠端同步、分支、PR、rebase；PR 是否強制審查依專案設定。 |
| 143 | `IMG_9013.PNG` | 程式庫索引、Git 與驗收 | **原圖已回看**。同 #140 第 4 頁，補合併衝突、靜態分析、人工審查、重構與單元測試；與前頁重疊部分只計一次。 |
| 144 | `IMG_9014.PNG` | Agent 工作環境與 Harness | **原圖已回看**。oldliu.vibes 分享 PAPAYA 的 Hermes Agent 教學心得，重點是將常駐程序放雲端，再經通訊介面操作；未取得影片永久連結。 [上游專案](https://github.com/NousResearch/hermes-agent)（GitHub 授權欄位：MIT）。 |
| 145 | `IMG_9015.PNG` | 安全、金鑰與執行隔離 | **原圖已回看**。vincent.chanw 的 Docker Sandboxes 串首先區分模型與執行層，以 microVM 隔離代理工作；同串 #146–147。 |
| 146 | `IMG_9016.PNG` | 安全、金鑰與執行隔離 | **原圖已回看**。續 #145，描述主機端代理處理憑證及隔離 Docker daemon 的目的；隔離保證仍取決於實際設定。 [官方來源](https://docs.docker.com/ai/sandboxes/configuration/credentials)。 |
| 147 | `IMG_9017.PNG` | 安全、金鑰與執行隔離 | **原圖已回看**。續 #145–146，討論直接編輯工作樹與在隔離副本作業後審查差異；未在本機執行範例。 |
| 148 | `IMG_9019.JPG` | 程式庫索引、Git 與驗收 | **原圖已回看**。未署名圖卡以 CLAUDE.md 為關鍵檔案列出路徑與用途；與 #149–150 為同一索引教學系列。 |
| 149 | `IMG_9020.JPG` | 程式庫索引、Git 與驗收 | **原圖已回看**。續 #148，建議用領域註記標明檔案職責。圖中 @domain 是作者慣例。 |
| 150 | `IMG_9021.JPG` | 程式庫索引、Git 與驗收 | **原圖已回看**。續 #148–149，以資料庫索引比喻增加導覽資訊；改善定位速度的幅度未量測。 |
| 151 | `IMG_9100.PNG` | 工作流程與團隊採用 | **原圖已回看**。未署名活動筆記以會議工具與財務作業為例，談選題、效率與利害關係人溝通；成效數字僅屬轉述。 |
| 152 | `IMG_9101.PNG` | 工作流程與團隊採用 | **原圖已回看**。續 #151，顧問案例強調先理解現場問題、取得使用者信任，再估算方案價值；不留可識別客戶資訊。 |
| 153 | `IMG_9961.JPG` | 程式庫索引、Git 與驗收 | **原圖已回看**。小咖小教室圖卡以工作目錄、暫存區、本機與遠端倉庫比較 Git 指令；與 #140–143 同題，但此圖重在操作位置。 |
