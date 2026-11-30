# Knowledge Quality Review 13｜Remaining Concepts（2026-11-30）

基準 `ac4eddbf8e7623bfb528e09019fae2b621fdaaf6`。#172 主線 V2 46374932301、Catalog Sync 46374932610、Intake 46374932609、P1 46374932197、更新後 Pages 46374957753 成功。#173 三項 CI 通過並合併 fbcd655024108fa0f460df2c4291a845b4b51485，部署另驗。#174 原 head 三項 CI 通過，十個變更路徑以 Git blob identity 核對無衝突，非強制合併 commit ac4eddbf8e7623bfb528e09019fae2b621fdaaf6 已對齊 main，新 head 尚未全部通過；本批暫疊於此，不得先合併。

最後五種獨立責任：合法跨層軟體重建、來源視覺不變量、研究語意圖解、歷史回測偏誤及職缺來源治理。視覺抽象著重保持既有來源關係；研究圖解著重從研究主張建立可追溯語意結構；Reference as Prompt Evidence 著重將參考觀察轉成生成契約，非同義實體。Point-in-time retrieval 是可靠歷史資料的前提，回測另需樣本外與交易成本驗收。保留原有正式引用及各自責任。

| Concept（固定原版） | 正文字符改前→改後 | 知識點對照（改後欄位） |
|---|---:|---|
| [cross-layer-software-reconstruction](https://github.com/christinekao/AI-Tool-Collection/blob/ac4eddbf8e7623bfb528e09019fae2b621fdaaf6/data/concepts/cross-layer-software-reconstruction.json) | 846→773 | 原定義輸入／狀態／輸出／錯誤契約→方法1、4、5；未知原碼、UI 非完整控制流→反模式1、2；保留合法調查、靜態及動態證據、獨立重建及例外驗收。 |
| [evidence-preserving-visual-abstraction](https://github.com/christinekao/AI-Tool-Collection/blob/ac4eddbf8e7623bfb528e09019fae2b621fdaaf6/data/concepts/evidence-preserving-visual-abstraction.json) | 1032→910 | 原定義尺度、方向、拓樸、遮擋及色彩角色→方法2；原方法6四種驗收→驗收4，拓樸不等於照片空間→反模式3；保留來源對照、裝飾邊界、未知及降級。 |
| [research-to-structured-visualization](https://github.com/christinekao/AI-Tool-Collection/blob/ac4eddbf8e7623bfb528e09019fae2b621fdaaf6/data/concepts/research-to-structured-visualization.json) | 943→856 | 原定義觀察、推論、相關性、因果與未知→驗收2；美觀或匯出非正確證據→反模式1；原方法5完整資料及渲染核對→驗收3、4；保存原始研究及重建方法。 |
| [robust-backtest-validation](https://github.com/christinekao/AI-Tool-Collection/blob/ac4eddbf8e7623bfb528e09019fae2b621fdaaf6/data/concepts/robust-backtest-validation.json) | 1064→999 | 原定義歷史結果非收益保證、實績／技術分數／單次模擬非樣本外→反模式4；原方法6部署偏移與版本保留；保留時間切分、重疊、交易成本、重抽樣、多重試驗與失敗紀錄。 |
| [source-first-job-intelligence](https://github.com/christinekao/AI-Tool-Collection/blob/ac4eddbf8e7623bfb528e09019fae2b621fdaaf6/data/concepts/source-first-job-intelligence.json) | 1428→1332 | 原定義轉載、搜尋、重發及風險非開放／欺詐證明→反模式1、4；方法8保留風險排序及成效指標；保留 ATS provenance、Job Schema、fingerprint、soft-close、查詢語意、跨境遠端、唯讀與個資授權。 |

正文字符（同前批九欄位 JS 字串長度，不含 metadata）：5313→4870，非品質指標。原 ID、來源、案例、情境、signals、coreProblem、Tags、分類、Typed References、欄位集合及未實測狀態保留。

圖文審查：reliable-historical-analysis 為跨概念候選圖，未涵蓋完整時間切分、多重試驗、成本及敏感度；job-source-identity-validation 示範職缺來源、去重及投遞狀態，不涵蓋全部 query filter、薪資、跨境遠端、履歷證據與授權。保留全文。其餘三筆暫不重畫重複圖解，待全庫圖文複核。19 圖及精確覆蓋規則不變，未新增正式關聯。

寫入前核對保護欄位及驗收問句；第三方實作、授權、回測績效、真實職缺及投遞未實測。CI、部署及獨立語意／閱讀品質審查另驗。

本批完成後累計 68/68 筆提交；須另以全部報告與 Canonical ID 差集、逐批合併及部署證據確認。下一階段：先完成 #174、#175 的合併與主線驗收；全庫語意複核（責任重疊候選、共用前提與真正同義區別，未核准不合併 ID），19 張圖逐圖檢查覆蓋與 fallback，完成兩種閱讀入口的正式站抽樣。之後再依現有 17 Combination 的獨立組合契約、36 Workflow 的 stages 與驗收規格重建。733 雙向證據、443 候選維持；Combination 0/17、Workflow 0/36。
