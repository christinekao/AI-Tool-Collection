# 全庫整合審查 06｜實際需求到來源及規劃驗收

#195 四項 CI PASS 並已合併 83fecbc37df55c285e6dc91187ac610fc203c157；正式站新版驗收尚在執行。#196 head f795864840fc297a4fb78847c38fdc0b476f4781 已對齊 main，尚待 P1 最終結果。

原始碼發現：Ask 原本 implementationSteps 會優先取排序前四個 Resource 安裝／extension 內容，即使使用者指名已收藏 Workflow；學習路徑只取6階段、實作只取7階段。可能遺失第8個 Quiz & Review Gate，或以工具安裝取代指定流程。此為靜態發現，尚非真人測試。修補範圍限唯一明確匹配的原始 Workflow title/ID，非推測意圖；比較與不明確需求沿用既有回答，不改全庫排序。指定流程顯示原始完整 stages、outputs、gates、引用及規劃連結，不代表工具已安裝或已執行。

新增三條實際操作路徑：首頁→Ask 指名學習循環、設計到實作、企業知識問答→確認所有原始階段及 Gate→原始 Workflow→Playground 選取同一 ID。四個實際資料 unit cases、模糊／比較／未知負例；全庫其餘回歸保留。擴大 exact release guard 到本輪改動及 Ask、Playground、catalog CSS 依賴。未做真人閱讀比較；目前 CI 與實際部署尚未驗證。原始 Canonical、Graph、分類、19圖不改。

架構收斂：六種資料類型保留為內部知識責任；需求答案、原理學習與流程規劃為使用入口。Combination 已整合為 Workflow 選型資訊但原頁保留，19 獨立流程不強制配對。跨 Workflow 真實重用、全565筆全面語意去重、工具互通尚無證據；不擅自刪除或遷移。完成本輪 CI 與正式站後可結束本階段，不再無限擴充驗收功能。

## 最終驗收更新（2026-11-30）
- #195 main Live 46438066888：實際正式站 17 組／51 入口／204 版面 PASS，31 HTTP assets 與 exact release PASS，P1、V2、Pages 全 PASS。
- #196 P1 46437596571、Live 46437596561 PASS；已合併 `a7b0c3c5962636fa46e5991aa7191b1f211e2615`，部署及正式站驗收執行中。
- #197 P1 46438640759 PASS、Live 46438641061 PASS。Live Intent 46438640773 的 PR candidate 本機三條完整需求路徑 PASS；public base 測試在 #196 尚未發布時要求三入口而得到 0，AssertionError 0 !== 3。已對齊 main；補上基準版 exact release gate，從 live-baseline 工作目錄執行候選版本較完整的資產比對程式，不跳過任何瀏覽器測試。未部署基準應先以明確版本不符阻擋，而非誤報 UI 功能缺失。新增修正 CI 待驗。
- 不新增功能、不修改 Canonical。六類565筆＋6個衍生／審查檔案與 `c7c118ca3c4291c068326bc31b0cae3f7f9df53b` blob 比對一致（#196/#197 原 head）。
