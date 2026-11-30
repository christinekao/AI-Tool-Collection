# 全庫整合審查 01｜完整性與知識責任（2026-11-30）

## 固定基準、收據及限制
- Canonical snapshot: `f5a11ffe57dc75b065e01e26f28b8c96252aa5b4`（#189 merge）。Catalog Sync 46419758978 完成；衍生版本 `c7c118ca3c4291c068326bc31b0cae3f7f9df53b` 比對前者僅 catalog-v2.json、knowledge-graph-v1.json 變更，Pages 46419792676 PASS。查詢時 main V2 46419759027、Intake 46419759021 PASS，P1 46419759045 與 Live 46419758972 尚執行中，不能提前結案。
- [#189](https://github.com/christinekao/AI-Tool-Collection/pull/189) 原 head 四項 CI PASS；[V2 run](https://github.com/christinekao/AI-Tool-Collection/actions/runs/46417964344) 及 [P1 run](https://github.com/christinekao/AI-Tool-Collection/actions/runs/46417964452) 的實際 job log 已讀取（141845412344、141845413076）。P1 記錄全部36 Workflow 的 purpose、outputs、gate 三入口108頁；17 Combination 三入口51頁；19圖 × 3入口 × 4寬度228組通過。PR checkout 不等於正式站最新版，main Live 另驗。
- Git tree 未截斷：Resource 286、Concept 68、Combination 17、Workflow 36，四層407；另外 Skill 123、Prompt 35，六類共565；20 Problems、3 Recipes、3 pending sources 不混入這兩個總數。七批報告累計196 Workflow 階段；末批 P1 完整性斷言覆蓋所有 canonical Workflow，不代表第三方實際運行。
- 已讀當前 V2 的 CONCEPT_RELATION_CENSUS、knowledge relations audit、舊 Resource/Concept/Combination final review 及 Audit08 handoff；本輪精讀三個配對的兩份 Canonical，共6筆。不是全565筆重新逐欄精讀或獨立人類研究。

## 機械完整性（#189 CI）
| 檢查 | 結果 |
|---|---|
| Concept relation census | 1252 引用出現次數；1248 distinct directed concept pairs |
| Resource ↔ Concept | 733 directed pairs、712 unique resource-concept pairs、21 reciprocal pairs（非733筆雙向關聯） |
| 直接連 Concept 的 Resource | 231/286；55無直接 Concept link |
| 無 Resource link 的 Concept | 1；無任何 canonical relation 的 Concept 為0 |
| Resource 層級狀態 | mapped 178、evidence-linked 90、deferred 14、source-blocked 4 |
| 17 Combination 同名同目標互惠 Workflow | 17/17 |
| rationale 與 alternatives | 17/17；至少2 formal members 14筆，少於2成員3筆 |
| 其他 Workflow 的正式 Combination 重用 | 0/17 |
| 有正式頂層 conceptRefs 的 Workflow／Combination | 19/36、3/17；不計推論與間接關聯 |
| auditKnowledgeRelations integrityErrors | [] |
| Audit06 | 17 pairs / 58 typed member options 保持 review-only |

55 個無直接連結的 Resource（其中 mapped 32、evidence-linked 19、deferred 4）不是55筆錯誤；須檢查是否能提供可回查原理，無須強迫每一項映射。4 source-blocked 已有連結亦不代表來源缺口消失。19 Workflow 頂層 Concept 引用不能等同所有間接知識已覆蓋。先不提升候選或刪除關聯。

## 三個跨層實際靜態案例（來源固定）
| 配對 ID | 讀到的差異 | 提案（非遷移批准） |
|---|---|---|
| [agent-stack](https://github.com/christinekao/AI-Tool-Collection/blob/f5a11ffe57dc75b065e01e26f28b8c96252aa5b4/data/combinations/agent-stack.json) | 4 members，Agency Agents角色、Orca工作樹、Codex執行、OmniRoute選配；Workflow 4階段明確 owner、分支、派工、整合驗收，原 stages uses 皆空 | 組合契約有可獨立比較價值，但不能把4工具當必裝；保留獨立頁及 Workflow 內參考選型，候選互通未證 |
| [reference-agent-implementation](https://github.com/christinekao/AI-Tool-Collection/blob/f5a11ffe57dc75b065e01e26f28b8c96252aa5b4/data/combinations/reference-agent-implementation.json) | 9 members，參考目錄相互替代，設計方向、草稿、程式實作與 QA 分工；Workflow 5階段保留來源、設計規格、實作與驗收，uses 皆空 | 優先以階段可選工具呈現而非9工具整套推薦；保留原頁及所有成員 |
| [goal-build-evidence-learning-loop](https://github.com/christinekao/AI-Tool-Collection/blob/f5a11ffe57dc75b065e01e26f28b8c96252aa5b4/data/combinations/goal-build-evidence-learning-loop.json) | 0 formal members；8階段 Workflow 已有本人作答、實作、驗證、變形題，Combination 主要說能力選項 | 預設先閱讀 Workflow，組合顯示為待核實實作選項，不當成可安裝的工具組合 |

上述三個 Workflow 原 stage uses 皆空，仍可作流程教學；候選來源不應轉成正式 stage uses。三案例僅為靜態分工證據，不證明真實使用者能更快理解。

## 架構方向（提案，不變更資料）
- Resource：選工具／參考資料，回答「能做什麼、限制、來源、如何使用」。Concept：跨工具可遷移的原理、取捨與驗收；Workflow：從問題到可執行步驟、產物及 Gate；Combination：可選實作能力分工與替代，回答「如何搭配、為何、是否已證」。Skill 與 Prompt 仍是獨立可重用執行資產。
- 三者 Resource/Concept/Workflow 有清楚獨立責任；Combination 目前17/17 與 Workflow 同名同目標且0跨流程正式重用，獨立第一級導航的價值未證。建議優先試驗 Workflow-first 閱讀入口，Combination 以「實作選型」附屬區塊提供，不改 canonical、ID、路由或 Graph；有跨情境選型需求才保留突出獨立入口。
- 既有 Audit06 lanes：9 composition-interface-review、5 workflow-options-first、3 safety-boundary-first。先試三個代表案例，特別是零成員與互斥替代工具。所有候選維持 review-only。不得將同名當作內容可刪除、不得將這些建議當作已核准分類。

## 下一批工作：去重與實際找解法
1. 固定發布版本並驗 main Live/P1。建立跨層重疊矩陣，逐對區分 shared problem、concept rule、composition、execution、source；讀完整17 pairs，先列原文位置、重疊與獨立產物，不能僅比標題。既有 Concept final review 高重疊候選（兩種 Pattern Mining、三種 Evidence Gate、Memory/Context、媒體 pipeline）重新對照代表 Workflow。
2. 驗收三個任務：平行 Agent 開發（能找到角色、隔離、整合 Gate）、參考設計到網站（能選替代工具而不誤認全部必裝）、從零學 AI Engineering（不依賴不存在的工具即可找練習與驗收）。比較現有分開入口和 Workflow-first 試點的步數、返回路徑、可解釋性與錯誤選型；真人理解度尚未測。
3. 若證據支持，先提交有限、可回復的 UI 提案及三條實際瀏覽器驗收。刪除／合併／改分類／正式 Graph promotion 必須另行授權及遷移評估。

## 本輪交付範圍
只新增此報告與 rolling handoff，沒有 Canonical、Tags、正式 Graph Edge、19圖、介面或 taxonomy 變更。既有 14 deferred / 4 source-blocked、工具／授權／互通／成本／真人閱讀未驗等缺口保留。判定 PASS WITH GAPS（資料、PR CI、部署通過；main 完整 Live、語意去重與使用者體驗未完成）。
