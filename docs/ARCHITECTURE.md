# 架構

靜態網站：資料是 `data/` 的 JSON，`scripts/build-v2.mjs` 產生索引，GitHub Pages 發布，沒有後端。本文照程式碼寫；改了程式碼要回來改這裡。

## 1. 資料

| 層 | 位置 | 進 git | 說明 |
|---|---|---|---|
| 正式資料（Canonical，Source of Truth） | `data/{resources,skills,prompts,concepts,workflows,combinations}/<id>.json` | 是 | 六類，一筆一檔；檔名必須等於 `id`（build 會檢查） |
| 策展層 | `data/problems/`（20 筆）、`data/workflow-recipes/`（3 筆） | 是 | Problem 與 Workflow 範本，不是第七種 Entity |
| 詞彙與 Schema | `data/taxonomy-v1.json`、`data/schema-v2.json`、`data/classification-regression-v1.json` | 是 | `taxonomy-v1.json`：Tag／分類單一來源，build、收錄關卡與網站都讀；`classification-regression-v1.json`：分類稽核與測試用；`schema-v2.json`：欄位定義，目前沒有腳本讀它，以 `docs/SCHEMA_V2.md` 與 build 的檢查為準 |
| 圖解 | `data/knowledge-diagrams.json` | 是 | `knowledge-diagrams.js` 讀 |
| 待查來源 | `data/pending-sources/` | 是 | 不進 catalog |
| 建置產物 | `catalog-v2.json`、`catalog-index-v1.json`、`manifest-v2.json`、`tag-index-v1.json`、`knowledge-graph-v1.json` | 否（`.gitignore`，D-008、D-020、D-023） | 不可手改；本機要先 `node scripts/build-v2.mjs` |

目前筆數：resources 528、skills 162、prompts 50、concepts 75、workflows 89、combinations 17。

## 2. 建置與驗證（`scripts/`）

| 檔案 | 做什麼 |
|---|---|
| `build-v2.mjs` | 讀六類 Canonical；檢查必填欄位、`schemaVersion`／`entityType`／檔名一致、id 不重複、Typed Reference 不懸空、`validateResourceLayerLinks`；失敗就不寫檔。通過後寫出五個產物（見下） |
| `catalog-index-core.mjs` | `buildCatalogIndex`：catalog 每筆去掉 `DETAIL_ONLY`（`intakeReview`、`agentEvidence`、`repoGuide`、`readerGuide`、`skillGuide`、`promptGuide`），再加 `detailFields`（哪些導讀欄位有內容） |
| `knowledge-graph-core.mjs` | 讀 `data/problems/`，把 Problem 與六類的 Typed Reference 投影成 Graph；`build-knowledge-graph.mjs` 是只重建 Graph 的獨立入口 |
| `tag-taxonomy-core.mjs` | 依 `taxonomy-v1.json` 正規化 Tag、產生 `tag-index-v1.json` |
| `resource-layer-links.mjs` | Resource 雙層（readerGuide／layerReview）契約的驗證與解析，build 與收錄關卡共用 |
| `domain-classifier-v1.mjs` | 領域分類建議（只供稽核，不寫資料） |
| `validate-v2.mjs` | 唯讀：Source、catalog、manifest 的 id 一致；Tag index、Graph 與重新計算的結果相同 |
| `check-intake-gate.mjs` | 比較 `--base`／`--head` 兩個 commit，新增或內容有變的 Canonical 必須有 `intakeReview`（來源、去重、分類、雙層）；未改動的歷史紀錄不查 |
| `check-tag-governance.mjs` | 同樣用 base／head：Tag 數量上限與新增詞彙的來源要求（上限值在 `taxonomy-v1.json` 的 `tagGovernance`） |
| `audit-*.mjs` | 唯讀稽核（分類、知識關聯、Concept 關聯），`check --full` 會跑 |
| `relationship-*-core.mjs`、`validate-relationship-options.mjs`、`fixtures/` | Workflow 關係審查（Audit 03–06）的模擬與靜態驗證；對應 `data/relationship-audit/*.json` |
| `test-*.mjs`／`.cjs` | 離線測試；`*browser*` 與 `*live*` 需要 Chrome 或線上網址 |
| `wait-playground-release.mjs` | 等線上 Pages 的資料與本次 checkout 一致，再跑部署後測試 |
| `check` | 驗收入口（見第 5 節） |

`build-v2.mjs` 的輸出：

| 產物 | 讀它的 |
|---|---|
| `catalog-v2.json`（排版過、約 11MB） | 建置腳本、測試、`build-knowledge-graph.mjs`；網站頁面不讀 |
| `catalog-index-v1.json`（不排版，壓縮傳輸約 1MB） | 網站四個頁面（見第 3 節） |
| `manifest-v2.json` | `validate-v2.mjs`（id 清單；內容沒變就保留舊的 `generatedAt`） |
| `tag-index-v1.json` | `validate-v2.mjs` |
| `knowledge-graph-v1.json` | `knowledge.html`、`playground.html`、`ask.html` |

## 3. 網站（根目錄）

純靜態，無打包；頁面用 `<script src="…?v=…">` 的版本字串破快取。

| 頁面 | 主要程式 | 啟動時讀取 | 按需讀取 |
|---|---|---|---|
| `index.html`、`v2.html`（同一份 `catalog-app.js` 的兩個入口） | `catalog-app.js`、`catalog-search-core.js`、`knowledge-diagrams.js`、`workflow-review.js`、`workflow-reading.js` | `data/catalog-index-v1.json`、`data/taxonomy-v1.json`、`data/knowledge-diagrams.json`、`data/relationship-audit/RELATIONSHIP_AUDIT06_OPTIONS_REVIEW_20261124.json` | 單筆 `data/<type>/<id>.json` |
| `knowledge.html` | `knowledge-app.js`、`knowledge-learning.js`、`workflow-engine.js`、`knowledge-diagrams.js`、`workflow-review.js`、`workflow-reading.js` | `data/knowledge-graph-v1.json`、`data/catalog-index-v1.json`（失敗重試 3 次） | `data/problems/<id>.json` |
| `playground.html` | `playground-app.js`、`workflow-engine.js`、`workflow-review.js` | `data/catalog-index-v1.json`、`data/knowledge-graph-v1.json`、`data/workflow-recipes/` 三筆、audit06 JSON | — |
| `ask.html` | `knowledge-answer-app.mjs`、`knowledge-answer-core.mjs` | `data/catalog-index-v1.json`、`data/knowledge-graph-v1.json` | — |

資料載入規則（D-023，四階段都已上線）：

- 頁面只下載索引，不下載整份 catalog；列表、篩選、搜尋、Problem、Workflow 只用索引。
- 導讀欄位（`repoGuide`、`readerGuide`、`skillGuide`、`promptGuide`）在使用者打開單筆詳情時，才抓 `data/<type>/<id>.json`；同一筆只抓一次（含進行中的 promise），失敗不留快取、重試會重抓（`catalog-app.js` 的 `loadFull`）。單筆檔與 catalog 那筆內容相同，已隨 `data/` 部署。
- 搜尋範圍只比對索引那筆（`catalog-search-core.js`，`detailFields` 不算內容），搜不到導讀與審查紀錄內文（設計時選 A）。
- fetch 不加 `cache:'no-store'`，用 GitHub Pages 一般快取。

不含 UI 的核心（`workflow-engine.js`、`workflow-review.js`、`workflow-reading.js`、`catalog-search-core.js`、`knowledge-answer-core.mjs`）都是 UMD／ES module，同一份在瀏覽器與 Node 測試共用。`workflow-engine.js` 只規劃、驗證結構，不執行、不宣稱工具相容；`knowledge-answer-core.mjs` 是詞彙相關度加來源欄位，沒有 LLM、向量檢索，也不把問題送到外部。

## 4. 資料流

```
data/<六類>/*.json ┐
data/problems/*.json ├─ build-v2.mjs ─→ catalog-v2.json（腳本與測試用）
data/taxonomy-v1.json┘                 ├→ catalog-index-v1.json ─→ 四個頁面
                                       ├→ knowledge-graph-v1.json ─→ knowledge／playground／ask
                                       ├→ tag-index-v1.json、manifest-v2.json（validate-v2 用）
                                       └→ 單筆 data/<type>/<id>.json 隨 data/ 原樣部署 ─→ 詳情
```

網站不執行、不安裝收錄的第三方工具。

## 5. CI 與部署（`.github/workflows/`）

| Workflow | 觸發 | 做什麼 |
|---|---|---|
| `check.yml`（`check`） | PR、push main | `scripts/check --full`；上傳瀏覽器截圖。main 保護要求這項（D-021） |
| `unified-intake-gate.yml` | 動到 Canonical、收錄規則文件（`UNIFIED_INTAKE_POLICY.md`、`TAG_STANDARDIZATION_V1.md`、`RESOURCE_HUMAN_AGENT_LAYER_SPEC_20261124.md`）、`AGENTS.md`、`CLAUDE.md` 等時 | 建置、Tag 治理、`check-intake-gate.mjs`（`fetch-depth: 0`，用 base／head SHA） |
| `pages.yml`（Deploy Pages） | push main、手動 | `node scripts/build-v2.mjs`；把 `*.html *.js *.mjs *.css`、整個 `data/` 複製到 `_site/` 發布。`docs/` 不部署 |
| `live-pages-smoke.yml` | push main 或 PR 動到頁面、測試、audit06 JSON | PR：檢查現有線上資產＋本機 Chromium；main：等新版上線，再檢查線上資產與線上 Chromium |
| `live-intent-knowledge-qa.yml` | PR 動到 `test-live-pages.mjs` 或本檔、手動 | 公開資產檢查、PR 候選的 Chromium、與 base release 比對 |

`scripts/check` 通過時印一行：build → `validate-v2` → taxonomy、收錄關卡、Tag 治理、collection-preservation 測試；`--full` 再跑其餘 `test-*`、兩項稽核、所有根目錄 `*.js *.mjs` 的語法檢查，以及（有 Chrome 才跑）`test-knowledge-browser.mjs`。不含 live 測試。

## 6. 規則文件

收錄與改資料時要參考的文件，都留在原處。

| 文件 | 管什麼 | 何時讀 |
|---|---|---|
| `docs/UNIFIED_INTAKE_POLICY.md` | 收錄與更新總政策：`intakeReview`、來源證據、去重、知識整合 Gate、視覺知識、Resource 雙層 Gate；CI 會讀 | **收錄、修改任何 Canonical 前必讀** |
| `docs/TAG_STANDARDIZATION_V1.md` | Tag 與分類標準化：唯一詞彙來源、可見 Tag 精簡；CI 會讀 | **收錄、改 Tag 前必讀** |
| `docs/RESOURCE_HUMAN_AGENT_LAYER_SPEC_20261124.md` | Resource 人類／Agent 雙層閱讀與雙向對應契約；CI 會讀 | **收錄或修改 Resource 前必讀** |
| `docs/AGENT_RULES.md` | 舊版完整的 AI 協作規則（先讀什麼、驗收指令、進度記錄位置） | 開始收錄前看一次；與 `AGENTS.md` 衝突時以 `AGENTS.md` 為準 |
| `docs/SCHEMA_V2.md` | 六種 Entity 的欄位、Typed Reference、分離規則、V1 退役紀錄 | **新增欄位或不確定欄位格式時讀** |
| `docs/SKILL_RESOURCE_SPEC.md` | Skill 的閱讀順序、資料模型、Release Gate | 收錄或修改 Skill 時 |
| `docs/KNOWLEDGE_LAYERS_POLICY.md` | 六種 Entity 的保留邊界、Combination 何時才建、萃取步驟 | 決定建哪一類、要不要建 Combination 時 |
| `docs/LEARNING_CONTENT_SPEC.md` | 教學型 Resource 的固定章節結構、文字品質與去重、排版驗收 | 寫教學型 Resource 的導讀時 |
| `docs/CLASSIFICATION_ARCHITECTURE_V2.md` | 分類三維度：Domain × Format × Capability | 決定 `classification` 時 |
| `data/relationship-audit/*.json` | Workflow 關係審查的資料（Audit 02、06）；audit06 檔被網站讀，隨 `data/` 發布；不屬 Canonical entity，建置與驗證不掃描 | 不手改 |

## 7. 演進（原 P0–P7）

| 階段 | 結果 |
|---|---|
| P0（2026-11-12） | 通過 V1→V2 一致性稽核，退役根目錄 V1 資料與遷移腳本；歷史欄位移入 Resource 的 `legacyMetadata`；清理前的檔案留在備份分支 `backup/p0-before-legacy-cleanup-20261112`。舊遷移腳本不可再跑 |
| P1 | Problem Layer（`data/problems/`）與 Knowledge Graph 投影；`knowledge.html` 以所選 Problem 為中心顯示局部關聯圖。Graph 只投影既有 Typed Reference，不把 Tag 相似當關聯 |
| P2 | 以知識詳情為主、Dynamic Workflow Builder：Workflow Recipe（`data/workflow-recipes/`）與 `workflow-engine.js`，只規劃、標示「未驗證相容性」 |
| P3 | 獨立的 `playground.html`；新增 15 個 Problem（累計 20）與 Recipe 的不確定性標示 |
| P4 | Learning-first：Problem 頁改以教學為主（`knowledge-learning.js`），首輪 10 個 Problem 深入策展；範例是假設案例，不是已測試輸出 |
| P5 | 規則：全部收藏是底層，Knowledge／Playground 逐層加值；不把「收藏成功、來源已讀、可規劃、編譯通過、Live 驗收」混為同一狀態 |
| P6 | `ask.html`：依需求（學習、比較、實作、搜尋）整理現有收藏，詞彙相關度、不送外部 |
| P7 | Resource 的 Learning Outcomes（`readerGuide`），後來發展為雙層閱讀（見規則文件表） |

## 8. 尚未完成（原 P0–P7 與各批 handoff 留下的）

進度與下一步記在根目錄 `DEVNOTE.md` 的 `## CURRENT`（symlink，實體不進這個公開 repo，D-029）。
