# Workflow Quality Review 06｜Data, Operations & Security（2026-11-30）

固定基準 `34490d277640cb8f5492fa857329373b802d957e`（#187 修正後 head）。#186 部署成功，主線 Live 重驗；#187 原三項 CI 成功，P1 在瀏覽器 waitFor 出現 Uncaught，已補 body readiness 與診斷；不降低斷言，根因仍待確認。本批依序合併。

八筆獨立 Workflow，共 52 階段，原有 100 項輸出、全部原文及非空 Gate 保留；補 10 個缺失 Gate。保留 ID、title、順序、uses、unresolvedUses、正式引用、goal、notes、來源、Tags、分類及專屬欄位。重讀八筆 Workflow 與九筆 Resource 的用途、限制；未重新核實上游版本、其他引用全文或實際第三方運行。

| 固定原版 | 階段 | 補強責任 |
|---|---:|---|
| [evidence-gated-trading-automation](https://github.com/christinekao/AI-Tool-Collection/blob/34490d277640cb8f5492fa857329373b802d957e/data/workflows/evidence-gated-trading-automation.json) | 6 | 固定資料版本、樣本與計算口徑，先完成獨立驗證及模擬風控；實盤一律預設關閉，另行取得明確授權。 |
| [ibkr-weekly-export-risk-adjusted-review](https://github.com/christinekao/AI-Tool-Collection/blob/34490d277640cb8f5492fa857329373b802d957e/data/workflows/ibkr-weekly-export-risk-adjusted-review.json) | 5 | 先以已授權匯出對帳，明示公式、頻率、樣本及資料不足，再產生可追溯圖表與人工覆核報告。 |
| [policy-first-reversible-ai-email-triage](https://github.com/christinekao/AI-Tool-Collection/blob/34490d277640cb8f5492fa857329373b802d957e/data/workflows/policy-first-reversible-ai-email-triage.json) | 10 | 保留原六級優先順序及單一寫入邊界；保護預設、最小資料、版本綁定核准、逐封讀回與回復先於自動化。 |
| [scope-first-ai-pentest-remediation-loop](https://github.com/christinekao/AI-Tool-Collection/blob/34490d277640cb8f5492fa857329373b802d957e/data/workflows/scope-first-ai-pentest-remediation-loop.json) | 6 | 聚焦自有或書面授權環境的防禦審查、證據分級、最小修補及回歸；無授權或安全條件不足即停止。 |
| [shared-agent-memory-feedback-loop](https://github.com/christinekao/AI-Tool-Collection/blob/34490d277640cb8f5492fa857329373b802d957e/data/workflows/shared-agent-memory-feedback-loop.json) | 6 | 以授權私有儲存及版本化來源記錄記憶，任務前查有效性，任務後保存可回查 outcome；更新排名不改寫事實。 |
| [taiwan-stock-ai-pine-research-and-backtest](https://github.com/christinekao/AI-Tool-Collection/blob/34490d277640cb8f5492fa857329373b802d957e/data/workflows/taiwan-stock-ai-pine-research-and-backtest.json) | 6 | 以固定股票池、行情時點及可審查公式進行研究；模擬評估樣本外與成本敏感度，不輸出真實交易指令。 |
| [verification-first-agent-inner-loop](https://github.com/christinekao/AI-Tool-Collection/blob/34490d277640cb8f5492fa857329373b802d957e/data/workflows/verification-first-agent-inner-loop.json) | 6 | 以版本化 Feature Map 及可重現的操作工具進行修改、觀察、修正、重跑；不符條件即阻擋並保留原證據。 |
| [zeabur-oss-ai-assisted-self-hosted-install-workflow](https://github.com/christinekao/AI-Tool-Collection/blob/34490d277640cb8f5492fa857329373b802d957e/data/workflows/zeabur-oss-ai-assisted-self-hosted-install-workflow.json) | 7 | 維持主機授權、來源完整性驗證、核准計畫、安裝診斷及本人註冊的分層 Gate；既有叢集或正式環境另審。 |

交易保持實盤預設關閉；IBKR 報表只做授權資料驗算；郵件分類不觸發永久刪除或自動退訂；資安限定自有／書面授權環境及防禦修補；記憶不可擴權；台股研究非下單；驗收保留失敗證據；Zeabur 本人管理私鑰及管理員註冊。未執行上述任何外部操作。

Graph、Audit06、19圖及 Combination 測試範圍不變。擴充 Workflow 結構與三入口瀏覽器測試（新增24頁，累計96頁）；CI、正式站、獨立閱讀另驗。下一批 G：Media & Communication 最後四筆。
