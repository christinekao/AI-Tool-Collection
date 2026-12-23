# 操作 — AI Tool Collection

元件、資料流與各 workflow 的內容見 [ARCHITECTURE.md](ARCHITECTURE.md)；這裡只寫怎麼啟動、部署和排除故障。

## 啟動

需要 Node.js 22（和 CI 同一版），沒有套件要安裝。網頁在 `src/`、資料在 `data/`，發布時才併到同一層，所以本機預覽也要先併好：

```bash
node scripts/build-v2.mjs
rm -rf local/site && mkdir -p local/site && cp src/* local/site/ && cp -r data local/site/data
python3 -m http.server 8080 --bind 127.0.0.1 --directory local/site
```

開 http://127.0.0.1:8080/ 。改了 `src/` 或 `data/` 要重做前兩行；`local/` 不進 git，隨時可刪。

## 部署

| 項目 | 內容 |
|---|---|
| 平台 | GitHub Pages，專案 `christinekao/AI-Tool-Collection` |
| 網址 | https://christinekao.github.io/AI-Tool-Collection/ （沒有自訂網域） |
| 觸發 | push 到 `main`（合併 PR）自動跑 `pages.yml`；也可以在 Actions 手動執行 Deploy Pages |
| 建置與輸出 | `node scripts/build-v2.mjs`；`src/*` 和整個 `data/` 放進 `_site/` 發布，`docs/` 不發布 |
| 環境變數、密鑰 | 無 |
| 只存在 GitHub 後台的設定 | Settings → Pages 的 Source 是「GitHub Actions」；`main` 受保護：必須經 PR，且 `check` 通過 |

新增網頁會讀的檔案時，放在 `src/` 或 `data/`；放在別處不會被發布，線上會 404。

### 上線後確認

1. 最新一次 Deploy Pages 成功，而且兩個指令印出的 commit 相同。這一步才能確認所有檔案都已發布：
   ```bash
   git fetch origin && git rev-parse origin/main
   ```
   ```bash
   gh run list --workflow pages.yml --branch main --limit 1 --json headSha,status,conclusion
   ```
2. 線上的六類資料、網頁索引和主要頁面檔與目前的 checkout 相同（先切到最新的 `main`）。沒有比對的檔案，例如 `data/problems/` 和部分 CSS，以第 1 步為準：
   ```bash
   node scripts/build-v2.mjs && node scripts/wait-playground-release.mjs
   ```

### 回滾

用 PR 還原出問題的 commit，合併後會自動重新部署；不改寫歷史、不直接 push `main`：

```bash
git fetch origin
git switch -c fix/revert-<主題> origin/main
git revert <commit>
```

要還原的是 merge commit（兩個 parent）時，改用 `git revert -m 1 <commit>`。接著 push 分支、開 PR，`check` 通過後合併，再照「上線後確認」檢查。

## 故障排除

| 症狀 | 先看 |
|---|---|
| 頁面開得起來但沒有資料，或資料檔 404 | 本機：有沒有跑 `build-v2.mjs`、有沒有照「啟動」併到同一層。線上：最新的 Deploy Pages 是否成功、Pages 的 Source 是否仍是 GitHub Actions |
| 線上還是舊內容 | Deploy Pages 是否還在跑；GitHub Pages 有快取，頁面程式改了要一起更新 `?v=` 版本字串；改 `playground-app.js` 的版本時，`scripts/wait-playground-release.mjs` 的 `signature` 也要改成一樣，否則上線後確認會失敗 |
| `scripts/check --full` 顯示略過瀏覽器測試 | `node tests/find-chrome.mjs` 找不到 Chrome 或 Chromium；CI 一定會跑 |
