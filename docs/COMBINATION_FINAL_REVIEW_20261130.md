# Combination Final Review & Workflow Preflight（2026-11-30）

固定審查基準 `026d784f930e8567a42c84c6e5f02456408d8dff`。#178 已合併、V2／Intake／Catalog Sync／P1／Live 全成功，更新後 Pages 46387934198 成功。#179 對齊後四項 CI 成功並合併 6a232ef7e376bf478402ae7385b1c1b433fbc4f1，部署另驗。#180 原四項 CI 成功，八路徑無衝突對齊 main 至 259086be9edcdd135edb11e93183962f1a940836；新 head 三項成功、unit 初查尚未完成。#181 修正後四項 CI 成功（unit 46388712819）；待前批合併再對齊主線。17/17 提交、10/17 合併。

## 審查結果
逐一讀取17筆完整正文的 problem、rationale、替代方案、正式成員、未解析成員、useCases 與引用，核對36筆 Workflow goal、stages 的 uses／outputs／gate 欄位存在性、combinationRefs。與既有 [Audit06 review matrix](RELATIONSHIP_AUDIT06_OPTIONS_REVIEW_20261124.json) 的17 ID、58個 typed member options及三種 lane 交叉確認。此為同一協作者靜態複核，並非獨立閱讀或運行證據。

- 17/17 有 problem、rationale、各3個候選替代（共51），17/17 仍有同名 Workflow 的互惠參照；依 auditKnowledgeRelations 定義，0筆具其他 Workflow 的正式 combinationRefs。14筆至少兩個正式成員、2筆只有一個、1筆零個。正式成員共58個引用（非58個唯一工具）；不新增或提升未解析標籤。
- 改寫已說明可重用的能力與接口候選，不能因此把 independentValue 或 crossWorkflowReuseVerified 改為已證。保留 Audit06 的 review-only、retain-original-pending-evidence 及未核准遷移／升格。
- 跨組合高重疊：Agent Stack 與 Spec Delivery 均有 owner/commit/QA，但前者是隔離及平行執行，後者是需求契約與整合驗收；Coding Stack 與 Codebase Context 共用 Graft/RTK/Codex，差別是成本對照與程式版本／符號正確性；Continuity 是接續、Foundation 是可選治理、Stateful Repo 是事件與寫入；Generative UI、Vector、Reference 共享設計成員，分別為 runtime schema、可編輯資產及參考轉規格；Enterprise／Web Research 分別為受控企業查詢與公開研究；Learning／Social 回饋目標不同。未見可不經授權直接刪除的同義整筆。不要複製共同 Concept 或全段工具描述。

## 17筆保留及候選重用矩陣
下列對照是**工作需求的候選適配**，不是正式 Typed Reference、整套成員必須使用或互通證據。lane 沿用 Audit06，沒有改動正式分類或 review matrix。
| Canonical ID | 成員 | Lane | 獨立責任 | 其他 Workflow 候選 | 下一個證據門檻 |
|---|---:|---|---|---|---|
| [agent-stack](https://github.com/christinekao/AI-Tool-Collection/blob/026d784f930e8567a42c84c6e5f02456408d8dff/data/combinations/agent-stack.json) | 4 | composition-interface-review | 平行工作區與所有權 | spec-multi-agent-delivery-evidence-qa-stack | 驗工作區隔離、任務 owner、基準 SHA、重疊修改與回收，不以角色文件證安全 |
| [coding-agent-stack](https://github.com/christinekao/AI-Tool-Collection/blob/026d784f930e8567a42c84c6e5f02456408d8dff/data/combinations/coding-agent-stack.json) | 4 | composition-interface-review | 模型／讀取／日誌成本 | verification-first-agent-inner-loop | 同一任務集比較真實成本、延遲及驗收；不能以壓縮量代替帳單 |
| [codebase-agent-context-stack](https://github.com/christinekao/AI-Tool-Collection/blob/026d784f930e8567a42c84c6e5f02456408d8dff/data/combinations/codebase-agent-context-stack.json) | 4 | composition-interface-review | 符號索引與版本一致 | diagram-to-code-error-handling-test-coverage-audit | 固定 repo/commit/path/symbol，核對索引過期、原文回查及測試 |
| [cross-agent-continuity-stack](https://github.com/christinekao/AI-Tool-Collection/blob/026d784f930e8567a42c84c6e5f02456408d8dff/data/combinations/cross-agent-continuity-stack.json) | 4 | composition-interface-review | 跨 Host 接續與恢復 | dual-agent-website-handoff-and-verification | 接手者、handoff 版本、工具權限與新 Git 狀態；不承諾 Session 自動移轉 |
| [long-running-agent-foundation-stack](https://github.com/christinekao/AI-Tool-Collection/blob/026d784f930e8567a42c84c6e5f02456408d8dff/data/combinations/long-running-agent-foundation-stack.json) | 3 | composition-interface-review | 記憶稽核、安全、歷史檢索 | shared-agent-memory-feedback-loop；scope-first-ai-pentest-remediation-loop | 各能力獨立可選；封存 Wiki 的遷移版、Host 及插件相容仍缺證 |
| [spec-multi-agent-delivery-evidence-qa-stack](https://github.com/christinekao/AI-Tool-Collection/blob/026d784f930e8567a42c84c6e5f02456408d8dff/data/combinations/spec-multi-agent-delivery-evidence-qa-stack.json) | 3 | composition-interface-review | Spec／Ticket／整合驗收 | dual-agent-website-handoff-and-verification；ai-code-acceptance-review-testing-rollout-guide | 核准範圍、依賴、owner、獨立審查與整合 commit；非只測各分支 |
| [generative-ui-stack](https://github.com/christinekao/AI-Tool-Collection/blob/026d784f930e8567a42c84c6e5f02456408d8dff/data/combinations/generative-ui-stack.json) | 4 | composition-interface-review | 型別化元件與受控渲染 | dual-agent-website-handoff-and-verification（僅動態 UI 需求） | registry、props、串流 fallback 與實際操作授權；靜態頁不需生成 |
| [ai-vector-asset-code-stack](https://github.com/christinekao/AI-Tool-Collection/blob/026d784f930e8567a42c84c6e5f02456408d8dff/data/combinations/ai-vector-asset-code-stack.json) | 4 | workflow-options-first | SVG 結構與局部修改 | dual-agent-website-handoff-and-verification（素材階段） | 先證結構保留、格式、授權與動畫；無證跨流程時只作階段選項 |
| [reference-agent-implementation](https://github.com/christinekao/AI-Tool-Collection/blob/026d784f930e8567a42c84c6e5f02456408d8dff/data/combinations/reference-agent-implementation.json) | 9 | workflow-options-first | 參考證據到設計與 QA | dual-agent-website-handoff-and-verification | 目錄多為替代來源，Wellmade 身分未明；不要求九工具同時用 |
| [agentic-video-production-stack](https://github.com/christinekao/AI-Tool-Collection/blob/026d784f930e8567a42c84c6e5f02456408d8dff/data/combinations/agentic-video-production-stack.json) | 4 | composition-interface-review | 媒體產物／時間碼／工程交接 | reference-led-ai-image-video-production；claude-code-animation-reels-production-workflow | 報價、工作回執、NLE 格式、音畫與權利；生成不等於互通 |
| [stack](https://github.com/christinekao/AI-Tool-Collection/blob/026d784f930e8567a42c84c6e5f02456408d8dff/data/combinations/stack.json) | 4 | safety-boundary-first | 文件 ACL 與商業語意 | web-research-agent-stack（僅有受控文件索引需求時） | 文件／SQL 分別授權、撤權、來源、指標與遠端取消；不默認對外研究可用內部資料 |
| [web-research-agent-stack](https://github.com/christinekao/AI-Tool-Collection/blob/026d784f930e8567a42c84c6e5f02456408d8dff/data/combinations/web-research-agent-stack.json) | 3 | composition-interface-review | 存取／擷取／研究紀錄 | reference-to-reusable-video-pattern（公開參考研究部分） | 合法來源、失敗回查、來源位置及日誌保留；不能繞過限制 |
| [local-pii-ai-processing-loop](https://github.com/christinekao/AI-Tool-Collection/blob/026d784f930e8567a42c84c6e5f02456408d8dff/data/combinations/local-pii-ai-processing-loop.json) | 1 | workflow-options-first | 本機假名化與受控還原 | policy-first-reversible-ai-email-triage（僅獲准的敏感欄位處理） | 一正式成員；需證明偵測、映射、外送、還原與 QA 的獨立接口；非匿名化 |
| [system-1-system-2-agent-routing-stack](https://github.com/christinekao/AI-Tool-Collection/blob/026d784f930e8567a42c84c6e5f02456408d8dff/data/combinations/system-1-system-2-agent-routing-stack.json) | 3 | safety-boundary-first | 判斷／校準／模型路由／授權 | policy-first-reversible-ai-email-triage | 該流程使用 Jev，不能推定 Laya/OmniRoute 可替換；先驗分類與副作用界線 |
| [stateful-repository-agent-automation-stack](https://github.com/christinekao/AI-Tool-Collection/blob/026d784f930e8567a42c84c6e5f02456408d8dff/data/combinations/stateful-repository-agent-automation-stack.json) | 3 | safety-boundary-first | 長期記憶與受控 GitHub 寫入 | shared-agent-memory-feedback-loop；verification-first-agent-inner-loop | 記憶與 safe-output 契約分開；事件、bank、SHA、權限與刪除證據 |
| [goal-build-evidence-learning-loop](https://github.com/christinekao/AI-Tool-Collection/blob/026d784f930e8567a42c84c6e5f02456408d8dff/data/combinations/goal-build-evidence-learning-loop.json) | 0 | workflow-options-first | 本人理解與技能遷移 | multi-model-interview-followup-and-feedback-practice（僅學習驗收原理） | 零正式成員；先以 Workflow 教學階段和本人輸出驗收，不將題庫等同整套工程工具 |
| [voice-publish-evidence-social-content-loop](https://github.com/christinekao/AI-Tool-Collection/blob/026d784f930e8567a42c84c6e5f02456408d8dff/data/combinations/voice-publish-evidence-social-content-loop.json) | 1 | workflow-options-first | 聲線與公開發布成效 | claude-code-animation-reels-production-workflow（僅後續社群發布需求） | 一正式成員；先以 Workflow 明確批准、回查貼文與指標，無成效不可升格 |

### 維護建議（尚未核准遷移）
- composition-interface-review 9筆：保留為可能獨立重用的組合契約，先驗上述接口、版本及至少另一個具體場景。
- safety-boundary-first 3筆：先證權限、隔離及實際執行，不能因有多個工具而提前推薦已可運行。
- workflow-options-first 5筆：優先以 Workflow Implementation Options 表達能力選擇；其中 Learning 0、PII 與 Social 各1正式成員，最需要補證；Vector／Reference 為可選階段工具，非固定整套。暫保留全部17 ID 及原路由。不得自動合併、刪除、搬移或改 reference。
- 19張既有 Concept 圖解維持；本輪不創建同義圖、無知識正文或 renderer 變更。三入口51頁在 #181 原修正分支 unit 通過；正式站全17筆仍待合併及 Live 檢查。

## Workflow preflight
全36筆 Canonical 逐筆檢查欄位結構（未重寫）：17配對、19獨立；14筆 problem 與 solutionStrategy 皆空（均為配對），16個配對 Workflow 完全無 structured outputs 或 gate，僅 Continuity 的末階段有 outputs／gate；19個獨立 Workflow 均有 outputs，部分 gate 仍空。空 uses 不等於錯誤：人工／確定性步驟可不依賴工具，但不得虛構正式引用。原有 58 個成員到階段候選的 Audit06 仍是待審查資料，不直接升格。

### 重建分批（36個唯一 ID，與檔名差集核對無遺漏）
- A：協作及交付（6）：agent-stack、coding-agent-stack、codebase-agent-context-stack、cross-agent-continuity-stack、long-running-agent-foundation-stack、spec-multi-agent-delivery-evidence-qa-stack
- B：設計及媒體（4）：generative-ui-stack、ai-vector-asset-code-stack、reference-agent-implementation、agentic-video-production-stack
- C：資料、安全及路由（5）：stack、web-research-agent-stack、local-pii-ai-processing-loop、system-1-system-2-agent-routing-stack、stateful-repository-agent-automation-stack
- D：學習與回饋（2）：goal-build-evidence-learning-loop、voice-publish-evidence-social-content-loop
- E：工程驗收與調查（7）：ai-code-acceptance-review-testing-rollout-guide、audited-cross-harness-migration、chat-to-pythonanywhere-manual-vibe-coding-loop、diagram-to-code-error-handling-test-coverage-audit、dual-agent-website-handoff-and-verification、eval-gated-subagent-consolidation-workflow、evidence-backed-software-reconstruction
- F：資料、操作、安全與記憶（8）：evidence-gated-trading-automation、ibkr-weekly-export-risk-adjusted-review、policy-first-reversible-ai-email-triage、scope-first-ai-pentest-remediation-loop、shared-agent-memory-feedback-loop、taiwan-stock-ai-pine-research-and-backtest、verification-first-agent-inner-loop、zeabur-oss-ai-assisted-self-hosted-install-workflow
- G：媒體與口說練習（4）：claude-code-animation-reels-production-workflow、multi-model-interview-followup-and-feedback-practice、reference-led-ai-image-video-production、reference-to-reusable-video-pattern

### 每筆 Definition of Done
1. 讀完整 Canonical、現有 Concept／Resource、同名 Combination 及既有候選矩陣；保留 id、title、goal（配對 identity）、stage ID／原有引用與歷史 notes；不任意更改已引用的 stage 順序。
2. 說清 problem、solutionStrategy、前置資料／授權；依既有 schema 在 purpose 說明執行及輸入、outputs 指定可回查產物、gate 指定可判定結果、失敗／停止／回復。避免重複整篇 Concept／Combination。
3. 檢視 uses 與 unresolvedUses；來源不充分則保留候選，不新增 Graph Edge、不得暗示已安裝或已實測。既有 review-only 的 stage index 與 pair title/goal 規則維持。
4. 區分資料驗收、實際執行與第三方／外部效果；交易、個資、發布、安全及寫入有獨立核准及 fail-closed 條件，不直接執行。更新 intakeReview，報告逐項知識來源與缺口；讀回、CI、三入口與正式部署另驗。
5. 現有有充分 outputs/gate 的流程做針對性改善，不為重寫率重寫。優先 A 六筆，待 #180、#181 與本審查依序合併並核對正式站後開始。

本輪僅新增審查報告與 rolling handoff，未改 Canonical、關係矩陣、19圖或程式。Combination 17/17 提交、10/17 合併；Workflow 0/36 重建，36/36 結構預檢。獨立閱讀、第三方實際整合與跨流程重用仍未驗證。
