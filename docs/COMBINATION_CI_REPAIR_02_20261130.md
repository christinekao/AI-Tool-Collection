# Combination CI repair 02（2026-11-30）

#178 修正後 head 73a2fa2ad1ab4ed9b09a2993e2256cac87c414e8 的 validate job 141737416045 仍失敗：test-relationship-options.mjs 將原始14個空 rationale 寫死。改由 Canonical 非空條件核對統計；保留17組、58個成員候選、互通與升格禁止、階段索引及原 title/goal 識別契約。第一個統計測試仍以已審查 ID 與負例檢查缺失。此修正不更改資料或審查矩陣。#179 同步繼承。實際 CI 重跑待驗。
