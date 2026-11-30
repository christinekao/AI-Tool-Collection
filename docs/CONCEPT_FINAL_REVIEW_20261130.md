# Concept Final Review｜第一階段（2026-11-30）

## 範圍與證據
- 固定審查基準 `f2e811ca63359ba118a31ad31f49625eca7b7f44`；#174 六個檢查均成功，合併 27689b10afe9481e07872a01fb19c3c1ca4e950b；Pages 46377905275 成功，主線 P1 46377879724 查詢時執行中。#175 原 head 三項 CI 成功，七路徑無衝突對齊 main；新 head intake、validate 成功，unit 尚未完成。
- 第十三批報告已完成 68 個唯一 ID 的集合驗證；本次逐筆讀取 68 個 Canonical JSON 的 definition 與 coreProblem，另精讀八筆的 solutionMethods 與 validationQuestions。此為同一協作者的跨概念複核，非獨立 reviewer 的全部欄位審查。
- 讀取全部19張結構化圖解、共用 renderer、單元測試及圖解規格。下述覆蓋判斷為文字與語意的靜態審查，不是正式站視覺實測或第三方工具整合驗證。
- 不更改68筆 Canonical、19張圖解資料、733條雙向證據、443筆候選、任何 ID 或正式引用。

## 跨概念責任矩陣（68筆，各列僅列一次）
| 群組 | Canonical ID 與獨立責任 | 判斷 |
|---|---|---|
| 執行架構（9） | agent-runtime-harness：任務執行；agent-organization-control-plane：組織治理；lease-based-agent-task-coordination：暫時所有權；long-running-agent-operations：持久狀態與恢復；vendor-agnostic-orchestration：供應商適配；capability-aggregation-gateway：能力發現與轉接；cross-agent-harness-portability：設定語意移植；ai-coding-stack-agent-ade-model-gateway-spec-architecture-knowledge：五種工具責任；workflow-agent-system-agent-os-three-layer-architecture：三種自動化責任 | 保留，避免將框架、治理、資源與設定移植混為同一層 |
| 能力及決策（6） | agent-native-tool-abstraction：工具契約；reusable-agent-skills：工作方法封裝；task-aware-skill-routing：技能載入；capability-cost-routing：能力與成本選擇；system-1-decision-layer：快速型別判斷；confidence-gated-automation：不確定性校準與門檻 | 路由、判斷與允許自動執行分開 |
| 記憶及學習（9） | persistent-agent-memory：持久記憶；file-first-memory-source-of-truth：權威資料；cross-agent-shared-memory：共享一致性；cross-agent-memory-portability：移交；memory-observability：記憶追溯；progressive-context-recall：分層召回；context-governance：當前工作上下文；outcome-weighted-agent-memory：結果加權排序；reflective-agent-learning：驗證後規則更新 | 保留，記憶存在、讀取、同步、移轉、更新是不同契約 |
| 資料與查詢（5） | data-ingestion-normalization：擷取正規化；retrieval-grounded-knowledge-layer：檢索證據；semantic-layer-for-ai：商業語意；point-in-time-retrieval：歷史可得時間；codebase-knowledge-graph：程式符號與關係 | 保留，各層資料產物不同 |
| 安全與執行（7） | agent-credential-isolation：秘密隔離；deterministic-execution-boundary：受控副作用；security-as-workflow-gate：獨立准入；local-first-sensitive-data-processing：可信端預處理；reversible-privacy-boundary：可逆假名化；outbound-private-tool-bridge：受控外連；agentic-ci-workflow-compilation：宣告式 CI 編譯 | 共用最小權限屬必要前提，不等於同義 |
| 證據與驗收（6） | evidence-before-execution：效果證據與逐級試行；evidence-backed-agent-investigation：主張證據對照；quality-gates-verification：產物放行；heterogeneous-model-review：異質獨立覆核；risk-adaptive-agent-code-review：風險調節；eval-gated-subagent-consolidation：整併前後實驗 | 保留，研究、核准、交付與架構取捨不同 |
| 學習與參考（5） | cognitive-skill-transfer-loop：人類技能遷移；prompt-to-output-comparative-learning：控制變因；reference-application-pattern-mining：產品架構拆解與原型適配；reference-backed-pattern-mining：跨案例歸納；reference-as-prompt-evidence：參考特徵轉規格 | 兩種 Pattern Mining 重疊較高，先保留；見下方候選 |
| 設計與介面（8） | component-primitives-design-system：元件契約；explicit-visual-system：視覺規則；design-to-code-loop：設計實作差異；motion-interaction-layer：UI 狀態轉換；outcome-first-minimal-brief-ai-web-design：成果 Brief；constrained-generative-ui：模型輸出與授權邊界；constraint-bounded-editing：局部修改；web-to-desktop-application-shell：原生權限橋接 | 保留，輸出約束與實際執行權限不等價 |
| 媒體與內容（8） | content-production-pipeline：通用階段；agentic-media-pipeline：影音專用任務編排；closed-loop-social-content-system：發布後回饋；continuity-driven-motion-design：跨鏡頭因果；episodic-character-asset-consistency：身分與故事；editable-agentic-timeline：剪輯工程；editable-generative-assets：素材結構；source-grounded-product-media：產品事實 | 保留，通用與專用契約分工 |
| 跨領域應用（5） | cross-layer-software-reconstruction：跨層行為重建；evidence-preserving-visual-abstraction：來源不變量；research-to-structured-visualization：研究語意圖解；robust-backtest-validation：樣本外、成本及偏誤；source-first-job-intelligence：職缺來源與狀態 | 保留，應用契約獨立 |

合計 9+6+9+5+7+6+5+8+8+5=68。上述為閱讀審查群組，不是新增 Domain、正式分類或 Graph Edge。

### 高重疊候選與裁決
- **兩種 Pattern Mining**：逐條比對兩筆各五項方法與四項驗收，皆需至少兩個可核對案例、來源及反例。Application 另具資料實體／狀態／介面／交付與自有原型適配，Backed 著重跨來源因果邊界與可遷移原理。保留兩 ID；後續可評估共用研究契約的導覽，不擅自合併。
- **三種 Evidence／Gate**：Investigation 的產物為主張證據對照；Before Execution 為有效性及研究→dry run→有限試行→正式操作的解鎖條件；Verification 為預定 DoD 的產物與外部狀態放行。方法確有交集但不同驗收對象，保留。
- **Context、Memory、Recall**：當前預算、長期事實、選取深度、結果排序及規則更新各自獨立；Shared Memory 與 Portability 分別為並行共用與跨 Host 移轉。
- **System 1／Routing／Confidence**：快速判斷方式、路由成本／能力選擇及校準後自動化門檻不可合併。
- **Generative UI／Primitives／Desktop Shell／Security**：共用授權原則不等於 UI 描述、元件行為、IPC 及政策准入的不同責任。
- **內容與影音 pipeline**：共用 artifact 版本及階段契約，影音另有時間碼、付費生成、NLE 往返；保留。
- **視覺抽象／研究圖解／參考 Prompt**：前者守住已有來源事實，中者建立研究語意，後者形成生成規格；不要重複建立同義新概念。
- 本次未發現可直接授權刪除的整筆 Concept；不宣稱68筆所有語意重複均已消除。後續若收斂共用內容，必須保留可回查原始證據及正式引用。

## 19張圖解覆蓋清冊
| Diagram ID | 可判斷的原理 | 必須由正文補足 |
|---|---|---|
| skill-contract | 四種能力角色與 Skill 契約 | 版本、Host、來源與相容性 |
| agent-core-responsibilities | 記憶、Context、Harness、安全各責 | Runtime 實作細節 |
| reliable-historical-analysis | 時間邊界與回測互補 | 時間切分、成本與多重試驗 |
| consistent-ai-video-production | 身分一致與動作連續分開 | 版本、時間碼、付費、素材權利 |
| heterogeneous-review | 異質覆核與證據裁決 | 模型選擇、獨立性與評分契約 |
| semantic-layer-query | 指標、粒度、Join、時間與權限 | 資料服務實際授權及查詢口徑 |
| enterprise-knowledge-system | 擷取、檢索、Context、驗收分工 | 增量同步、ACL、引用 |
| cross-agent-project-continuity | 交接與恢復分開 | 衝突、刪除、Schema、權限 |
| file-first-source-of-truth | 內容權威及衍生視圖 | 鎖定、同步、恢復 |
| progressive-recall-depth | 索引、摘要、來源及停止條件 | 預算、實測 Token 與追溯 |
| controlled-prompt-comparison | Baseline／Variant 與再驗證 | 工具設定、主觀評分與變因 |
| agentic-ci-boundaries | 編譯、提案與寫入授權分開 | 預算、輸入、例外 |
| coding-stack-responsibilities | 五責任及依任務選型 | 完整原始架構及相容性限制 |
| cognitive-transfer-evidence | SQL Join 合成題的獨立遷移 | 學習缺口、紀錄、風險 |
| generative-ui-trust-boundary | Renderer 與 API 權限分離 | 串流、鍵盤、回退及實測 |
| subagent-eval-comparison | 關鍵回歸不得被成本掩蓋 | 指標、實測與回復條件 |
| job-source-identity-validation | 職缺來源、去重、投遞狀態 | Filter、薪資、跨境、個資 |
| system1-escalation-gate | 唯一已核准第四項方法完整覆蓋 | 標註、校準、成本等其餘方法 |
| desktop-ipc-trust-boundary | Web UI／Bridge／原生權限分離 | 封裝、簽署、更新、離線與跨 OS |

保留19圖，不為數量重畫，不擴大正文隱藏。四張 candidate 仍為候選。此為靜態教學價值與覆蓋評估；尚待獨立閱讀及真實畫面驗收。

## 實際修正：重複 Diagram ID 的 fail-closed 漏洞
原先先過濾無效資料，再只計算同 owner／kind 的候選；若同 ID 的第二筆無效或 owner／kind 不同，仍可能隱藏 System-1 正文。改為原始資料全 ID 計數，唯一項仍須通過結構、owner、kind 與既有 SHA 核對。不變更 hash、方法文字、圖資或 Canonical。新增三種回歸：同 ID 無效結構、不同 owner、不同 kind；既有完全重複、缺圖、版本改變、離線等測試保留。

## Gate
- 本輪完成：68個 definition/coreProblem 讀回、八筆方法／驗收精讀、19圖靜態覆蓋、程式修正與回歸測試提交。
- 未完成：#175 與本修正 PR 合併，實際 CI、正式站發布與瀏覽器驗收、獨立閱讀品質及上游實測。
- 下一步：合併順序 #175 → 本 PR，核對主線 P1、V2、Intake、Pages 與 Live Pages Smoke。另行複核需要更清楚圖文呈現的頁面；不得以 CI 通過替代人工閱讀。完成後才開始 17 Combination 與 36 Workflow。
