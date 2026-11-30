# Knowledge Quality Review 11｜Design & Interface（2026-11-30）

基準 `b2c809096a312f8f803031883775f797048ec22f`。#170 主線 P1 46373270268、Catalog Sync 46373269997、V2 46373270170、Intake 46373270093、更新後 Pages 46373292577 成功。#171 對齊 main 後三項 CI 通過且合併 67f654f82da3c479c080d14e97caaf2c1ce45357，正式站另驗。#172 原 head 三項 CI 通過，八個變更路徑以 Git blob identity 核對無衝突，非強制合併 commit b2c809096a312f8f803031883775f797048ec22f 已對齊 main，新 head 尚未全部通過；本批暫疊於此，不得先合併。

六種責任：Primitive 是可組合元件與行為契約；Visual System 是視覺語意與例外規則；Design↔Code 是可追溯回饋與責任定位；Motion 是即時狀態轉換；Minimal Brief 是成果、固定限制與創意探索；Desktop Shell 是原生權限邊界。Constrained Generative UI 已於第八批處理，非同義實體。保留必要跨層前提，不因精簡而刪除安全、資料、SEO 或可及性條件。

| Concept（固定原版） | 正文字符改前→改後 | 知識點對照（改後欄位） |
|---|---:|---|
| [component-primitives-design-system](https://github.com/christinekao/AI-Tool-Collection/blob/b2c809096a312f8f803031883775f797048ec22f/data/concepts/component-primitives-design-system.json) | 1096→962 | 原定義視覺一致不證行為、元件庫非完整系統→反模式1；原方法5全部驗收項目→驗收2、4；保留 Token、元件狀態、registry、相容性、生成限制及權限。 |
| [explicit-visual-system](https://github.com/christinekao/AI-Tool-Collection/blob/b2c809096a312f8f803031883775f797048ec22f/data/concepts/explicit-visual-system.json) | 1223→1118 | 原定義具體色彩角色、層級、比例與動效→方法3；非參考圖／孤立元件／動畫函式集合→反模式2；原方法5真實裝置與狀態驗收→驗收4；版本、變更理由與回歸分工保留。 |
| [design-to-code-loop](https://github.com/christinekao/AI-Tool-Collection/blob/b2c809096a312f8f803031883775f797048ec22f/data/concepts/design-to-code-loop.json) | 1033→926 | 原定義同需求、元件狀態、可及性與行為比較→方法1、3及驗收1、2；一次性生成等非閉環→反模式2；原方法3狀態驗收→驗收2；保留差異責任、動畫條件及回滾。 |
| [motion-interaction-layer](https://github.com/christinekao/AI-Tool-Collection/blob/b2c809096a312f8f803031883775f797048ec22f/data/concepts/motion-interaction-layer.json) | 1207→1098 | 原定義的初始／目標、時序、取消恢復→方法2、4；效能及可及性→方法5、驗收3；函式庫、模板與影片非完整操作證明→反模式1；原方法6瀏覽器與影片參考核對→驗收1–4。 |
| [outcome-first-minimal-brief-ai-web-design](https://github.com/christinekao/AI-Tool-Collection/blob/b2c809096a312f8f803031883775f797048ec22f/data/concepts/outcome-first-minimal-brief-ai-web-design.json) | 1252→1076 | 原定義簡短非省略事實、授權、SEO、安全及驗收→方法1、2、5及驗收2–4；原方法5各瀏覽器與 SEO 檢查→驗收3、4；originalSharedText、provenanceNote、suggestedReusablePrompt、來源及雙向引用原樣保留。 |
| [web-to-desktop-application-shell](https://github.com/christinekao/AI-Tool-Collection/blob/b2c809096a312f8f803031883775f797048ec22f/data/concepts/web-to-desktop-application-shell.json) | 1121→1002 | 原定義共用 Web 成本與桌面治理→既有 tradeoffs、方法4；原方法5所有桌面測試條件→驗收2、4；Web 預覽不證桌面安全→既有反模式3；保留 IPC、原生授權、路徑及隔離契約。 |

正文字符（同前批九欄位 JS 字串長度，不含 metadata／原文／Prompt）：6932→6182，非品質指標。保留 ID、來源、案例、情境、signals、coreProblem、Tags、分類、Typed References、欄位集合及未實測狀態。Minimal Brief 第三方分享原文、來源說明及可重用 Prompt 逐字保留，不誤稱使用者自身成效。

圖文審查：desktop-ipc-trust-boundary 已表達 Renderer、Bridge、Native 與授權分支，仍需文字補足不可信導覽、子程序、封裝、簽署、更新、離線與各 OS 驗收，故保留完整文字。其他五筆既有文字可清楚說明責任，暫不新增圖解；Design↔Code 可於全庫圖文複核時考慮以差異原因分支呈現，避免只是把步驟卡片化。19 圖及精確覆蓋規則不變。不修改 renderer，不新增正式引用或圖邊。

寫入前核對保護欄位、結構及驗收問句。獨立閱讀、第三方安全／整合及實際 SEO／轉換效果未實測；CI 與部署另驗。

累計 55/68 已提交，待13筆。下一批先依全庫 ID 與已審查清單求差集，優先 Media & Content 類，再完成剩餘 Concept 與整體語意複核。733 雙向證據、443 候選維持；Combination 0/17、Workflow 0/36。
