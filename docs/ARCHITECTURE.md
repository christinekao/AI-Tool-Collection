# 架構

| 元件 | 位置 | 做什麼 |
|---|---|---|
| 正式資料（Source of Truth） | `data/{resources,skills,prompts,concepts,workflows,combinations}/<id>.json` | 六類 Canonical，一筆一檔 |
| 策展層 | `data/problems/`、`data/workflow-recipes/` | Problem 與 Workflow 範本，不是第七種 Entity |
| 建置 | `scripts/build-v2.mjs` | 讀 Canonical，產生 catalog、manifest、knowledge-graph、tag-index |
| 驗證 | `scripts/validate-v2.mjs`、`scripts/check-intake-gate.mjs`、`scripts/test-*` | 檢查 Schema、Typed Reference、收錄關卡 |
| 網站 | `index.html`、`knowledge.html`、`playground.html`、`ask.html`、`v2.html` 與其 `*-app.js`／`*.css` | 靜態頁，瀏覽器讀 `data/catalog-v2.json` 與 `data/knowledge-graph-v1.json` |
| CI | `.github/workflows/` | 資料驗證、收錄關卡、Pages 冒煙測試、Pages 發布 |

資料流：`data/*/*.json` →（build-v2）→ catalog／manifest／graph／tag-index →（靜態頁讀取）→ GitHub Pages。

邊界：`data/catalog-v2.json` 是建置產物，不進 git（D-008）；網站發布時由 Actions 先建置。網站不執行、不安裝收錄的第三方工具。
