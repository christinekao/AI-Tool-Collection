# 架構

靜態網站：資料是 `data/` 的 JSON，`scripts/build-v2.mjs` 產生索引，GitHub Pages 發布，沒有後端。本文照程式碼寫；改了程式碼要回來改這裡。

## 1. 資料

| 層 | 位置 | 進 git | 說明 |
|---|---|---|---|
| 正式資料（Canonical，Source of Truth） | `data/{resources,skills,prompts,concepts,workflows,combinations}/<id>.json` | 是 | 六類，一筆一檔；檔名必須等於 `id`（build 會檢查） |
| 策展層 | `data/problems/`（20 筆）、`data/workflow-recipes/`（3 筆） | 是 | Problem 與 Workflow 範本，不是第七種 Entity |
| 詞彙與 Schema | `data/taxonomy-v1.json`、`data/classification-regression-v1.json` | 是 | `taxonomy-v1.json`：Tag／分類單一來源，build、收錄關卡與網站都讀；`classification-regression-v1.json`：分類稽核與測試用；欄位定義以下方「欄位定義」與 build 的檢查為準 |
| 圖解 | `data/knowledge-diagrams.json` | 是 | `knowledge-diagrams.js` 讀 |
| 待查來源 | `data/pending-sources/` | 是 | 不進 catalog |
| 建置產物 | `catalog-v2.json`、`catalog-index-v1.json`、`manifest-v2.json`、`tag-index-v1.json`、`knowledge-graph-v1.json` | 否（`.gitignore`，D-008、D-020、D-023） | 不可手改；本機要先 `node scripts/build-v2.mjs` |

目前筆數：resources 528、skills 162、prompts 50、concepts 75、workflows 89、combinations 17。

### 欄位定義（Schema V2）

#### Goal

Turn the collection from a growing list of links into an extensible knowledge system. Tool churn must not destroy durable knowledge about problems, concepts, workflows, prompts, or combinations.

#### Canonical entities

Each canonical record is stored as one UTF-8 JSON file under `data/<entity-type>/<id>.json`.

- `resources/` — external tools, repositories, products, runtimes, libraries and services.
- `skills/` — reusable executable agent skills/protocols. A skill may reference one or more resources but is independently discoverable.
- `concepts/` — durable problem/solution ideas that should survive individual tool churn.
- `prompts/` — reusable instructions/templates with a defined problem, inputs and intended outcome.
- `combinations/` — compatible capability bundles: what works together and why. They do not own execution order.
- `workflows/` — problem-solving processes: how work gets done. Workflows contain ordered stages and may reference resources, skills, prompts, combinations and concepts.

#### Problem Layer and derived Graph (P1, cross-domain)

The Explorer searches **all six V2 entity types** and opens the known inbound/outbound references of any record. It must work even when no curated Problem exists for a subject. Goal-oriented, reviewed discovery is an **optional enhancement** stored as small files under `data/problems/<id>.json`. The first five AI video Problems are only a demonstration, never the default or the site's scope. Problems are **not** a seventh V2 entity: the six V2 canonical types and existing stable IDs stay intact.

A Problem record describes a specific user need and has `links` to existing entities, each with:

- `type` + `id`: the exact existing V2 target
- `relation`: `explained_by` (Concept), `supported_by` (Resource/Skill), `guided_by` (Workflow/Prompt), `combined_in` (Combination)
- `why`: concrete rationale verified against the target
- `evidenceField`: the target's V2 field supporting this relationship
- `relatedProblems`: optional child problem links

`data/knowledge-graph-v1.json` is a **generated read-only projection** of all V2 Typed References plus reviewed Problem links. Existing references become neutral `declared_reference` edges; they must **not** automatically be interpreted as proof that tools are interchangeable or solve the same problem.

Only `data/<type>/<id>.json` and `data/problems/<id>.json` are hand-maintained. Run `node scripts/build-v2.mjs` to rebuild Catalog, Manifest and Graph, then `node scripts/validate-v2.mjs` to verify exact consistency.

#### Identity and references

Every record MUST have:

```json
{
  "schemaVersion": 2,
  "id": "stable-kebab-case-id",
  "entityType": "resource|skill|concept|prompt|combination|workflow",
  "title": "Human readable title",
  "status": "active",
  "addedAt": "YYYY-MM-DD",
  "updatedAt": "YYYY-MM-DD",
  "tags": []
}
```

`id` is stable. File names follow the ID. Renaming the display title must not change references.

Cross-entity references use typed references instead of copied objects:

```json
{ "type": "resource", "id": "openai-codex" }
```

Allowed reference types are the six canonical entity types above.

#### Entity-specific fields

##### Resource

Recommended fields: `canonicalName`, `category`, `resourceType`, `purpose`, `recommendation`, `url`, `repo`, `notes`, `conceptRefs`, `skillRefs`, `workflowRefs`. Optional `legacyMetadata` preserves dated V1 provenance and historical review labels separately from the current `status`. Do not treat historical `installed` or `researchStatus` as present-day facts.

##### Skill

Recommended fields: `purpose`, `problem`, `inputs`, `outputs`, `execution`, `resourceRefs`, `conceptRefs`, `workflowRefs`, `source`.

##### Concept

Required knowledge fields: `coreProblem`, `solutionMethods`. Optional: `tradeoffs`, `signals`, `antiPatterns`, `exampleRefs`.

##### Prompt

Recommended fields: `problem`, `goal`, `prompt`, `inputs`, `expectedOutput`, `constraints`, `conceptRefs`, `workflowRefs`, `resourceRefs`.

##### Combination

Combination answers **what works together**, not execution order.

Recommended fields: `goal`, `problem`, `rationale`, `members` (typed refs), `alternatives`, `conceptRefs`, `workflowRefs`.

##### Workflow

Workflow answers **how work gets done** and is first-class, not embedded inside Combination.

Recommended fields: `goal`, `problem`, `solutionStrategy`, `stages`, `conceptRefs`, `combinationRefs`, `useCases`, `notes`.

A stage has its own stable ID and typed `uses` references:

```json
{
  "id": "independent-review",
  "title": "Independent Review",
  "purpose": "Use a different model or agent to challenge the first result.",
  "uses": [
    { "type": "resource", "id": "openai-codex" },
    { "type": "prompt", "id": "independent-review" }
  ],
  "outputs": ["review-findings"],
  "gate": "Findings are resolved or explicitly accepted."
}
```

Workflow stages may reference a Combination when several interchangeable tools implement the same capability.

#### Separation rules

1. A Resource is not automatically a Skill. Create a Skill only when there is a reusable executable protocol/capability worth discovering independently.
2. A Combination is not a Workflow. Combination = capability bundle; Workflow = ordered problem-solving process.
3. A Prompt is not duplicated merely because a Skill contains instructions. Extract a Prompt only when it is reusable outside that Skill or independently valuable.
4. A Concept must describe a durable problem/solution pattern, not merely restate a product feature.
5. Do not copy full Resource data into Workflow stages. Reference it by ID.
6. One Workflow can use many Combinations; one Combination can support many Workflows.
7. Tool replacement should normally require changing references/alternatives, not rewriting the Concept or Workflow.

#### V1 retirement and historical provenance (2026-11-12)

V1 root-level aggregate and intake JSON files were retired from the default branch after the P0 strict parity audit passed. They remain available through Git history and the [P0 pre-cleanup backup branch](https://github.com/christinekao/AI-Tool-Collection/tree/backup/p0-before-legacy-cleanup-20261112).

- **One source of truth:** edit only `data/<type>/<id>.json` for normal ingestion.
- **Generated views:** `data/catalog-v2.json` and `data/manifest-v2.json` are build outputs.
- **Historical metadata:** Resource `legacyMetadata` preserves legacy display/research status, concept review time, other historical fields and the original source-file names. These fields are historical evidence, not current verification.
- **Historical workflow:** a `legacyPurpose` may preserve an older stage description without overwriting a later improved `purpose`.
- **Identity scope:** do not equate an entire repository (e.g. `anthropics/skills`) with one of its component Skills (e.g. `frontend-design`).
- **Parity evidence:** the strict source audit passed before cleanup; the record is in Git history and the backup branch above. Legacy migration scripts must not be re-run on the current V2 source.

#### Future intake rule

New collection flow:

`Research → dedupe → Resource/Skill/Prompt as needed → Problem/Concept extraction → reusable Workflow if supported → optional reusable Combination → validate references and evidence → publish`

Only entities that add independent knowledge are created. A Combination is optional and must not be duplicated merely because a Workflow uses several tools; see [Knowledge Layers Policy](knowledge-layers.md). Do not manufacture every entity for every new tool.

#### Classification dimensions (2026-11-19)

[Single-source taxonomy](../data/taxonomy-v1.json) and [classification architecture](classification-rules.md) define Domain, Content Format and evidence-backed Capability independently of six Entity Types. Optional `classification.contentFormat` (currently Resource only), `classification.formatEvidenceFields` and `classification.capabilities: [{id,evidenceFields,status}]` add no new Entity Types and do not change stable IDs, original category, resourceType, tags or typed references. Unknown capability = empty/absent; the status `canonical-described` is not execution proof. Run `node tests/test-taxonomy-v1.mjs` and `node scripts/validate-v2.mjs` after modifying classification.

For stronger capability evidence, `source-reviewed` requires `verificationEvidence.sourceUrl` and `verificationEvidence.reviewedAt`, and `runtime-tested` requires a `verificationEvidence.testRun` with `executedAt`, `scenario`, and `result`. An ID or Domain match alone is never execution proof.

#### Mandatory intake review for future records

For every newly added or substantively updated Canonical entity, follow [Unified Intake Policy](intake-policy.md). The additional `intakeReview` object records source evidence, dedupe decision, taxonomy rationale, applicable reading spec, Capability and Concept review, safety, and real verification status. It applies to all six Entity Types but does not migrate historical records automatically. Existing classification-only edits, tag removals/controlled-alias replacements, and date-only changes do not trigger historical backfill; adding any Tags requires the shared intake review.

The required CI check is [Unified Intake Gate](../.github/workflows/unified-intake-gate.yml). It validates the presence, evidence paths, claimed Guide existence and status shape; it **cannot** verify the truth of sources, dedupe completeness or actual model behavior without external review.

#### Normalized legacy Tags (derived, non-destructive)

The only vocabulary is `data/taxonomy-v1.json` (`tagDimensions` and `tagVocabulary`). Canonical `tags` and old `category` are kept **verbatim**. The generated `data/tag-index-v1.json` provides per-record normalized typed hints, original tag evidence, unresolved raw tags and live coverage metrics. No generic tag is allowed to create Domain/Entity Type/Capability/Concept/Graph edge or imply LICENSE/source/runtime verification.

Run `node scripts/build-v2.mjs`, `node --test tests/test-tag-taxonomy.mjs`, and `node scripts/validate-v2.mjs`; `scripts/check-intake-gate.mjs` requires newly added, substantively updated, or Tag-expanded Canonical records to document `intakeReview.tagReview`, with individual justifications for new unresolved Tags. The background index is not a new Canonical entity type.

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
| `relationship-*-core.mjs`、`validate-relationship-options.mjs` | Workflow 關係審查（Audit 03–06）的模擬與靜態驗證；對應 `data/relationship-audit/*.json` |
| `tests/test-*.mjs`／`.cjs`、`tests/fixtures/` | 離線測試與其固定資料；`*browser*` 與 `*live*` 需要 Chrome 或線上網址 |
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

## 3. 網站（`src/`）

純靜態，無打包；原始檔在 `src/`，發布時攤平到網站最上層（與 `data/` 同層），頁面用 `<script src="…?v=…">` 的版本字串破快取。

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
| `unified-intake-gate.yml` | 動到 Canonical、收錄規則文件（`intake-policy.md`、`tag-rules.md`、`resource-layer-rules.md`）、`AGENTS.md`、`CLAUDE.md` 等時 | 建置、Tag 治理、`check-intake-gate.mjs`（`fetch-depth: 0`，用 base／head SHA） |
| `pages.yml`（Deploy Pages） | push main、手動 | `node scripts/build-v2.mjs`；把 `src/*`、整個 `data/` 複製到 `_site/` 發布。`docs/` 不部署 |
| `live-pages-smoke.yml` | push main 或 PR 動到頁面、測試、audit06 JSON | PR：檢查現有線上資產＋本機 Chromium；main：等新版上線，再檢查線上資產與線上 Chromium |
| `live-intent-knowledge-qa.yml` | PR 動到 `test-live-pages.mjs` 或本檔、手動 | 公開資產檢查、PR 候選的 Chromium、與 base release 比對 |

`scripts/check` 通過時印一行：build → `validate-v2` → taxonomy、收錄關卡、Tag 治理、collection-preservation 測試；`--full` 再跑其餘 `tests/test-*`、兩項稽核、所有 `src/*.js`、`src/*.mjs` 的語法檢查，以及（有 Chrome 才跑）`test-knowledge-browser.mjs`。不含 live 測試。

## 6. 規則文件

收錄與改資料時要參考的文件。

| 文件 | 管什麼 | 何時讀 |
|---|---|---|
| `docs/intake-policy.md` | 收錄與更新總政策：`intakeReview`、來源證據、去重、知識整合 Gate、視覺知識、Resource 雙層 Gate；CI 會讀 | **收錄、修改任何 Canonical 前必讀** |
| `docs/tag-rules.md` | Tag 與分類標準化：唯一詞彙來源、可見 Tag 精簡；CI 會讀 | **收錄、改 Tag 前必讀** |
| `docs/resource-layer-rules.md` | Resource 人類／Agent 雙層閱讀與雙向對應契約；CI 會讀 | **收錄或修改 Resource 前必讀** |
| `docs/skill-content-rules.md` | Skill 的閱讀順序、資料模型、Release Gate | 收錄或修改 Skill 時 |
| `docs/knowledge-layers.md` | 六種 Entity 的保留邊界、Combination 何時才建、萃取步驟 | 決定建哪一類、要不要建 Combination 時 |
| `docs/repo-content-rules.md` | 純 GitHub Repo 的理解／重建／組合規格與 `repoGuide` 欄位 | 深度拆解 Repo 時 |
| `docs/prompt-content-rules.md` | Prompt 的閱讀順序、`promptGuide` 欄位、原始版與改良版分離 | 收錄或修改 Prompt 時 |
| `docs/knowledge-diagram-rules.md` | 圖解的教學價值 Gate、`data/knowledge-diagrams.json` 欄位、驗收 | 新增或修改圖解時 |
| `docs/learning-content-rules.md` | 教學型 Resource 的固定章節結構、文字品質與去重、排版驗收 | 寫教學型 Resource 的導讀時 |
| `docs/classification-rules.md` | 分類三維度：Domain × Format × Capability | 決定 `classification` 時 |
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
