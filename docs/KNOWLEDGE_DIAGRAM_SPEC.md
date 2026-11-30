# Knowledge Diagram Spec｜視覺知識交付

## 目的

將有助於理解原理、結構、比較、資料流、操作與驗收的圖解留在正式知識庫，而非只存在 ChatGPT 回報或 Session 中。圖解的來源資料應可編輯、版本管理及重建；以人能看懂為主，不為每筆資料硬造圖。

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
4. `node --test scripts/test-knowledge-diagrams.mjs` 檢查來源 ID、資料、渲染、HTML escape 及入口。P1 Browser smoke 核對實際九張圖及 index/v2/Knowledge Explorer 在 375/430/768/1440px 的排版。截圖留供視覺確認；自動化通過不代表人工設計品質或第三方整合已驗。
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
