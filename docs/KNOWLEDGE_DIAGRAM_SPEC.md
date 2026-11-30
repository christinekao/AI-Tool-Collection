# Knowledge Diagram Spec｜視覺知識交付

## 目的

將有助於理解原理、結構、比較、資料流、操作與驗收的圖解留在正式知識庫，而非只存在 ChatGPT 回報或 Session 中。圖解的來源資料應可編輯、版本管理及重建；以人能看懂為主，不為每筆資料硬造圖。

## 教學價值 Gate（使用者確認）

圖解不是裝飾或文字卡片化。每次新增／改寫先回答「讀者能從圖中更快看懂哪個原本難理解的問題？」只有能清楚呈現機制、因果、比較、責任邊界、決策分支、時序或回饋，才新增圖；不因數量、排版一致或完成率強制補圖。

- 先選與問題匹配的表現形式：分層表示資訊深度或責任；並列表示比較／互補；有向連線表示已說明的依賴、因果或時序；分支表示不同條件與結果。不得用箭頭暗示未證關係。
- 圖應有具體例子、對比或關鍵限制，讓讀者能從圖做出至少一項推導或判斷；不要只把標題及文字段落放進方框。
- 檢查重複：既有圖或簡短文字已清楚時，保留文字並記錄不另畫的理由。共用圖可由既有知識來源導覽，不複製。
- 驗收分兩層：資料／渲染測試與獨立教學語意／視覺審查；自動化只確認結構、可讀性與安全，不能證明學習效果。

## 圖文分工與底層去重

遵守 [Unified Intake：知識整合與去重 Gate](UNIFIED_INTAKE_POLICY.md)。圖解是閱讀資產，而非第二套獨立的事實來源。先重構正式內容，將新增資訊整合至原有欄位；不同版本及原始證據留在來源／Git 歷史，不在現行正文堆疊同義敘述。

- 定義用簡短文字；圖解承擔機制、差異、依賴、決策與推導；操作步驟、細節、適用條件、例外、來源及驗收僅補充尚未表達的資訊。
- 逐項審查圖解與正文覆蓋的主張；只對完整涵蓋且不含額外限制的文字做閱讀層去重，保留未涵蓋資訊。跨頁可連結既有圖解，不重畫同一原理。
- 不以字數或圖數作為品質指標；同義重述不能因分屬 Human／Agent Layer、不同欄位或圖解而視為新增知識。底層結構化資料保留獨立主張、技術契約與來源，不追加完整舊文。
- 若圖解未載入、與目前知識版本不一致或覆蓋不完整，必須保留文字。後續實作應採經審查的明確對應，而非自動相似度刪文。
- 驗收以讀者能理解、比較、判斷及應用為標準；可在不增加正文長度的情況下增進理解。選擇性圖文去重試行已於第二批實作，僅適用明確審查的對應，不能視為全部頁面已去重。

## 收錄與閱讀規格

- Concept：原理、機制、責任邊界、關係或比較。置於「概念定義」之後、「解決方法」之前。
- Resource：當現有技術證據足以說明能力時，可用架構或輸入→處理→輸出；不可補猜程式實作。
- Combination：成員如何互補、交換契約與取捨；不是固定執行順序。候選須標示「未實測」，不得自動升格為正式 Combination。
- Workflow：階段、資料流、決策、失敗與驗收，與既有 stages 一致。
- 本次 MVP 實作 Concept 詳情；Resource／Combination／Workflow 的圖解顯示及補齊仍屬後續工作。

## 結構化來源

`data/knowledge-diagrams.json` 是可編輯的圖解閱讀資產，schemaVersion=1。它不屬於第七種 Canonical Entity，不寫入 Catalog、不參與 Graph 建邊，也不改變正式 Entity 的 schema、ID、Tags、分類或 Typed References。

每張圖包含：

| 欄位 | 用途 |
|---|---|
| id | 穩定且唯一的圖解 ID |
| owner | 圖解展示所在的既有 Concept ID |
| sourceConceptIds | 已有原理來源；僅供閱讀導覽，不生成 Graph Edge |
| kind | principle 或 candidate |
| title、groups | 圖名與分組 |
| groups[].rows[].nodes | 同列的並行／比較／衍生節點，每項含 title、detail、可選 role |
| rows[].connection | 下一列的關係文字，避免箭頭無語意；末列不填 |
| takeaway、boundary | 核心原理與適用／證據邊界；候選須明標未實測 |

使用 `knowledge-diagrams.js` 與 `knowledge-diagrams.css` 共用渲染，不儲存不受控 HTML、不依賴外部圖表 CDN。資料缺失時維持原本 Canonical 內容可閱讀；不以圖解載入失敗阻擋其他知識。

## 驗收標準

1. 每張圖至少有一項相對於文字的教學價值；不重複、不裝飾、不引入超出原理的事實。
2. 圖中來源、ID、方向、責任及限制與正式文字一致；非固定順序使用並列，組合候選不寫正式引用。
3. 圖解需保留可閱讀的文字節點、關係與證據邊界；具來源入口、可重建的資料、無任意 HTML。
4. `node --test scripts/test-knowledge-diagrams.mjs` 檢查來源 ID、資料、渲染、HTML escape 及入口。P1 Browser smoke 核對所有已收錄圖及 index/v2/Knowledge Explorer 在 375/430/768/1440px 的排版。截圖留供視覺確認；自動化通過不代表人工設計品質或第三方整合已驗。
5. 發布後核對 GitHub Pages；不把 PR 提交當正式發布。

## 初始遷移範圍

依本次對話可回查的九張既有圖解重建（原先為 ChatGPT 內嵌圖，本站重新渲染、非像素逐張複製）：

| 圖解 | 所在 Concept |
|---|---|
| Skill 工作契約 | reusable-agent-skills |
| Agent 四項核心責任 | agent-runtime-harness |
| Reliable Historical Analysis | point-in-time-retrieval |
| Consistent AI Video Production | episodic-character-asset-consistency |
| Heterogeneous Model Review | heterogeneous-model-review |
| Semantic Layer for AI | semantic-layer-for-ai |
| Reliable Enterprise AI Knowledge System | retrieval-grounded-knowledge-layer |
| Cross-Agent Project Continuity | cross-agent-memory-portability |
| File-First Memory Source of Truth | file-first-memory-source-of-truth |

已改善的 54 個 Concept 後續仍需逐項檢查是否真的需要補圖；本次只遷移九張既有圖解，不宣稱全部已完成視覺補強。剩餘 Concept 改善依現有 handoff 續作，並納入圖解判斷。四張 Combination 候選留於閱讀圖解，不建立正式 Combination 或 Graph Edge。第三方工具皆未實測。

## 第十批圖解判斷

新增五張具明確教學問題的圖：漸進召回深度、受控 Prompt 比較、Agentic CI 信任邊界、Coding Stack 責任分類、SQL Join 技能遷移。Reflective Agent Learning 暫不另畫，避免與技能遷移／記憶流程重複；保留文字與來源。共 14 張，未將圖解數量設定為內容完成條件。

## 第二批｜精確覆蓋試行

`KnowledgeDiagrams.renderConcept(record)` 同時產出圖解及閱讀層方法，三個詳情入口使用同一結果。第一個審查對應為 System-1 Decision Layer 第四項方法：低信心、資料缺失、衝突、高風險升級、升級判斷驗收及獨立授權，均在 system1-escalation-gate 圖中表達。

只在原始資料中 diagram ID 僅出現一次（含結構無效、owner 或 kind 不符的重複紀錄），且唯一圖解結構合法、owner 與 kind 符合審查對應、SHA-256 與審查版本一致、Canonical 方法文字完全相同且只出現一次、圖已產出 HTML 時省略該項。任何缺圖、變更、重複、網路錯誤或不支援 Web Crypto 皆保留完整方法。SHA 用於版本核對，並非外部來源可信度判定。審查對應中的原文字串僅作版本 guard，不是另一份可供檢索的知識。底層 Canonical、Catalog、Graph、索引與其他欄位不變；不以相似度自動刪文。新增對應需逐項語意覆蓋審查、單元及真實入口回歸。

## 正式站驗收補強（2026-11-30）
舊版測試在 index 逐圖查內容，但僅 file-first 代表圖在三個入口跑四尺寸，不能算全部交叉覆蓋。新版對每張圖在 index、v2、Knowledge Explorer 逐一核對圖名、節點數、限制、候選標示、來源連結與 375/430/768/1440px 頁面／圖形／節點溢位；19圖時共228個組合。index 每圖保留兩尺寸的 viewport 截圖（不是整張長圖）；Live Pages Smoke 同步保留正式站截圖並由測試檔變更觸發。機械測試、正式發布、獨立閱讀品質仍分開驗收。