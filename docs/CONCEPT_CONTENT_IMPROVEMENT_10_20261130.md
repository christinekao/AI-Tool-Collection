# Concept Improvement 10｜召回、學習、CI 與 Coding Stack（2026-11-30）

基準 main `b5745dd49d857a68e32dc06dfcaf6ccae1304f1b`；#159 主線 P1、V2、Intake、Catalog Sync 及更新後 Pages 46344910503 成功。#160 P1 46344979605、V2 46344979601、Intake 46344979584、Live Pages Smoke 46344979557 成功並合併；圖解正式發布另驗。

| Concept | S/P/W | 改善 | 圖解判斷 |
|---|---:|---|---|
| progressive-context-recall | 1/1/0 | 分層召回、展開條件及回查 | 補圖：不同讀取成本與必要展開條件 |
| prompt-to-output-comparative-learning | 1/1/0 | baseline、控制變因、反例及保留樣本 | 補圖：同輸入雙路比較及新案例驗證 |
| reflective-agent-learning | 1/1/0 | 反思候選與經驗證知識、撤回 | 本輪不另畫；文字能清楚說明，避免與技能遷移迴圈重複 |
| agentic-ci-workflow-compilation | 1/0/0 | 宣告來源、編譯、模型提案與獨立寫入 | 補圖：編譯與 Runtime 的信任邊界 |
| ai-coding-stack-agent-ade-model-gateway-spec-architecture-knowledge | 0/0/0 | 五種責任非強制五層 | 補圖：五種責任並列，不能誤畫成順序 |
| cognitive-skill-transfer-loop | 1/0/0 | 預測、證據、遷移、降低引導 | 補圖：學習者獨立預測及新情境驗收 |

共 8 條既有出向配對（S5/P3/W0）；Coding Stack 的三個反向部分支持保留。已新增五張圖解，另有一筆不新增圖的理由。既有 ID、欄位、分類、Tags、source、typed refs、情境、tradeoffs 全部保留；原始例子如下，風險含「未實測」，verification not-tested。所有圖解均為教學契約而非第三方驗收。

## 原始案例追溯

### progressive-context-recall

[原始完整欄位與方法](https://github.com/christinekao/AI-Tool-Collection/blob/b5745dd49d857a68e32dc06dfcaf6ccae1304f1b/data/concepts/progressive-context-recall.json)

原有 exampleRefs：[{"type":"resource","id":"amp-agent-memory-protocol"}]（不變）。

### prompt-to-output-comparative-learning

[原始完整欄位與方法](https://github.com/christinekao/AI-Tool-Collection/blob/b5745dd49d857a68e32dc06dfcaf6ccae1304f1b/data/concepts/prompt-to-output-comparative-learning.json)

原有 exampleRefs：[{"type":"resource","id":"skillry-opus-5-5-video-pattern-library"}]（不變）。

### reflective-agent-learning

[原始完整欄位與方法](https://github.com/christinekao/AI-Tool-Collection/blob/b5745dd49d857a68e32dc06dfcaf6ccae1304f1b/data/concepts/reflective-agent-learning.json)

- Hindsight

### agentic-ci-workflow-compilation

[原始完整欄位與方法](https://github.com/christinekao/AI-Tool-Collection/blob/b5745dd49d857a68e32dc06dfcaf6ccae1304f1b/data/concepts/agentic-ci-workflow-compilation.json)

- GitHub Agentic Workflows

### ai-coding-stack-agent-ade-model-gateway-spec-architecture-knowledge

[原始完整欄位與方法](https://github.com/christinekao/AI-Tool-Collection/blob/b5745dd49d857a68e32dc06dfcaf6ccae1304f1b/data/concepts/ai-coding-stack-agent-ade-model-gateway-spec-architecture-knowledge.json)

- 一份 OpenSpec 變更說明交給 Orca 開三個 Worktree，分別使用三個 Coding Agents 產出 diff，再由人工 Review 與測試決定採用哪個實作。

### cognitive-skill-transfer-loop

[原始完整欄位與方法](https://github.com/christinekao/AI-Tool-Collection/blob/b5745dd49d857a68e32dc06dfcaf6ccae1304f1b/data/concepts/cognitive-skill-transfer-loop.json)

- JIT Learning Loop

## 後續

六個 Concept 已修改，累計 60/68；已新增五張結構化圖解及教學價值 Gate，待讀回與 CI、合併及發布驗收。剩餘八個 Concept 續作，不重複 Resource 審查，不自動修改正式 refs。

## 正式發布缺口及修正

#160 Pages 46345521374 成功，主線 P1／V2 成功；Live Pages Smoke 46345521918 的 deployed Chromium 找不到 skill-contract。舊 HTTP gate 仍匹配舊版 knowledge-app query version，原 wait gate 只核對 Catalog 及 Playground marker，不能確認 UI-only release 已同步。此為已確認的驗收缺口，尚不能斷言是唯一根因。本批強化 release wait 以精確比較七個 UI assets 與 diagram JSON，再檢查 HTTP 及真實 Chromium；PR 維持既有站 baseline，不降低瀏覽器要求。待 CI 及正式網站實證。

## 使用者確認：知識整合而非追加

新增 Unified Intake 的知識整合與去重 Gate 及圖文分工規格；後續改寫先核對獨立知識點，整合進既有欄位，不在正文追加同義解釋。歷史以固定 Git 版本回查。選擇性閱讀層去重尚未實作，68 筆全面語意去重尚待驗收。

#161 舊 head 的 Live Intent Knowledge QA 46346279363 失敗原因為正式站沒有 PR 新圖 progressive-recall-depth。PR 的 live baseline 應對 base checkout，而候選完整測試使用本地 checkout；main 的精確 release gate 及 deployed Chromium 不變。此輪修正 workflow，不將未發布內容當作正式站缺陷。
