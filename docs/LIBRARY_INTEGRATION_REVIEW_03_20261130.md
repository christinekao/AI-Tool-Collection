# 全庫整合審查 03｜Workflow-first 唯讀閱讀試點

固定基準 3e638f363a223ddb7ca0c2dcedca5ba8faaedc71。三個試點 agent-stack、reference-agent-implementation、goal-build-evidence-learning-loop；三入口原 Workflow 階段後新增共用實作選型區。讀取原 canonical reciprocal pair 與 Audit06 inspect；正式成員、未解析標籤、階段候選及替代方案分開。零成員不生成工具，缺審查 fail closed 保留原流程及正式組合。原始資料、Graph、分類、所有原階段目的、Outputs、Gate、19圖及獨立 Combination 頁不變。

新增四個 unit cases、九頁四尺寸36個 browser layout checks、來源跳轉、返回、零成員及非試點；CI、正式站尚未驗收。區塊呈現在流程後，尚未改首頁排序或候選嵌入各 stage；最小可逆試點。真人閱讀效率、工具互通及外部執行未驗。下一步依實際測試決定是否擴大，不刪除 Canonical。

## 發布閘道補強（第二個 PR，依序合併）
#193 V2 46433358699 PASS，17/17 review tests（含4個新試點 unit）；PR Live 46433358838 PASS（舊站 HTTP 基準與既有 Playground 本機測試），不能當新版試點部署證據。P1 46433358770 查詢時 browser step 執行中。現有 release wait 已比對三入口及舊 renderer，但未比對新 workflow-reading.js/css、workflow-review.js 與 Audit06 JSON；新資產單獨修改亦可能漏觸發 CI。本補強加入 exact checkout 比對（JSON 深度等值）、正式站 HTTP 資產檢查及 push/PR path filters。維持 PR 舊站基準檢查、現有測試與放行標準；沒有擴大試點、變更資料、權限或正式關聯。新版收據仍須實際 main Live/Pages，不以新程式碼代替通過結果。
