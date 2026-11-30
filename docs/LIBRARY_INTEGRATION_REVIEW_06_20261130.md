# 全庫整合審查 06｜實際需求到來源及規劃驗收

#195 四項 CI PASS 並已合併 83fecbc37df55c285e6dc91187ac610fc203c157；正式站新版驗收尚在執行。#196 head f795864840fc297a4fb78847c38fdc0b476f4781 已對齊 main，尚待 P1 最終結果。

原始碼發現：Ask 原本 implementationSteps 會優先取排序前四個 Resource 安裝／extension 內容，即使使用者指名已收藏 Workflow；學習路徑只取6階段、實作只取7階段。可能遺失第8個 Quiz & Review Gate，或以工具安裝取代指定流程。此為靜態發現，尚非真人測試。修補範圍限唯一明確匹配的原始 Workflow title/ID，非推測意圖；比較與不明確需求沿用既有回答，不改全庫排序。指定流程顯示原始完整 stages、outputs、gates、引用及規劃連結，不代表工具已安裝或已執行。

新增三條實際操作路徑：首頁→Ask 指名學習循環、設計到實作、企業知識問答→確認所有原始階段及 Gate→原始 Workflow→Playground 選取同一 ID。四個實際資料 unit cases、模糊／比較／未知負例；全庫其餘回歸保留。擴大 exact release guard 到本輪改動及 Ask、Playground、catalog CSS 依賴。未做真人閱讀比較；目前 CI 與實際部署尚未驗證。原始 Canonical、Graph、分類、19圖不改。

架構收斂：六種資料類型保留為內部知識責任；需求答案、原理學習與流程規劃為使用入口。Combination 已整合為 Workflow 選型資訊但原頁保留，19 獨立流程不強制配對。跨 Workflow 真實重用、全565筆全面語意去重、工具互通尚無證據；不擅自刪除或遷移。完成本輪 CI 與正式站後可結束本階段，不再無限擴充驗收功能。
