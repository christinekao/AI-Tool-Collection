# Workflow Quality Review 02｜Design & Media（2026-11-30）

固定基準 `9ce62a46844b158fcc3b1530998fbe19f11a4732`（#183），#181、#182 已合併；#183 四項 CI 已通過，改指 main 後須確認合併與正式站。本批四筆共 17 階段，原問題、策略、outputs、gate 全空；補齊各筆問題與策略及逐階段執行、產物、Gate。保留原 stage ID、title、順序、uses、unresolvedUses、原 goal、正式引用、分類、Tags、notes。工具相容性由同名 Combination 承擔；重讀四筆 Workflow、四筆 Combination 及 Audit06 對應四案例（21 成員候選）；沿用先前局部 Resource 審查，未重新讀取所有 Resource 或實測外部工具。

| 固定原版 | 階段 | 主要驗收 |
|---|---:|---|
| [generative-ui-stack](https://github.com/christinekao/AI-Tool-Collection/blob/9ce62a46844b158fcc3b1530998fbe19f11a4732/data/workflows/generative-ui-stack.json) | 4 | 先確定使用情境與設計規格，再建立可控元件及描述契約，最後在實際 renderer 驗證正常、異常與授權拒絕；不需要動態介面時保留固定 UI。 |
| [ai-vector-asset-code-stack](https://github.com/christinekao/AI-Tool-Collection/blob/9ce62a46844b158fcc3b1530998fbe19f11a4732/data/workflows/ai-vector-asset-code-stack.json) | 4 | 以授權來源與向量結構為起點，先檢查可編輯性與安全，再修改程式、選擇必要動效並在產品畫面驗收；維持原始及交付版本可追溯。 |
| [reference-agent-implementation](https://github.com/christinekao/AI-Tool-Collection/blob/9ce62a46844b158fcc3b1530998fbe19f11a4732/data/workflows/reference-agent-implementation.json) | 5 | 將參考拆解為可觀察規則，獨立保存產品事實與視覺方向，再依核准規格實作，最後以真實瀏覽器與可重現測試驗收。 |
| [agentic-video-production-stack](https://github.com/christinekao/AI-Tool-Collection/blob/9ce62a46844b158fcc3b1530998fbe19f11a4732/data/workflows/agentic-video-production-stack.json) | 4 | 以版本化腳本、素材 manifest、費用回執及時間碼管理媒體相依；分階段驗收素材、轉錄、剪輯工程及最終輸出，不推定工具可直接往返。 |

保留 19 圖、Graph 與 Audit06 review-only 矩陣，不新增正式邊。既有階段結構足以表達時序，暫不重畫。擴充原有結構 regression 與三入口瀏覽器驗收（新增12頁，累計30頁）；CI、正式站、獨立閱讀及第三方執行尚待驗。下一批 C：stack、web-research-agent-stack、local-pii-ai-processing-loop、system-1-system-2-agent-routing-stack、stateful-repository-agent-automation-stack。

## CI 修正
原 head 的 V2／P1／Live 三項通過；Unified Intake Gate run 46396454059、job 141771586097 四筆 classificationReason 太短。僅補分類保留理由，不改分類、不放寬 gate、不改階段或正式引用；新 head CI 待驗。
