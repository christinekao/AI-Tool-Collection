# AI Tool Collection V2

> **AI 工具、Skills、Concepts、Prompts、Combinations、Workflows 的可追溯知識庫。**
>
> 本 README 保存長期架構；各階段的工作進度記在根目錄的 `DEVNOTE.md`（不進 git 的 symlink，D-029），不在這個公開 repo。新的 ChatGPT／Claude／Codex Session 應先核對 GitHub main、AGENTS.md、現行 Schema 與各項 CI，不可只依賴前一段聊天。程式與資料流見 [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md)。

- **網站：** https://christinekao.github.io/AI-Tool-Collection/
- **GitHub：** https://github.com/christinekao/AI-Tool-Collection
- **主要分支：** `main`
- **介面：** `index.html`（GitHub Pages 靜態網站）
- **主要任務：** 接收使用者提供的工具名稱、GitHub 連結、官網、文章、截圖或 Prompt，依既有格式核實、分類、去重、收錄並發布

## 長期知識層次與萃取原則（2026-11-19）

工具更新速度快，因此收藏原始 Resource／Skill／Prompt 後，應優先萃取跨工具有效的 Concept、辨識可重用 Workflow，再按 Input／Output／Gate 和證據選擇目前可用的實作工具。**Problem → Concept → Workflow → Implementation Options** 是主要理解路徑，不是要求每篇來源都產生四筆資料。

Combination 保留為六種 V2 Entity 之一，但改採**有獨立重用價值才建立**；原有資料不因分類改版自動合併、刪除或更名。完整使用邊界與驗收詳見 [Knowledge Layers Policy](docs/KNOWLEDGE_LAYERS_POLICY.md)。首輪 548 筆的領域註記已寫入每筆 V2 Canonical 的可選 `classification`，保留原始 `category`／`tags` 與六種 Entity；詳見 [全庫分類報告](docs/CLASSIFICATION_ROLLOUT_20261119.md) 與 [主題、來源形式、能力分類架構](docs/CLASSIFICATION_ARCHITECTURE_V2.md)。分類目前均為候選，需複核項目不代表已驗證。

## 核心理念｜Problem-Centric Knowledge Graph（以問題為核心的知識關聯圖）

因為 AI 工具更新太快，真正值得長期保存的不是工具本身，而是：

- **Problem**：當初要解決什麼問題？
- **Concept**：背後有哪些長期有效的原理？
- **Solution**：有哪些解決方式與取捨？
- **Resource / Skill**：目前有哪些工具可以實現？
- **Workflow / Prompt**：實際如何完成任務？
- **Combination**：不同工具如何互補或替換？

**Problems are durable. Concepts explain. Workflows operationalize. Tools implement.**

### 設計原則

1. **從問題出發，而不是從工具名稱出發。** 對每個新工具先分析它解決的問題、使用條件、實際能力與限制，再決定要連結哪些 Concept、Workflow、Skill、Prompt 或 Combination。
2. **問題與方法長久保留，工具可以替換。** 工具停更、改版、收費或被取代時，更新其狀態、替代方案與相關關聯，不抹除仍有價值的 Concept／Workflow。
3. **採多對多、可追溯的知識關聯。** 同一個 Problem 可以有多種解法；同一 Resource 可以參與多個 Workflow 或 Combination。關聯必須有實際依據，不能只憑標題、Tag 或關鍵字相似。
4. **避免重複維護資料。** 一筆 Resource／Concept／Skill／Prompt／Combination／Workflow 只維護一個 V2 Canonical JSON；其他實體透過 Typed Reference 指向它。
5. **從需求探索到實作。** 網站應協助使用者由「我想做什麼？」找到可用工具、相關 Concept、學習資源、完整 Workflow、可複用 Prompt 及不同解法的取捨。

**架構現況：** 正式 V2 Entity 仍只有六種；此外有獨立但不屬於 V2 Entity 的人工策展 Problem Layer，以及由原始資料產生的 Knowledge Graph 投影。

**架構現況與各網站頁面（Problem Layer、Playground、Knowledge 閱讀入口等）的資料流見 [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md)。**

---

## 1. 最重要的工作範圍

**此專案的日常工作只有「維護 AI 工具與方法知識庫」。**

可以進行：

1. 查證使用者提供的來源、維護狀態、授權、功能、價格及安全/資料出站限制。
2. 與現有資料去重，更新舊項目或新增真正獨立的實體。
3. 按 Schema V2 編寫單筆 JSON，建立適當的既有 Concept 關聯。
4. 依實際素材保留可複用的 Skill、Prompt、Combination 或 Workflow；不是每次都全部新增。
5. 驗證 JSON、Reference、GitHub Actions 檢查及 Deploy Pages 部署。
6. 簡短回報「收錄了什麼、資料連結、數量變化、Commit、部署狀態及尚未驗證的部分」。

**除非使用者另有明確要求，不要：**

- 安裝或執行收錄的外部工具、Skill、腳本、Agent、模型或交易策略。
- 建立帳號、提供 API Key、連接私人系統或執行付費 API。
- 修改網站 UI、CSS、`index.html`、架構、Schema 或自動化流程。
- 大量重構、清理或刪除既有資料。
- 把開源 Repo 的作者宣稱、社群貼文、測試範例誤說成已經實測成功。
- 只因為某篇文章提到多種用途，就製造無關的 Concept／Skill／Workflow。

使用者可能只貼 **一個名字或網址**；在可判定時自行查證和收錄，不必要求使用者重複介紹。

## 2. 新 Session 應先讀哪些檔案

**以現行 V2 原始檔及執行中的程式碼為準，不靠舊聊天中的筆數猜測。**

| 優先順序 | 檔案 | 作用 |
|---|---|---|
| 1 | [README.md](README.md) | 任務範圍與跨 Session 工作方式 |
| 2 | [docs/SCHEMA_V2.md](docs/SCHEMA_V2.md) | 六種 Entity、欄位、Typed References 與分離規則 |
| 3 | [data/schema-v2.json](data/schema-v2.json) | 機器可讀的 V2 類型與必備欄位 |
| 4 | [data/](data/) | **唯一 V2 Canonical Source**：一筆實體一個 JSON |
| 5 | [scripts/build-v2.mjs](scripts/build-v2.mjs) | 驗證單筆原始檔並產生 Catalog／Manifest |
| 6 | [.github/workflows/check.yml](.github/workflows/check.yml) | PR 與 `main` 的驗收（`scripts/check --full`）；發布見 `pages.yml` |
| 7 | [scripts/validate-v2.mjs](scripts/validate-v2.mjs) | 只讀驗證 Source／Catalog／Manifest 與 Typed References |
| 8 | [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) | 程式、資料流、建置產物、CI／Pages；末段「規則文件」表列出收錄時要參考的文件 |
| 9 | [docs/UNIFIED_INTAKE_POLICY.md](docs/UNIFIED_INTAKE_POLICY.md)、[docs/TAG_STANDARDIZATION_V1.md](docs/TAG_STANDARDIZATION_V1.md)、[docs/RESOURCE_HUMAN_AGENT_LAYER_SPEC_20261124.md](docs/RESOURCE_HUMAN_AGENT_LAYER_SPEC_20261124.md) | **收錄前必讀**：收錄政策、Tag 標準、Resource 雙層契約（CI 會讀） |
| 10 | [docs/SKILL_RESOURCE_SPEC.md](docs/SKILL_RESOURCE_SPEC.md)、[docs/KNOWLEDGE_LAYERS_POLICY.md](docs/KNOWLEDGE_LAYERS_POLICY.md)、[docs/LEARNING_CONTENT_SPEC.md](docs/LEARNING_CONTENT_SPEC.md)、[docs/CLASSIFICATION_ARCHITECTURE_V2.md](docs/CLASSIFICATION_ARCHITECTURE_V2.md)、[docs/AGENT_RULES.md](docs/AGENT_RULES.md) | 依類型參考：Skill 規格、知識層次、教學型內容、分類架構、舊版協作規則 |

**唯一維護規則：**以 `data/` 的 Canonical JSON、`docs/SCHEMA_V2.md`、`data/schema-v2.json` 與 `scripts/build-v2.mjs` 為準。舊版直接寫入根目錄 `*.json`、把 Workflow 嵌入 Combination 的流程均已退役。歷史內容可從備份分支查閱。

## 3. V2 資料結構與分類

每筆資料是一個 UTF-8 JSON，檔案路徑和 `id` 一致：

```text
data/
├── resources/<id>.json      # Resource：具體工具、Repo、產品、模型、API、服務
├── skills/<id>.json         # Skill：可獨立辨識且可重用的 Agent 能力／執行規程
├── concepts/<id>.json       # Concept：跨工具仍成立的問題／解決模式
├── prompts/<id>.json        # Prompt：可獨立複用的指令或模板
├── combinations/<id>.json   # Combination：哪些工具／能力可以互補
├── workflows/<id>.json      # Workflow：有目標、策略和執行順序的流程
├── catalog-v2.json          # 建置產生、不進 git 的完整網站資料，非手動 Source of Truth
└── manifest-v2.json         # 建置產生、不進 git 的 Entity ID 索引，非手動 Source of Truth
```

必要共同欄位：

```json
{
  "schemaVersion": 2,
  "id": "stable-kebab-case-id",
  "entityType": "resource",
  "title": "Readable title",
  "status": "active",
  "addedAt": "YYYY-MM-DD",
  "updatedAt": "YYYY-MM-DD",
  "tags": []
}
```

`entityType` 只能是 `resource`、`skill`、`concept`、`prompt`、`combination`、`workflow`。複製最接近的現有 JSON 作為樣板，**保留原有 ID 和既有關聯，不任意更名**。

關聯使用 Typed Reference，不複製另一筆完整資料：

```json
{
  "conceptRefs": [
    { "type": "concept", "id": "quality-gates-verification" }
  ]
}
```

引用的 ID 必須真實存在；`workflow.stages[].uses` 等內部引用也要檢查。

### 如何決定新增什麼

| 輸入 | 預設處理 |
|---|---|
| 一個 GitHub Repo、官網或工具名稱 | **Resource**，除非它已收錄 |
| 有獨立的 `SKILL.md`、可呼叫 Skill 或具體可重用執行規範 | 評估另建 **Skill**，並以 `resourceRefs` 關聯 |
| 一段可以直接交給 AI 執行的 Prompt | **Prompt**；盡量保留原始指令內容 |
| 分步執行、具有清楚 Goal／Stages／驗收條件的方法 | 評估另建 **Workflow** |
| 多個能力彼此互補，但沒有固定執行順序 | 視需要建立／更新 **Combination** |
| 跨多個工具都適用、具有獨立價值的問題／解決模式 | 先找既有 **Concept**，只有真正缺乏合適模式才新增 |

**重點：**一篇文章可以同時產出不同實體，但不是一篇文章必然有六筆實體。`Resource ≠ Skill`、`Combination ≠ Workflow`、`Prompt ≠ Skill`。

## 所有 AI 協作者共用的收錄與驗收政策（2026-11-19）

原始 5,407 個 Tag 使用次數／2,431 個不同 Tag 與 82 種舊 Category 已建立可回溯的 [標準化規則](docs/TAG_STANDARDIZATION_V1.md)；標準 Domain 已覆蓋全部 548 筆，`data/tag-index-v1.json` 會從未修改的原始 Tags 自動生成受控維度與待覆核清單。Tag 只作為原始線索，不能自動當成已驗證能力、授權或測試結果；新增 Tag 必須接受共用 Intake Gate 審查，僅刪減或替換為相同受控 ID 的別名可免重審。

不論使用 ChatGPT、Claude、Codex 或其他 Agent，新增／實質修改 Canonical 記錄都必須先遵守 [Unified Intake Policy](docs/UNIFIED_INTAKE_POLICY.md) 與根目錄 [AGENTS.md](AGENTS.md)。同一套來源查核、去重、Domain／Format／Capability、Concept 審查及 CI Release Gate；Resource／Skill／Prompt 依適用的專門閱讀規格，**不是每筆硬套四套**。新增或實質改寫資料須保存 `intakeReview`，GitHub Actions [Unified Intake Gate](.github/workflows/unified-intake-gate.yml) 會執行檢查。無來源時使用 Pending Sources，不虛構資料。

所有新建或實質改寫 Resource 必須通過 [雙層知識收錄 Gate](docs/UNIFIED_INTAKE_POLICY.md#resource-雙層知識收錄-gate2026-11-24)：人類用途、Agent 技術／來源證據、雙向對應、明確的 mapped / evidence-linked / deferred 狀態。詳細欄位與 Agent 查詢見 [Human / Agent 規格](docs/RESOURCE_HUMAN_AGENT_LAYER_SPEC_20261124.md)。未改寫的歷史紀錄不回溯強制；不得略過新資料的對應審查。

## 4. 每次收錄的標準作業程序（SOP）

1. **Read current state** — 重新讀取 `main` 的 Catalog/原始資料與最新 Actions；不要沿用前次回答的筆數。
2. **Source research** — 優先官方網站、原始 GitHub README／LICENSE／SKILL.md、官方文件、Pricing、Security。查清楚來源與版本日期。無法核實的部分標記 `unreviewed` 或清楚註明，而非補猜測 URL。
3. **Dedupe** — 依 `id`、標準化名稱、`canonicalName`、`repo`、`url` 及實際產品身分查詢。已有相同項目就更新原檔，不另建重複 Resource。Repo 包含多個實際獨立工具時才評估分開收錄。
4. **Classify** — 判斷 Resource／Skill／Prompt／Workflow／Combination／Concept 是否真的各具獨立價值。
5. **Concept mapping** — 優先重用既有 Concept IDs；避免一個工具創一個概念。查核各種 Typed References 有效。
6. **Write canonical JSON** — 新增或更新 `data/<type>/<id>.json`。保留原始 `addedAt`，更新既有項目的 `updatedAt`；不要破壞既有欄位、Tags、Refs。
7. **Validate and publish** — 確認 Script 的實際 Schema、ID/檔名一致、無重複或 dangling refs；合併後追蹤 Deploy Pages，取得成功結果才宣稱部署完成。
8. **Report** — 只回報實際完成的步驟和證據。

### 研究與風險註記

- 功能：區分「官網聲明」、「程式碼可見」、「已人工實測」，不可混淆。
- 授權：核對 `LICENSE`，注意有些 Repo 為非商用或 Source-Available，不可一律當 MIT 或可商用。
- 安全：描述安裝後可讀取的檔案、執行命令、外部網路、API Key、資料出站、個資與可寫入權限。
- 價格：價格/方案屬時效資訊，寫明查核時間；未核實不要編造。
- AI／投資／回測：模型結果、社群獲利截圖和 README 自稱的績效不構成已驗證證據。
- 本 Session **只收錄**，不為了評估工具去實際運行陌生程式碼。

### 無法讀取內容的來源：Pending Sources

若使用者要求先「存」某個來源，但 X 貼文、文章或影片內容無法可靠存取，先存入 `data/pending-sources/<source-id>.json`，**不要根據網址虛構功能、標籤或 Graph 關聯**。

- Pending Sources 是**待查證來源收件匣**，不是 V2 的第七種正式實體；不會自動進入 `catalog-v2.json` 或網站卡片。
- 一個來源一個 JSON，保留原始來源網址、收藏日期與查證狀態；核實後去重，再決定是否建立或更新正式 V2 Entity。
- 確認正式收錄之後，可在 Pending 項目保留對應 Canonical Entity ID 供追蹤，避免重新匯入和資訊遺失。

### Prompt、圖片與社群貼文

- 有**完整原始 Prompt** 時，`prompt` 欄位應保存原文（可做必要字元清理，但不可悄悄改寫）。
- 補充的使用說明、限制、Source Summary 應放在獨立欄位。
- 若截圖只露出部分句子，可另整理一份可重用模板，但必須註明「改寫／整理範本，非逐字原文」。
- 社群作者的推廣、LINE 招募碼、未經確認的收入或投資報酬，不當作功能規格或安全保證。
- 對使用者已貼出的圖片／文字先直接分析；沒有必要就不索取重複資料。

## 5. 發布與 GitHub Actions：最容易出錯的地方

**V2 單筆 `data/{resources,skills,concepts,prompts,combinations,workflows}/` JSON 才是 Source of Truth。**

`scripts/build-v2.mjs` 會依各資料夾內檔名排序讀取 JSON，檢查共同欄位、`id`／檔名／`entityType`／`schemaVersion` 一致性及 Typed References，然後產生：

- `data/catalog-v2.json`
- `data/manifest-v2.json`
- `data/knowledge-graph-v1.json`
- `data/tag-index-v1.json`

這四個檔都不進 git：Deploy Pages 與各個 CI workflow 會先跑 `build-v2.mjs` 再使用。

**日常收錄只改單筆原始檔**，不要手動修改產生的 Catalog／Manifest。

在可執行 Node.js 的工作環境：

```bash
node scripts/build-v2.mjs
node scripts/validate-v2.mjs
```

`scripts/validate-v2.mjs` 是獨立、只讀的完整性驗證工具，不再依賴歷史 Migration Report。`build-v2.mjs` 負責從單筆資料重建索引；兩者用途不同。GitHub Actions 會對正式 V2 資料自動執行檢查。

合併到 `main` 後：

1. 檢查最新 **Deploy Pages** Run 的 `head_sha`、`status`、`conclusion`，直到能證實對應最新版本成功。舊版成功不代表新版部署成功。
2. **GitHub Actions 成功 ≠ 公開網站 HTTP 與資料完全驗證**；若未直接驗證網頁回應，請分別說明。

## 6. 每次回報格式

使用繁體中文，避免沒有證據的「部署完成」宣稱。建議依序簡短回報：

```text
AI Tool Collection V2｜收錄結果
項目：<Name>
類型：Resource / Skill / Prompt / Workflow / ...
重複檢查：新收錄 / 已更新 / 已存在（無需變更）
資料變更：Resources X→Y、Skills X→Y、Prompts X→Y、Workflows X→Y（僅列有變化者）
驗證：原始資料 / References / 建置 — PASS、FAIL 或未確認
GitHub Pages：完成 / 進行中 / 排隊中 / 失敗 / 未確認
連結：官方來源、收錄 JSON、Commit、GitHub Actions、網站
限制：未安裝、未實測、未修改網站 UI；其他未核實的風險
```

若只完成部分工作，就寫明具體成功、失敗或阻塞點，不要把「預計」、「已觸發」寫成「已成功」。

## 7. 新 Session 啟動 Prompt（複製使用）

### 精簡版：新 Session 直接複製

以下是使用者確認的**快速接續 Prompt**。只需貼這段，新 Session 就能依本 README 的詳細規格開始收錄：

```text
請繼續維護我的 AI Tool Collection V2：

https://github.com/christinekao/AI-Tool-Collection

請先閱讀 Repository 根目錄的 README.md，並依照其中的「新 Session 啟動 Prompt」及現行 Schema V2 規則繼續工作。

這個 Session **只負責收錄新工具、GitHub Repo、Skills、Prompts、Concepts 與 Workflows**。

之後我會直接貼名稱、網址、文章或截圖。請自行研究、查重、分類、更新 Canonical JSON，並驗證 GitHub Actions 與 Pages 部署。

不要修改網站 UI、安裝或實測外部工具，也不要重複建立既有資料。

請從 GitHub 最新狀態接續，不要假設前次對話的收錄數量或部署版本仍然有效。
```

### 完整版：包含詳細檢查項目

以下文字是詳細版，也可以直接貼到新的 ChatGPT、Claude、Codex 對話：

```text
請接續維護我的 AI Tool Collection V2：

Repository: https://github.com/christinekao/AI-Tool-Collection
Website: https://christinekao.github.io/AI-Tool-Collection/

請先閱讀 Repo 根目錄 README.md、docs/ARCHITECTURE.md、docs/SCHEMA_V2.md、data/schema-v2.json、scripts/build-v2.mjs、docs/UNIFIED_INTAKE_POLICY.md，並讀取 main 最新版本。

這個 Session 只做「收錄新的 AI 工具、GitHub Repo、Skill、Prompt、Concept 或 Workflow」，不安裝、不實測外部工具、不修改網站 UI、不重構專案。

我之後會直接貼網址、工具名稱、文章、截圖或 Prompt。你要：
1. 查核官方來源與授權、功能、成本、安全/隱私限制；
2. 與目前的 V2 Canonical Records 去重；
3. 按實際價值判斷 Entity 類型、建立關聯，必要時更新既有項目；
4. 修改 data/<type>/<id>.json，不要只修改生成的 catalog-v2.json / manifest-v2.json；
5. 驗證 Schema、References 和 GitHub Pages；
6. 回報新數量、Source JSON、Commit、Actions、部署狀態及未驗證事項。

不要假設前次聊天的數量、GitHub HEAD 或部署狀態仍是最新。不要自行發明沒有證據的功能、Repo URL 或實測結果。可判斷時直接進行收錄，不必每次詢問我。
```

## 8. 專案持續維護原則

- **保留來源**：官方、社群、推測、未實測分清楚。
- **保留關聯**：Concept 是持久知識，Resource 是當時的具體實作。
- **保留歷史**：既有穩定 ID 不任意修改、合併或刪除。
- **按需擴充**：先重用、再更新，真的有新知識才新增 Entity。
- **維持可重建**：任何 Catalog/Manifest 都應能由 `data/` 原始資料重新 Build 出來。
- **可以交接**：下一個 Agent 應能只靠 Repo 文件與原始資料繼續操作，而不是回來要求使用者重述先前每個決策。

---

**最後核對日期：2026-11-17（Asia/Taipei）**。此文件描述的是當時核實的 Repo 結構，未來若 Schema 或 Actions 改變，應以最新程式碼與 Schema 為準更新 README。



**精簡 Tag 原則：**先重用既有詞彙，不自動擴充全域分類。新紀錄最多六個 Tag，既有紀錄每次最多新增兩個；受控詞彙擴充須具至少三筆實際使用與書面證據，並經獨立審查。詳見 [Tag Standardization](docs/TAG_STANDARDIZATION_V1.md) 與 Unified Intake Gate。


**舊 Tags 精簡：**經使用者明確授權，可逐批刪除已證實冗餘的舊 Tags；保留唯一技術知識、來源、分類與使用者標記。首批 12 筆的核對及變更依據見 [批次核對紀錄](docs/TAG_CLEANUP_BATCH01_RECONCILIATION_20261201.md)。
