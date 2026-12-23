#!/usr/bin/env node
import test from 'node:test';
import assert from 'node:assert/strict';
import {auditKnowledgeRelations,loadCanonical} from '../scripts/audit-knowledge-relations.mjs';
const original=loadCanonical();

test('Audit is read-only, complete and never equates duplicate signals with deletion approval',()=>{
 const result=auditKnowledgeRelations(original);
 assert.ok(result.scope.concepts>=68&&result.scope.combinations>=17&&result.scope.workflows>=36);
 assert.deepEqual(result.integrityErrors,[]);
 assert.equal(result.summary.matchedSameID,17);
 assert.equal(result.summary.reciprocalPairs,17);
 assert.equal(result.pairs.length,17);
 assert.ok(result.pairs.every(p=>p.action==='manual-review-only'));
 assert.ok(result.pairs.every(p=>p.reviewFlags.every(f=>typeof f==='string')));
});

test('Rationale, composition, reuse and stage evidence are distinct decision fields',()=>{
 const result=auditKnowledgeRelations(original);
 // The historical empty-rationale count is a baseline, not an invariant.
 const reviewed=original.combinations.filter(c=>c.intakeReview?.readingSpec?.id==='standard'&&c.intakeReview?.dedupeReview?.decision==='update');
 const legacy=new Set(['goal-build-evidence-learning-loop','local-pii-ai-processing-loop','voice-publish-evidence-social-content-loop']);
 const expected=new Set([...legacy,...reviewed.map(c=>c.id)]);
 const withRationale=result.pairs.filter(p=>p.rationalePresent).map(p=>p.id).sort();
 assert.deepEqual(withRationale,[...expected].sort());
 assert.equal(result.summary.withoutRationale,17-expected.size);
 for(const c of reviewed){
  assert.ok(c.problem?.trim()&&c.rationale?.trim(),c.id+' requires independent problem and composition rationale');
  assert.ok(Array.isArray(c.alternatives)&&c.alternatives.length>0,c.id+' requires recorded conditional alternatives');
  assert.equal(c.intakeReview.verification.status,'not-tested',c.id+' must not claim external integration');
 }
 const expectedFew=original.combinations.filter(c=>expected.has(c.id)&&(c.members||[]).length<2).length;
 assert.equal(result.summary.withRationaleButFewerThanTwoMembers,expectedFew);
 assert.equal(result.summary.withRationaleAndMultipleMembers,expected.size-expectedFew);
 assert.equal(result.summary.withoutRecordedCrossWorkflowReuse,17);
 assert.equal(result.summary.withoutAlternatives,17-reviewed.length);
 assert.ok(result.summary.independentWorkflows>=19);
 // Negative fixture: a missing rationale/alternatives must be reported even for a reviewed record.
 const fixture=structuredClone(original);
 const target=fixture.combinations.find(c=>c.id==='agent-stack');
 target.rationale='';target.alternatives=[];
 const missing=auditKnowledgeRelations(fixture).pairs.find(p=>p.id===target.id);
 assert.ok(missing.reviewFlags.includes('missing-composition-rationale'));
 assert.ok(missing.reviewFlags.includes('no-recorded-alternatives'));
 assert.ok(result.pairs.find(p=>p.id==='cross-agent-continuity-stack').stagesWithOutputs>0);
});

test('Audit never infers formal Concept links from titles, domains or tags',()=>{
 const records=structuredClone(original);
 const before=JSON.stringify(records);
 const result=auditKnowledgeRelations(records);
 assert.equal(JSON.stringify(records),before,'audit must not mutate any record');
 assert.ok(result.pairs.find(p=>p.id==='system-1-system-2-agent-routing-stack').conceptRefCount===0);
 assert.ok(result.pairs.find(p=>p.id==='goal-build-evidence-learning-loop').conceptRefCount>0);
});

test('Broken explicit typed references fail independently of semantic review flags',()=>{
 const data=structuredClone(original);
 data.combinations[0].workflowRefs.push({type:'workflow',id:'never-existing-workflow'});
 data.workflows.find(w=>w.combinationRefs).combinationRefs.push({type:'concept',id:'wrong-type'});
 const result=auditKnowledgeRelations(data);
 assert.ok(result.integrityErrors.some(x=>x.includes('never-existing-workflow')));
 assert.ok(result.integrityErrors.some(x=>x.includes('wrong-type')));
});

// Workflow reconstruction: reviewed stages must provide independent, nonempty contracts.
test('Rebuilt workflows retain structured stage outputs and gates without claiming runtime proof',()=>{
 const reviewed=original.workflows.filter(w=>w.addedAt<'2026-12-01'&&w.intakeReview?.readingSpec?.id==='standard'&&w.intakeReview?.dedupeReview?.decision==='update');
 for(const id of ["agent-stack","coding-agent-stack","codebase-agent-context-stack","cross-agent-continuity-stack","long-running-agent-foundation-stack","spec-multi-agent-delivery-evidence-qa-stack","generative-ui-stack","ai-vector-asset-code-stack","reference-agent-implementation","agentic-video-production-stack","stack","web-research-agent-stack","local-pii-ai-processing-loop","system-1-system-2-agent-routing-stack","stateful-repository-agent-automation-stack","goal-build-evidence-learning-loop","voice-publish-evidence-social-content-loop","ai-code-acceptance-review-testing-rollout-guide","audited-cross-harness-migration","chat-to-pythonanywhere-manual-vibe-coding-loop","diagram-to-code-error-handling-test-coverage-audit","dual-agent-website-handoff-and-verification","eval-gated-subagent-consolidation-workflow","evidence-backed-software-reconstruction","evidence-gated-trading-automation","ibkr-weekly-export-risk-adjusted-review","policy-first-reversible-ai-email-triage","scope-first-ai-pentest-remediation-loop","shared-agent-memory-feedback-loop","taiwan-stock-ai-pine-research-and-backtest","verification-first-agent-inner-loop","zeabur-oss-ai-assisted-self-hosted-install-workflow","claude-code-animation-reels-production-workflow","multi-model-interview-followup-and-feedback-practice","reference-led-ai-image-video-production","reference-to-reusable-video-pattern"])assert.ok(reviewed.some(w=>w.id===id),id+' missing reconstruction');
 assert.equal(reviewed.length,original.workflows.filter(w=>w.addedAt<'2026-12-01').length,'every original Workflow must be reviewed');
 for(const w of reviewed){
  assert.ok(w.problem?.trim()&&w.solutionStrategy?.trim(),w.id+' problem/strategy');
  assert.equal(w.intakeReview.verification.status,'not-tested');
  for(const s of w.stages){assert.ok(s.purpose?.trim()&&s.gate?.trim()&&Array.isArray(s.outputs)&&s.outputs.length>0&&s.outputs.every(x=>typeof x==='string'&&x.trim()),w.id+' '+s.id+' incomplete stage');}
 }
});
