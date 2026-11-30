# 全庫整合審查 05｜需求導覽與接續

基準 #195 head 2634891dd3b7b1ef77ce3c7f065d92a3c6e16dfe（尚待最後 PR CI 與合併）。#194 main 已實際 PASS：Live 46435861165 日誌確認 exact visual assets / Audit06、31 HTTP checks、三案例正式站 browser；#195 V2 與 P1 PASS，P1 日誌確認 17×3×4=204 版面案例及全36／17／19回歸；Live Intent 尚執行中。

## 實際斷點（原始碼審查）
- index 主要畫面以工具／資源主題為起點，需求答案、學習與 Playground 只在頂部導覽；新增三入口，仍沿用既有 ask.html、knowledge.html、playground.html。
- catalog 與 knowledge 各有文字搜尋，但切換 ask 時不攜帶搜尋詞。既有 ask.html?q 已可用；新增直接 handoff，限制350字、URL encode、無外部模型呼叫。
- Workflow 在 catalog 詳情有選型區，進 Playground 需要另外找流程；新增 canonical ID 深連結，原本 knowledge 入口保留。
- v2 舊頁缺少 catalog-app.js 使用的 #topic-selection-feedback，列表 render 有 null access 風險；補上元素及原有導航，不新增收藏資料。

## 變更與驗收
保留六類及所有原始資料、所有路由與各頁功能；不改搜尋排名、不建立新頁。新增四條 query handoff／planning 操作驗收（index/v2/knowledge 及兩個 Workflow 入口）、v2 列表及三入口檢查。所有測試待執行；未做真人使用比較，不聲稱效率提升。新版依 #195 先合併、再 retarget main，完整 CI／正式站驗證。
