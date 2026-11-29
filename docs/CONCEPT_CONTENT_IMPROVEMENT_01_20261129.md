# Concept Improvement 01｜反向關聯及首批內容改善（2026-11-29）

基準 main `60d3209e79fab0d952e775bfd2dc5c861afe9468`，#150 已合併。直接讀取 68 個 Canonical Concept 並遞迴擷取 type=resource 的引用，共 24 條、24 個不同有向配對。21 個與八批已審的 Resource 出向配對互為反向；另 3 個是 AI Coding Stack Concept 的 relatedResourceRefs。以下沿用相應出向證據及原 Concept 職責定義，不宣稱重新測試第三方。

| 判定 | 數量 |
|---|---:|
| S 局部支持 | 10 |
| P 部分支持 | 12 |
| W 證據不足 | 2 |
| 合計 | 24 |

| Concept | Resource | 引用路徑 | 判定 | 證據界線 |
|---|---|---|---|---|
| [agent-native-tool-abstraction](../data/concepts/agent-native-tool-abstraction.json) | [rea](../data/resources/rea.json) | `exampleRefs.0` | P | MCP/CLI 與錯誤類別文件；全部入口及 Provider 互通未驗。 |
| [ai-coding-stack-agent-ade-model-gateway-spec-architecture-knowledge](../data/concepts/ai-coding-stack-agent-ade-model-gateway-spec-architecture-knowledge.json) | [orca](../data/resources/orca.json) | `relatedResourceRefs.0` | P | Worktree、主機能力與協調切面支持 ADE 職責；非完整五職責整合。 |
| [ai-coding-stack-agent-ade-model-gateway-spec-architecture-knowledge](../data/concepts/ai-coding-stack-agent-ade-model-gateway-spec-architecture-knowledge.json) | [openrouter-ai](../data/resources/openrouter-ai.json) | `relatedResourceRefs.1` | P | 供應商選擇、備援及 API 文件支持 Gateway 職責；非自動模型路由或整合保證。 |
| [ai-coding-stack-agent-ade-model-gateway-spec-architecture-knowledge](../data/concepts/ai-coding-stack-agent-ade-model-gateway-spec-architecture-knowledge.json) | [openai-codex](../data/resources/openai-codex.json) | `relatedResourceRefs.2` | P | 操作核准、執行與事件生命週期支持 Harness 職責；非完整五職責架構。 |
| [cross-agent-harness-portability](../data/concepts/cross-agent-harness-portability.json) | [claude-codex-harness-sync](../data/resources/claude-codex-harness-sync.json) | `exampleRefs.0` | S | 兩 Host 差異、可同步與人工處理分類。 |
| [cross-agent-shared-memory](../data/concepts/cross-agent-shared-memory.json) | [amp-agent-memory-protocol](../data/resources/amp-agent-memory-protocol.json) | `exampleRefs.0` | S | Issue/Comment 索引與召回契約。 |
| [cross-layer-software-reconstruction](../data/concepts/cross-layer-software-reconstruction.json) | [rea](../data/resources/rea.json) | `exampleRefs.0` | P | 跨層調查與獨立驗收規格；核心及端到端未驗。 |
| [episodic-character-asset-consistency](../data/concepts/episodic-character-asset-consistency.json) | [chatfire-ai-huobao-drama](../data/resources/chatfire-ai-huobao-drama.json) | `exampleRefs.0` | P | 角色場景提示詞持久化；跨鏡一致未證。 |
| [episodic-character-asset-consistency](../data/concepts/episodic-character-asset-consistency.json) | [hbai-ltd-toonflow-app](../data/resources/hbai-ltd-toonflow-app.json) | `exampleRefs.1` | P | 多參考與資產管理；跨鏡識別未證。 |
| [episodic-character-asset-consistency](../data/concepts/episodic-character-asset-consistency.json) | [forget-c-jellyfish](../data/resources/forget-c-jellyfish.json) | `exampleRefs.2` | P | 章節、角色及資產管理；跨鏡版本、身份及驗收未查。 |
| [episodic-character-asset-consistency](../data/concepts/episodic-character-asset-consistency.json) | [waooai-waoowaoo](../data/resources/waooai-waoowaoo.json) | `exampleRefs.3` | W | 媒體正規化及寫入規則不證跨鏡角色識別；與出向 W 重疊。 |
| [episodic-character-asset-consistency](../data/concepts/episodic-character-asset-consistency.json) | [hkuds-vimax](../data/resources/hkuds-vimax.json) | `exampleRefs.4` | P | 角色及分鏡階段；跨鏡身分及版本未驗。 |
| [eval-gated-subagent-consolidation](../data/concepts/eval-gated-subagent-consolidation.json) | [anthropics-single-agent-loop-kit](../data/resources/anthropics-single-agent-loop-kit.json) | `exampleRefs.0` | S | trace、候選折疊及品質／成本／延遲 baseline 對照。 |
| [evidence-backed-agent-investigation](../data/concepts/evidence-backed-agent-investigation.json) | [rea](../data/resources/rea.json) | `exampleRefs.0` | S | 義務、矛盾、證據權威及未驗狀態契約。 |
| [evidence-before-execution](../data/concepts/evidence-before-execution.json) | [anti-gambling-trader-tw](../data/resources/anti-gambling-trader-tw.json) | `exampleRefs.0` | P | 績效與宣稱檢查，非實際動作前置驗收。 |
| [lease-based-agent-task-coordination](../data/concepts/lease-based-agent-task-coordination.json) | [arumwu-agentrelay](../data/resources/arumwu-agentrelay.json) | `exampleRefs.0` | S | Task Lease、heartbeat 及 scope claim；非 Git 衝突保證。 |
| [outcome-first-minimal-brief-ai-web-design](../data/concepts/outcome-first-minimal-brief-ai-web-design.json) | [akseolabs-seo-cinematic-ui](../data/resources/akseolabs-seo-cinematic-ui.json) | `relatedResourceRefs.0` | W | 設計及畫面探測不證 minimal brief 與事實／創意決策分離；與出向 W 重疊。 |
| [outcome-weighted-agent-memory](../data/concepts/outcome-weighted-agent-memory.json) | [amp-agent-memory-protocol](../data/resources/amp-agent-memory-protocol.json) | `exampleRefs.0` | S | 結果加權及撤銷規則。 |
| [progressive-context-recall](../data/concepts/progressive-context-recall.json) | [amp-agent-memory-protocol](../data/resources/amp-agent-memory-protocol.json) | `exampleRefs.0` | P | 範圍匹配及摘要；分層預算與效果待驗。 |
| [prompt-to-output-comparative-learning](../data/concepts/prompt-to-output-comparative-learning.json) | [skillry-opus-5-5-video-pattern-library](../data/resources/skillry-opus-5-5-video-pattern-library.json) | `exampleRefs.0` | S | 原提示、原影片與重製比較教學契約。 |
| [reference-backed-pattern-mining](../data/concepts/reference-backed-pattern-mining.json) | [skillry-opus-5-5-video-pattern-library](../data/resources/skillry-opus-5-5-video-pattern-library.json) | `exampleRefs.0` | P | 案例與重製差異是研究入口，未完成跨案例原理驗證。 |
| [risk-adaptive-agent-code-review](../data/concepts/risk-adaptive-agent-code-review.json) | [anthropic-solving-code-review-at-anthropic](../data/resources/anthropic-solving-code-review-at-anthropic.json) | `exampleRefs.0` | S | 按改動風險分配審查、證據與可回復發布的文件方法。 |
| [source-first-job-intelligence](../data/concepts/source-first-job-intelligence.json) | [strelov1-freehire](../data/resources/strelov1-freehire.json) | `exampleRefs.0` | S | 正式來源聲明及職缺查詢、公司名與職稱整理契約；未驗覆蓋。 |
| [source-first-job-intelligence](../data/concepts/source-first-job-intelligence.json) | [strelov1-freehire-mcp](../data/resources/strelov1-freehire-mcp.json) | `exampleRefs.1` | S | 職缺搜尋、履歷證據比對及追蹤契約；未查服務端。 |

兩個 W 的反向引用須與對應出向候選一起裁決，不能只移除一側。另 3 條單向引用皆為架構職責的局部參考，不要求機械補上反向配對。此處 S/P/W 是獨立方向及欄位語意，與 709 條出向分開統計。

## 六個 Canonical Concept 已修改

| Concept | 內容改善 | 保留項目 |
|---|---|---|
| agent-credential-isolation | 身份、broker、scope、短期授權、撤銷、子程序及日誌測試；ZDR、額度和登入反例 | ID、tags、classification、source |
| source-grounded-product-media | claim→產品版本／功能證據→分鏡；合成素材標示、逐鏡核對及重製；Guizang 尚缺證據 | 同上 |
| confidence-gated-automation | 獨立標註資料、校準、覆蓋率、錯誤成本、拒答／人工升級；信心不能跳過安全 Gate | 同上 |
| design-to-code-loop | 意圖→視覺稿→可編輯實作→真實瀏覽器→回寫→回歸；動效及可及性 | 同上 |
| reference-backed-pattern-mining | 獨立案例、可比較結果、反例及遷移；既有 Skillry exampleRefs 保留為部分支持研究入口 | 同上、exampleRefs |
| workflow-agent-system-agent-os-three-layer-architecture | 固定流程、模型提案、政策執行分工；冪等、恢復及治理測試；候選教材不升格為已驗證整合 | 同上、layers、originalNote、relatedConceptRefs |

全部使用原有欄位；僅更新 definition、solutionMethods、validationQuestions、適用的 examples／applicationScenarios／antiPatterns、updatedAt 及 intakeReview 的風險／驗證敘述。保留原始來源、schemaVersion、ID、標題、分類、標籤及所有 typed refs。修改前以程式比較這些不變量；後續須從分支讀回並檢查 CI。沒有改變 709 出向／24 反向關聯，443 待改善候選仍待裁決，不宣稱安全性、模型校準或第三方整合已測。

下一輪先確認本 PR 的 P1 Graph Unit Tests、V2 Data Validate 及合併後 catalog／Pages 回歸，才計入正式改善 6/68；續做其餘 Concept 內容，依證據缺口及語意錯配優先。不得重複 Resource 審查或自動修改正式 refs。
