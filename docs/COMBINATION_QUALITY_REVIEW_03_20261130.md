# Combination Quality Review 03｜Data, Security & Routing（2026-11-30）

固定基準 `9ee601dc47b6249f1f41b07ec8b7f69d4b17254a`，疊於 #179，不能先合併至前批分支。#178 head 7df27aff01397459abb1ce288b962c73306e0119 與 #179 head 9ee601dc47b6249f1f41b07ec8b7f69d4b17254a 的 validate、intake、live-site 均成功，unit 初查仍執行中，未合併。#177 正式站228項圖解矩陣已成功。

讀五筆完整 Combination、五筆同名 Workflow 與12個不同 Resource 的目的、來源範圍、局部 ID、readerGuide.start。使用本庫固定上游版本的局部證據，未重新查核所有上游或運行。五筆 goal、title、成員、未解析成員、useCases、notes、正式引用、分類及 Tags 原樣；四筆原 problem/rationale 空白，一筆 PII 原已有流程重述，整合其個資上傳、可逆遮蔽、原始 mapping 本機隔離、外部 placeholder 處理及 QA 責任，執行順序仍由原同名 Workflow 保存。新增既有建議 alternatives 欄位，不新增正式引用或變更 Workflow。

| 固定原版 | Resource 局部證據 | 相關 Concept（除既有正式引用外皆候選） | 建議驗收（未執行） |
|---|---|---|---|
| [stack](https://github.com/christinekao/AI-Tool-Collection/blob/9ee601dc47b6249f1f41b07ec8b7f69d4b17254a/data/combinations/stack.json) | onyx: acl、retrieval、citation；wrenai: connector、semantics、execution；unclecode-crawl4ai: single-crawl、markdown-output、batch-lifecycle；opendatalab-mineru: parse-request、read-content、search-content | data-ingestion-normalization、retrieval-grounded-knowledge-layer、semantic-layer-for-ai、context-governance | 合成兩種角色、公開及受限文件、已知指標與 SQL 結果，測撤權、缺引用、解析截斷、錯誤 Join、查詢逾時與來源回查。 |
| [web-research-agent-stack](https://github.com/christinekao/AI-Tool-Collection/blob/9ee601dc47b6249f1f41b07ec8b7f69d4b17254a/data/combinations/web-research-agent-stack.json) | agent-reach: channel-discovery、normalized-read、route-and-fallback；unclecode-crawl4ai: single-crawl、markdown-output、batch-lifecycle；llm: model-call、plugin-load、response-log | evidence-backed-agent-investigation、data-ingestion-normalization、point-in-time-retrieval、retrieval-grounded-knowledge-layer | 以合法公開或合成頁測成功、拒絕、失敗、來源缺失、重複頁、時間與引用，核對分析結果可回查、日誌不留不必要敏感資料。 |
| [local-pii-ai-processing-loop](https://github.com/christinekao/AI-Tool-Collection/blob/9ee601dc47b6249f1f41b07ec8b7f69d4b17254a/data/combinations/local-pii-ai-processing-loop.json) | pii-guard: detect、job、policy；同名 Workflow 保留原五階段；其他候選尚未正式解析 | reversible-privacy-boundary、local-first-sensitive-data-processing、quality-gates-verification（既有正式引用） | 僅用虛構繁中資料測漏報、誤報、白名單、未知代號、錯誤 job、未核准輸出、還原範圍及資料留存，不上傳真實個資。 |
| [system-1-system-2-agent-routing-stack](https://github.com/christinekao/AI-Tool-Collection/blob/9ee601dc47b6249f1f41b07ec8b7f69d4b17254a/data/combinations/system-1-system-2-agent-routing-stack.json) | laya: labels、sequence、calibration；omniroute: fresh、cache、filter；openai-codex: approval、exec、lifecycle | system-1-decision-layer、confidence-gated-automation、capability-cost-routing、security-as-workflow-gate | 獨立標註資料分風險、類別及低信心，核對校準、拒答、升級、錯判成本、實際模型帳單及未核准行為拒絕。 |
| [stateful-repository-agent-automation-stack](https://github.com/christinekao/AI-Tool-Collection/blob/9ee601dc47b6249f1f41b07ec8b7f69d4b17254a/data/combinations/stateful-repository-agent-automation-stack.json) | github-agentic-workflows: compile、safe-output、review；hindsight: retain、recall、bank-boundary、document-version、tenant-auth、reflect-cited-id-filter、missing-bank-delete-test；openai-codex: approval、exec、lifecycle | agentic-ci-workflow-compilation、persistent-agent-memory、reflective-agent-learning、deterministic-execution-boundary、security-as-workflow-gate | 自有合成 Repo 測重複事件、過期 commit、惡意 Issue 文字、跨 bank 拒絕、未核准寫入、提案驗證、CI 與記憶更新回查。 |

## 知識邊界與裁決
- Enterprise Knowledge：文件證據與商業語意並列，解析不等於 ACL；保留來源、權限、粒度、查詢及遠端停止限制。
- Web Research：平台存取與擷取可能重疊；模型日誌非來源庫；不繞過授權或將未知補為事實。
- Local PII：只有一個正式成員，既有五個未解析成員不升格；候選組合仍待證明獨立多工具重用價值。保留三個正式 Concept refs、原有 problem 的兩項取捨及原五階段於 Workflow；可逆假名化不等於匿名或合規。
- System 1／2：分類、校準、模型選型及行為授權分開；高信心不能繞過風險政策。
- Stateful Repo：記憶與 safe outputs 是不同信任邊界；保留原英文 notes（不聲稱官方整合）、事件及版本契約，獨立驗證隔離與寫入。

固定 Resource 來源位置：
- [onyx](https://github.com/christinekao/AI-Tool-Collection/blob/9ee601dc47b6249f1f41b07ec8b7f69d4b17254a/data/resources/onyx.json)
- [wrenai](https://github.com/christinekao/AI-Tool-Collection/blob/9ee601dc47b6249f1f41b07ec8b7f69d4b17254a/data/resources/wrenai.json)
- [unclecode-crawl4ai](https://github.com/christinekao/AI-Tool-Collection/blob/9ee601dc47b6249f1f41b07ec8b7f69d4b17254a/data/resources/unclecode-crawl4ai.json)
- [opendatalab-mineru](https://github.com/christinekao/AI-Tool-Collection/blob/9ee601dc47b6249f1f41b07ec8b7f69d4b17254a/data/resources/opendatalab-mineru.json)
- [agent-reach](https://github.com/christinekao/AI-Tool-Collection/blob/9ee601dc47b6249f1f41b07ec8b7f69d4b17254a/data/resources/agent-reach.json)
- [llm](https://github.com/christinekao/AI-Tool-Collection/blob/9ee601dc47b6249f1f41b07ec8b7f69d4b17254a/data/resources/llm.json)
- [pii-guard](https://github.com/christinekao/AI-Tool-Collection/blob/9ee601dc47b6249f1f41b07ec8b7f69d4b17254a/data/resources/pii-guard.json)
- [laya](https://github.com/christinekao/AI-Tool-Collection/blob/9ee601dc47b6249f1f41b07ec8b7f69d4b17254a/data/resources/laya.json)
- [omniroute](https://github.com/christinekao/AI-Tool-Collection/blob/9ee601dc47b6249f1f41b07ec8b7f69d4b17254a/data/resources/omniroute.json)
- [openai-codex](https://github.com/christinekao/AI-Tool-Collection/blob/9ee601dc47b6249f1f41b07ec8b7f69d4b17254a/data/resources/openai-codex.json)
- [github-agentic-workflows](https://github.com/christinekao/AI-Tool-Collection/blob/9ee601dc47b6249f1f41b07ec8b7f69d4b17254a/data/resources/github-agentic-workflows.json)
- [hindsight](https://github.com/christinekao/AI-Tool-Collection/blob/9ee601dc47b6249f1f41b07ec8b7f69d4b17254a/data/resources/hindsight.json)

圖文：既有 enterprise-knowledge-system、semantic-layer-query、system1-escalation-gate、agentic-ci-boundaries 已承擔相應原理；Combination renderer 尚非既有 MVP，暫不重畫或擴大正文隱藏。安全及資料限制由文字補足。維持19圖與正式關係。15筆三入口閱讀測試共45頁，尚未完成 CI。累計15/17提交（PR 建立後），最後兩筆 goal-build-evidence-learning-loop、voice-publish-evidence-social-content-loop；Workflow 0/36。跨 Workflow 重用、第三方整合與獨立閱讀未證。
