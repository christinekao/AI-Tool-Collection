# Workflow Quality Review 05｜Engineering Verification（2026-11-30）

固定基準 `04d0fb45f34d8f0fa0c835281ef283911f279dd6`（#186 head）。#184、#185 主線及部署已驗；#186 四項 CI 通過並合併 5d64fa418c3062e9f0970cdd515af0d2de639131，主線與正式站另驗。

本批七筆、37 階段。原全部 problem／strategy／purpose／outputs 已存在，原有 67 項輸出保留，9 個空或缺失 Gate 補齊。採增量補強：原 problem、strategy、purpose、outputs、非空 gate 原文保留；原 stage ID/title/順序、uses/unresolvedUses、正式引用、goal、notes、Tags、分類、歷史來源及其他專屬欄位均不變。重讀七筆 Workflow、五筆 Resource 的用途及限制、五筆 Skill 用途／來源與 Prompt 資料欄位，未重新核實上游文件或逐項運行。無同名 Combination；不新增成員或工具關聯。

| 固定原版 | 階段 | 補強責任 |
|---|---:|---|
| [ai-code-acceptance-review-testing-rollout-guide](https://github.com/christinekao/AI-Tool-Collection/blob/04d0fb45f34d8f0fa0c835281ef283911f279dd6/data/workflows/ai-code-acceptance-review-testing-rollout-guide.json) | 6 | 以同一基準版本與可重現證據串連驗收、回歸及發布決策，缺關鍵證據即阻擋放行。 |
| [audited-cross-harness-migration](https://github.com/christinekao/AI-Tool-Collection/blob/04d0fb45f34d8f0fa0c835281ef283911f279dd6/data/workflows/audited-cross-harness-migration.json) | 5 | 使用唯讀盤點與遮罩差異，按核准範圍轉譯 Codex 設定並讀回、驗生效，保留 Claude 原樣與可回復基準。 |
| [chat-to-pythonanywhere-manual-vibe-coding-loop](https://github.com/christinekao/AI-Tool-Collection/blob/04d0fb45f34d8f0fa0c835281ef283911f279dd6/data/workflows/chat-to-pythonanywhere-manual-vibe-coding-loop.json) | 5 | 以人員持有的現況版本、最小 diff、隔離測試與實際回報作為每輪唯一基準；正式部署須另核准。 |
| [diagram-to-code-error-handling-test-coverage-audit](https://github.com/christinekao/AI-Tool-Collection/blob/04d0fb45f34d8f0fa0c835281ef283911f279dd6/data/workflows/diagram-to-code-error-handling-test-coverage-audit.json) | 6 | 採固定來源版本及逐節點證據矩陣，保留原五項交付與唯讀邊界；對沒有證據的分支不補畫成事實。 |
| [dual-agent-website-handoff-and-verification](https://github.com/christinekao/AI-Tool-Collection/blob/04d0fb45f34d8f0fa0c835281ef283911f279dd6/data/workflows/dual-agent-website-handoff-and-verification.json) | 4 | 以版本化 handoff、基準 SHA、明確角色及獨立驗收連接規劃、實作與 Review，不預設模型、Skill 或成本優勢。 |
| [eval-gated-subagent-consolidation-workflow](https://github.com/christinekao/AI-Tool-Collection/blob/04d0fb45f34d8f0fa0c835281ef283911f279dd6/data/workflows/eval-gated-subagent-consolidation-workflow.json) | 5 | 固定評估集、環境、模型與可比較預算，逐次修改一個邊界；依逐任務差異、關鍵鏈路、安全及人工核准決策，不將模擬測試當生產模型成果。 |
| [evidence-backed-software-reconstruction](https://github.com/christinekao/AI-Tool-Collection/blob/04d0fb45f34d8f0fa0c835281ef283911f279dd6/data/workflows/evidence-backed-software-reconstruction.json) | 6 | 限自有或明確授權目標，保存可追溯、可反駁的行為證據；以獨立實作規格及測試驗證，不複製受保護原始碼或繞過限制。 |

## 驗收與限制
保留原 Diagram Audit 五項交付、acceptanceCriteria、statusVocabulary 及唯讀限制；Harness 僅核准 Codex 端且不複製秘密；PythonAnywhere 不盲貼指令；Subagent 對照逐任務變化與真實成本，未核准付費不執行；Reconstruction 只限自有或明確授權目標。Graph、Audit06 與既有19圖不變。只擴充 Workflow 的結構及三入口瀏覽器驗收（新增21頁，累計72頁）；Combination 仍17筆，不把獨立 Workflow 加入組合測試。CI／正式站／獨立閱讀與第三方實際運行另驗。下一批 F：Data, Operations & Security（8筆）。

## CI 追蹤
#187 原 V2／Intake／Live 成功，P1 run 46416004141 job 141838740173 在 Combination detail 的 waitFor Runtime.evaluate 報 Uncaught；#186 主線 Live run 46415477937 類似例外。日誌未含具體 JS exception，不能確認根因。補強 body 未就緒時的等待條件與 exception description／expression／等待項目診斷，不吞掉其他例外、不改正文斷言、不降低驗收標準；待新 CI。