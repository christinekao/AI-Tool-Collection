# Concept Improvement 04｜路由、隱私、時間及跨鏡驗收（2026-11-30）

基準 main `969c51e75ca3f10ca53874cce6d6a5956d8a52e4`。#152 已合併並完成主線 P1、V2、Intake、Catalog Sync 及更新後 Pages 46288187318。開始本分支時 #153 的資料驗收及 Intake 通過、P1 瀏覽器測試未完成；為避免共用 handoff 衝突，本輪獨立分支，不修改前一批六個 Concept 或共用 handoff。

| Concept | S/P/W | 改善 |
|---|---:|---|
| capability-cost-routing | 5/7/2 | 任務必要能力、總成本、品質、資料政策、fallback 及停止條件 |
| local-first-sensitive-data-processing | 1/7/2 | 可信端點、最小化、再識別風險、外送及暫存驗收；本機不等於安全 |
| episodic-character-asset-consistency | 0/6/2 | 穩定 ID、版本、故事狀態、逐鏡驗收；保留五個 exampleRefs 並限制主張 |
| robust-backtest-validation | 0/5/2 | 時間隔離、樣本外、成本、試驗紀錄、穩定性；不宣稱投資效果 |
| point-in-time-retrieval | 1/2/2 | 當時可得、發布、收錄、修訂與 as_of 負例 |
| continuity-driven-motion-design | 1/1/2 | Beat 狀態、視覺因果、音畫、前後影格及實際看片 |

共 48 條既有出向配對（S8/P28/W12），沿用原判定，不重新評級。尤其角色一致性與穩健回測均無 S；內容改善是提出可核對的原理與驗收方法，不是補成已證實工具能力。角色一致性的 WaooWaoo 反向及出向 W 維持待裁決。

六份 Canonical JSON 保留全部原有欄位、ID、分類、Tags、source、typed refs；所有情境維持「示意：」、風險含「未實測」、verification not-tested、每筆四個驗收問題。不降低測試標準、不新增 schema 或正式引用。既有案例、方法完整留於固定版本，下列另保存原始案例清單。

## 原始案例與來源追溯

### capability-cost-routing

[完整原始欄位及方法](https://github.com/christinekao/AI-Tool-Collection/blob/969c51e75ca3f10ca53874cce6d6a5956d8a52e4/data/concepts/capability-cost-routing.json)

原始例子（歷史線索，非完整實作證明）：

- OmniRoute
- Sol/Terra/Luna orchestration
- Orca
- Laya
- irons163/orchestrate-sol-terra-luna
- irons163/three-tier-agent-orchestrator
- codex router

### local-first-sensitive-data-processing

[完整原始欄位及方法](https://github.com/christinekao/AI-Tool-Collection/blob/969c51e75ca3f10ca53874cce6d6a5956d8a52e4/data/concepts/local-first-sensitive-data-processing.json)

原始例子（歷史線索，非完整實作證明）：

- PII Guard

### episodic-character-asset-consistency

[完整原始欄位及方法](https://github.com/christinekao/AI-Tool-Collection/blob/969c51e75ca3f10ca53874cce6d6a5956d8a52e4/data/concepts/episodic-character-asset-consistency.json)

原有 exampleRefs：[{"type":"resource","id":"chatfire-ai-huobao-drama"},{"type":"resource","id":"hbai-ltd-toonflow-app"},{"type":"resource","id":"forget-c-jellyfish"},{"type":"resource","id":"waooai-waoowaoo"},{"type":"resource","id":"hkuds-vimax"}]。全部保留。Huobao、Toonflow、Jellyfish、VIMAX 為部分支持；WaooWaoo 為證據不足，雙向修正待裁決。五個引用皆非已驗證跨鏡一致性。

### robust-backtest-validation

[完整原始欄位及方法](https://github.com/christinekao/AI-Tool-Collection/blob/969c51e75ca3f10ca53874cce6d6a5956d8a52e4/data/concepts/robust-backtest-validation.json)

原始例子（歷史線索，非完整實作證明）：

- Blave Agent

### point-in-time-retrieval

[完整原始欄位及方法](https://github.com/christinekao/AI-Tool-Collection/blob/969c51e75ca3f10ca53874cce6d6a5956d8a52e4/data/concepts/point-in-time-retrieval.json)

原始例子（歷史線索，非完整實作證明）：

- Hermes BackSearch

### continuity-driven-motion-design

[完整原始欄位及方法](https://github.com/christinekao/AI-Tool-Collection/blob/969c51e75ca3f10ca53874cce6d6a5956d8a52e4/data/concepts/continuity-driven-motion-design.json)

原始例子（歷史線索，非完整實作證明）：

- OneTake

## 後續

本分支新增六個內容改善，連同前兩批及 #153 為 24 個已提交候選（不可提前計為已發布）。合併順序先 #153，再本分支完整 CI，後續同步 handoff、查證主線 Catalog Sync 與 Pages；不重複 Resource 審查。正式 refs 增刪或遷移另行受控裁決。
