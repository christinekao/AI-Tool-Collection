# Concept Improvement 05｜治理、互動、保真、覆核與可編輯資產（2026-11-30）

基準 main `6b9b955f24ff99111f8445f98f80d10672af6e68`。#153 已完成 Catalog Sync、P1、V2、Intake 及更新後 Pages 46289099693；#154 PR P1 46289047238、V2 46289047258、Intake 46289047246 全數成功並合併，主線部署另驗。延續八批既有證據，不重複 Resource 審查。

| Concept | S/P/W | 改善 |
|---|---:|---|
| agent-organization-control-plane | 1/7/1 | 任務所有權、心跳、預算、審批與實際執行約束 |
| motion-interaction-layer | 9/6/1 | 觸發、狀態、時序、取消、清理及可及性 |
| evidence-preserving-visual-abstraction | 2/4/1 | 來源事實、不變量、語意拓樸與照片空間保真區別 |
| heterogeneous-model-review | 0/4/1 | 實際模型差異、獨立上下文、原始證據及可重現裁決 |
| reference-application-pattern-mining | 0/4/1 | 應用拆解、可比較案例、取捨與新情境驗收 |
| editable-generative-assets | 2/2/1 | 生成後結構、局部編輯、往返格式及保真 |

合計 47 條既有出向配對（S14/P27/W6）。異質模型覆核與應用模式萃取仍無 S；本輪改善不等於補成已證工具能力。所有正式引用、ID、分類、Tags、source 及原有欄位保留；原始例子另存本報告並可查基準版本。全部應用情境維持「示意：」、風險含「未實測」、verification not-tested、每筆四個驗收問題。

## 原始案例及來源追溯

### agent-organization-control-plane

[完整原始欄位及方法](https://github.com/christinekao/AI-Tool-Collection/blob/6b9b955f24ff99111f8445f98f80d10672af6e68/data/concepts/agent-organization-control-plane.json)

原始例子（歷史線索，非完整實作證明）：

- Paperclip

### motion-interaction-layer

[完整原始欄位及方法](https://github.com/christinekao/AI-Tool-Collection/blob/6b9b955f24ff99111f8445f98f80d10672af6e68/data/concepts/motion-interaction-layer.json)

原始例子（歷史線索，非完整實作證明）：

- Motion.dev
- Anime.js
- motion-dev-animations-skill
- Motion Sites
- Particles Casberry
- MotionSites AI
- Bencho
- landing.love
- Rive
- OneTake
- GSAP Skills
- Guizang Product Video Skill

### evidence-preserving-visual-abstraction

[完整原始欄位及方法](https://github.com/christinekao/AI-Tool-Collection/blob/6b9b955f24ff99111f8445f98f80d10672af6e68/data/concepts/evidence-preserving-visual-abstraction.json)

原始例子（歷史線索，非完整實作證明）：

- Photo Riso Poster

### heterogeneous-model-review

[完整原始欄位及方法](https://github.com/christinekao/AI-Tool-Collection/blob/6b9b955f24ff99111f8445f98f80d10672af6e68/data/concepts/heterogeneous-model-review.json)

原始例子（歷史線索，非完整實作證明）：

- Claude → Codex Review
- Orca multi-agent workflow
- Agency Agents
- Orca
- LoopAgentTeams

### reference-application-pattern-mining

[完整原始欄位及方法](https://github.com/christinekao/AI-Tool-Collection/blob/6b9b955f24ff99111f8445f98f80d10672af6e68/data/concepts/reference-application-pattern-mining.json)

原始例子（歷史線索，非完整實作證明）：

- ZhuLinsen/daily_stock_analysis
- Reactive Resume

### editable-generative-assets

[完整原始欄位及方法](https://github.com/christinekao/AI-Tool-Collection/blob/6b9b955f24ff99111f8445f98f80d10672af6e68/data/concepts/editable-generative-assets.json)

原始例子（歷史線索，非完整實作證明）：

- Arrow 2
- Recraft
- Rive
- Motion.dev

## 後續

前四批已合併 24/68；本分支新增六個內容改善，累計 30/68 已提交候選。先驗 P1、V2、Unified Intake，再合併並核對主線 Catalog Sync 及 Pages。不重做 Resource 審查，不自動增刪正式 refs。
