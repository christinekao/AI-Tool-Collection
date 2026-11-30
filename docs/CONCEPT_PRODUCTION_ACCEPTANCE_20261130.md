# Concept Production Acceptance & Combination Preflight（2026-11-30）

## 已完成的發布證據
- #175 合併 92446bf90df6c913feefd3011a1b4a6d951068e7，主線 V2 46378637119、Intake 46378636938、Catalog Sync 46378636986、P1 46378636990 成功；衍生資料版本 002111f06648dae31bbb37847e6c6a40a84cfa75 Pages 46378665293 成功。68筆正文均已合併及發布。
- #176 重新對齊後 unit 46378662903 成功，五個變更路徑與更新後 main 比對無衝突，合併 6ddcc6ceac3cbd7da882dd164e2ea725104b9a7c；該版本主線 P1 46380900912、Pages 46380900133、Live Pages Smoke 46380901349 在首次查詢時執行中。
- 19圖／68筆已完成靜態責任與覆蓋審查；同一協作者不是獨立審查者。不得把發佈成功當作正式瀏覽器驗收通過。

## 具體缺口與修正
原 browser smoke 逐圖只在 index 驗證內容存在、三個入口及四尺寸只測 file-first 代表圖；log 容易讓人誤認所有圖均交叉驗收。新增逐圖×三入口×四尺寸的完整矩陣（目前19×3×4=228），核對圖名、完整節點數、boundary、候選標籤、來源 href、頁面及圖形／節點水平溢位。index 每圖另保存375與1440 viewport截圖，合計38張（另保留原兩張命名相容截圖）；長圖截圖不保證所有下方內容均入鏡。保留原 System-1 精確覆蓋與未覆蓋方法的三入口驗收。Live Pages Smoke 新增測試檔 push trigger、中文字形檢查與正式站 artifact。無更改知識內容或渲染行為。未宣稱新矩陣已通過；須以本次 PR 及主線 Live Pages Smoke 實際結果確認。

## Combination preflight（唯讀）
以固定 main 6ddcc6ceac3cbd7da882dd164e2ea725104b9a7c 讀取17筆 Canonical JSON 的 rationale、workflowRefs、conceptRefs、欄位集合。17/17 均有同 ID Workflow；14/17 rationale 空白，3筆非空皆描述流程次序，需改以能力互補／相容性契約表達；17筆皆無 alternatives 欄位。實際 conceptRefs 為14筆空白，3筆有既有引用。不得以相似 Tag 自動增加正式引用；不得把 unresolvedMembers 視為已安裝工具。以下僅工作分批，非正式分類：
| 批次 | 既有 ID | 先檢查 |
|---|---|---|
| A | agent-stack、coding-agent-stack、codebase-agent-context-stack、cross-agent-continuity-stack、long-running-agent-foundation-stack、spec-multi-agent-delivery-evidence-qa-stack | 任務／工作區／記憶／協作責任、交接契約 |
| B | generative-ui-stack、ai-vector-asset-code-stack、reference-agent-implementation、agentic-video-production-stack | 元件、素材、工程與設計實作介面 |
| C | stack、web-research-agent-stack、local-pii-ai-processing-loop、system-1-system-2-agent-routing-stack、stateful-repository-agent-automation-stack | 來源／資料／權限／路由與執行契約 |
| D | goal-build-evidence-learning-loop、voice-publish-evidence-social-content-loop | 兩種回饋與證據契約 |

正式重建前逐筆讀完整 Combination、同名 Workflow、成員及已存在引用來源；區分能力互補、替代條件、資料格式、版本、安全及未實測；只在多情境有獨立價值時建議維持 Combination，不核准即不合併／刪除。此次不修改17筆 Combination 或36筆 Workflow；待正式站矩陣結果及獨立閱讀複核後進入 A 批。
