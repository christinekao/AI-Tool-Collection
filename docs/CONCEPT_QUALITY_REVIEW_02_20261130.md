# Knowledge Quality Review 02｜精確圖文去重與記憶原理邊界（2026-11-30）

基準 main 4e05f66260f376cb386f23261b6bde063a8ccc91；#162 三項 CI 通過且已合併，更新後 Pages 46348737381 成功；#163 validate / unit 通過，已合併（19 張）。#163 部署與 live smoke 仍需核對。

## 圖文覆蓋試行
- System-1 Decision Layer 方法 4：完整涵蓋於 system1-escalation-gate，保留其他四項方法及所有定義、限制、案例與驗收。
- 兩個應用（index/v2 catalog、Knowledge Explorer）共用 renderConcept；不更動 Canonical。
- 使用完整圖解 SHA-256 與原方法精確文字 guard。圖缺失、內容不符、版本變動、重複 ID、無 Web Crypto 或網路錯誤皆保留全文。
- 新增單元、三入口 Browser regression；實際 CI 與 Pages 驗收尚待。沒有宣稱其他 18 張圖已去重。

## 七個記憶 Concept 的語意邊界初審

| Concept | 獨立知識責任 | 與其他頁重疊的部分／下一次整合判斷 |
|---|---|---|
| persistent-agent-memory | 跨 Session 持久化、寫入／查詢／生命週期 | 保存內容、撤回與重試是基礎；其他頁不重講整套生命週期 |
| file-first-memory-source-of-truth | 指定資料域的權威檔案、衍生索引重建 | 保留檔案版本、權威與索引同步；不宣稱所有即時狀態用檔案 |
| cross-agent-shared-memory | 多個 Agent 的一致讀寫、並行衝突、身份隔離 | 與持久化共用 ID/版本，但保留交易、撤回傳播及雙 Agent 驗證 |
| cross-agent-memory-portability | 版本化交換、匯入、權限、接續前核對 | 與共享有重疊但共享不等於移植；保留 Host adapter、unknown fields、撤回及在途操作核對 |
| memory-observability | 可追溯寫入、檢索、載入、引用與影響 | 來源/版本共用；保留被載入不代表因果、保留 log 與刪除政策衝突 |
| progressive-context-recall | 依任務決定索引、摘要、完整來源展開 | 保留逐層預算、停止、回查與漏召回測試；不重新定義持久化 |
| outcome-weighted-agent-memory | 結果訊號調整經驗排序 | 與 observability 共用使用事件，但保留結果標籤、decay、穩定事實與失敗證據差異 |

初審讀取七筆 definition、methods、tradeoffs（完整 Canonical 已讀取）；均有獨立知識責任，不合併 ID，不增刪正式引用。共用治理要求目前保留各自特定技術語境，尚未逐主張重構，不能宣稱全量去重完成。另讀 cross-agent-harness-portability 確認設定轉譯與記憶交換的邊界，未列入七筆計數。

下一步：先完成本批 CI／部署；再逐組實作正文整合與逐項圖文覆蓋審查。733 條雙向證據、443 候選不變；未執行外部工具。
