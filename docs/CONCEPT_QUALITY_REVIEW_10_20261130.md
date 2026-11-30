# Knowledge Quality Review 10｜Learning & Reference（2026-11-30）

基準 `1dde0cae29a299031fbdab60810bf037cc7ceb2b`。#169 主線 P1 46370104695、Catalog Sync 46370104849、V2 46370104825、Intake 46370104848、更新後 Pages 46370148751 成功。#170 對齊 main 後三項 CI 通過且合併 5a750be81b0b37ef93e5cadc9b97d194c2a03015，正式站另驗。#171 原 head 三項 CI 通過，八個變更路徑以 Git blob identity 核對無衝突，非強制合併 commit 1dde0cae29a299031fbdab60810bf037cc7ceb2b 已對齊 main，新 head 尚未全部通過；本批暫疊於此，不得先合併。

六種責任：人類新情境獨立推導、Agent 跨任務規則改善、Prompt 受控比較、實際應用架構研究、跨案例共同機制、單次參考特徵到生成契約。兩種 Pattern Mining 保留獨立 ID，應用研究是具體資料／狀態／架構／原型適配視角，共通研究方法非重複實體合併授權。原來源與授權缺口不提升驗證狀態。

| Concept（固定原版） | 正文字符改前→改後 | 知識點對照（改後欄位） |
|---|---:|---|
| [cognitive-skill-transfer-loop](https://github.com/christinekao/AI-Tool-Collection/blob/1dde0cae29a299031fbdab60810bf037cc7ceb2b/data/concepts/cognitive-skill-transfer-loop.json) | 935→843 | 原定義的完成工作≠遷移→反模式1、3與驗收3；原方法5流暢非掌握→反模式3；原方法6新案例驗收→驗收3，安全練習與節奏保留；SQL Join、Power Automate及既有例證不改。 |
| [reflective-agent-learning](https://github.com/christinekao/AI-Tool-Collection/blob/1dde0cae29a299031fbdab60810bf037cc7ceb2b/data/concepts/reflective-agent-learning.json) | 952→827 | 原定義的反思非改善證明→反模式4、方法4；禁止改寫政策及猜測偏好→反模式1；原方法6隔離保留；保留假設、獨立比較、版本化召回、撤回與原始觀察。 |
| [prompt-to-output-comparative-learning](https://github.com/christinekao/AI-Tool-Collection/blob/1dde0cae29a299031fbdab60810bf037cc7ceb2b/data/concepts/prompt-to-output-comparative-learning.json) | 739→664 | 原定義模型隨機性與素材、設定影響→方法1、2及驗收2；保留盲評、重複生成、失敗成本、因果限制及新素材驗證；原 Resource 引用不改。 |
| [reference-application-pattern-mining](https://github.com/christinekao/AI-Tool-Collection/blob/1dde0cae29a299031fbdab60810bf037cc7ceb2b/data/concepts/reference-application-pattern-mining.json) | 951→872 | 原定義相對一般模式研究的獨特範圍保留；單一成熟應用或目錄非驗證→反模式1、3；保留至少兩應用、原型適配、來源及不搬用未授權內容。與 reference-backed-pattern-mining 保留獨立 ID。 |
| [reference-backed-pattern-mining](https://github.com/christinekao/AI-Tool-Collection/blob/1dde0cae29a299031fbdab60810bf037cc7ceb2b/data/concepts/reference-backed-pattern-mining.json) | 854→777 | 原定義非複製外觀／熱門 Prompt、目錄非萃取→反模式1、3；比較維度與可驗收證據→方法1–4；保留個別資產與正式知識層界線。原三個情境及 Resource 引用不改。 |
| [reference-as-prompt-evidence](https://github.com/christinekao/AI-Tool-Collection/blob/1dde0cae29a299031fbdab60810bf037cc7ceb2b/data/concepts/reference-as-prompt-evidence.json) | 976→869 | 原定義的排版、比例、色彩角色、互動與動作→方法2；觀察不等於權利及產品功能→方法4、反模式3；保留可創作範圍、來源不變量與跨案例另驗。 |

正文字符（同前批九欄位 JS 字串長度，不含 metadata）：5407→4852，非品質指標。原 ID、來源、案例、情境、signals、coreProblem、Tags、分類、Typed References、欄位集合及未實測狀態保留。

圖文審查：cognitive-transfer-evidence 已以 SQL Join 示範預測／實驗／新題遷移，未完整涵蓋學習缺口分類、高風險安全練習與學習紀錄。controlled-prompt-comparison 已示範 baseline／variant、比較及新素材驗證，未涵蓋完整環境契約、盲評及未控制變因紀錄。兩圖保留；其他四筆不重畫同義流程；19 圖及既有精確覆蓋規則不變，不隱藏新文字。獨立閱讀、真實學習成效與第三方整合均未驗。

寫入前核對保護欄位、結構及驗收問句；CI 與部署另驗。累計 49/68 已提交，尚餘19。下一批 Design & Interface：component-primitives-design-system、explicit-visual-system、design-to-code-loop、motion-interaction-layer、outcome-first-minimal-brief-ai-web-design、web-to-desktop-application-shell（開始前再次核對 ID）。733 雙向證據、443 候選維持；Combination 0/17、Workflow 0/36。
