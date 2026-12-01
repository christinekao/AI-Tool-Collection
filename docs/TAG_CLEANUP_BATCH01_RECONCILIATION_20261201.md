# PR #21 reconciliation — 2026-12-01

Historical source: [#21 original changes](https://github.com/christinekao/AI-Tool-Collection/pull/21/files). Immutable base: [69bc929](https://github.com/christinekao/AI-Tool-Collection/commit/69bc929d7966affc660e56a837f5b38cf77cb492).

All 12 current records exactly match the original 318 raw Tags. None of the original 258 planned deletions had been implemented. The current migration removes 113 of those historical tags (318 → 205); 145 proposed removals are retained conservatively. No tag is added. All original five retained tags per record, controlled normalized IDs, classification, references, sources and non-tag content are preserved. Only tags and updatedAt are changed. The 145 retained candidates are not declared redundant: some lack independently established exact wording; others protect controlled retrieval facets or user-priority markers. Literal matching is evidence of repeated wording, not evidence of human search efficiency or tool interoperability.

Per-tag evidence and reasons: `scripts/fixtures/tag-cleanup-batch01-20261201.json`. The existing V2 Catalog Sync workflow rebuilds derived indexes on main; the PR validation workflow rebuilds and checks them before merge. The existing test suite is not reduced. Final deployment and closure remain pending.

| Resource | Before | Removed | After |
|---|---:|---:|---:|
| anthropics-financial-services | 28 | 15 | 13 |
| aws-samples-sample-agent-cost-bench | 19 | 5 | 14 |
| block-buzz | 28 | 11 | 17 |
| claude-mem | 31 | 13 | 18 |
| cyyeh-agent-loop-visualizer | 29 | 13 | 16 |
| graphify-labs-graphify | 23 | 7 | 16 |
| humanlayer | 25 | 5 | 20 |
| kieiken-project-hub | 28 | 5 | 23 |
| microsoft-tokeneconomizer | 27 | 8 | 19 |
| oh-my-mermaid | 25 | 7 | 18 |
| pingdotgg-t3code | 28 | 12 | 16 |
| strelov1-freehire | 27 | 12 | 15 |
| Total | 318 | 113 | 205 |
