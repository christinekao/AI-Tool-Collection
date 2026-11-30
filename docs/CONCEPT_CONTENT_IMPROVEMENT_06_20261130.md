# Concept Improvement 06｜調查、回饋、語意、租約、設計與隱私（2026-11-30）

基準 main `8d2d267b77e859b0911b8826382f0bdb8c0ca0f6`。#154 主線 P1、V2、Intake、Catalog Sync 及更新後 Pages 46292009361 均成功。#155 PR P1 46292285291、V2 46292285276、Intake 46292285233 均成功並合併；主線部署另驗。延續既有八批證據，不重做 Resource 審查。

| Concept | S/P/W | 改善 |
|---|---:|---|
| evidence-backed-agent-investigation | 3/2/1 | 主張、來源、時間、權威、矛盾及獨立重現 |
| closed-loop-social-content-system | 0/1/1 | 核准、實際發布回查、成效歸因及策略版本；未證真實回饋 |
| semantic-layer-for-ai | 1/1/1 | 指標口徑、粒度、Join、時間、查詢契約及實際資料權限 |
| lease-based-agent-task-coordination | 1/0/1 | 原子領取、到期、舊租約拒絕與交接；不把 advisory claim 當硬鎖 |
| outcome-first-minimal-brief-ai-web-design | 0/0/1 | 成果 Brief、固定事實、創意空間、瀏覽器及 SEO 獨立驗收 |
| reversible-privacy-boundary | 1/0/1 | 可信端代號映射、還原授權、外送檢查與再識別風險 |

共 16 條既有出向配對（S6/P4/W6）。Closed-loop social content 與 minimal brief 現有證據無 S；原 Cinematic UI 反向及出向 W 保留待裁決。REA 與 AgentRelay 既有 exampleRefs 維持；原高細節 Brief 的 originalSharedText、provenanceNote、suggestedReusablePrompt、relatedResourceRefs、relatedSkillRefs 完整保留。所有 ID、分類、Tags、source、typed refs、原欄位與應用情境保留。每筆四個驗收問題，風險含「未實測」，verification not-tested。所有候選方法屬概念驗收規格，非第三方實測。

## 原始案例與來源追溯

### evidence-backed-agent-investigation

[完整原始欄位及方法](https://github.com/christinekao/AI-Tool-Collection/blob/8d2d267b77e859b0911b8826382f0bdb8c0ca0f6/data/concepts/evidence-backed-agent-investigation.json)

原有 exampleRefs：[{"type":"resource","id":"rea"}]。保留全部引用，僅支持 Evidence 08 所列局部契約，不升格為完整 Runtime 或原子性證明。

### closed-loop-social-content-system

[完整原始欄位及方法](https://github.com/christinekao/AI-Tool-Collection/blob/8d2d267b77e859b0911b8826382f0bdb8c0ca0f6/data/concepts/closed-loop-social-content-system.json)

原始例子（歷史線索，非完整實作證明）：

- Social Post

### semantic-layer-for-ai

[完整原始欄位及方法](https://github.com/christinekao/AI-Tool-Collection/blob/8d2d267b77e859b0911b8826382f0bdb8c0ca0f6/data/concepts/semantic-layer-for-ai.json)

原始例子（歷史線索，非完整實作證明）：

- WrenAI

### lease-based-agent-task-coordination

[完整原始欄位及方法](https://github.com/christinekao/AI-Tool-Collection/blob/8d2d267b77e859b0911b8826382f0bdb8c0ca0f6/data/concepts/lease-based-agent-task-coordination.json)

原有 exampleRefs：[{"type":"resource","id":"arumwu-agentrelay"}]。保留全部引用，僅支持 Evidence 08 所列局部契約，不升格為完整 Runtime 或原子性證明。

### outcome-first-minimal-brief-ai-web-design

[完整原始欄位及方法](https://github.com/christinekao/AI-Tool-Collection/blob/8d2d267b77e859b0911b8826382f0bdb8c0ca0f6/data/concepts/outcome-first-minimal-brief-ai-web-design.json)

原始例子（歷史線索，非完整實作證明）：

- 第三方經驗分享：Cinematic UI 2.0 與 Opus 5.5，要求電影感及一眼可見的 SEO 設計巧思，其他細節依現有官網素材由 Agent 重設。

### reversible-privacy-boundary

[完整原始欄位及方法](https://github.com/christinekao/AI-Tool-Collection/blob/8d2d267b77e859b0911b8826382f0bdb8c0ca0f6/data/concepts/reversible-privacy-boundary.json)

原始例子（歷史線索，非完整實作證明）：

- PII Guard

## 後續

前五批 30/68 已合併，本分支新增六個 Concept；累計 36/68 內容已實作，PR CI 及主線部署另驗。不修改 733 條雙向關聯或處置 443 P/W 候選，不自動增刪正式 refs。
