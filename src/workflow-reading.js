/* Shared read-only Workflow-first reading for the 17 audited pairs. No mutations or inferred references. */
(function(root,factory){
 const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;if(root)root.WorkflowReading=api;
})(typeof window==='object'?window:null,function(){
 'use strict';
 // Explicitly scoped to the audited pairs; future combinations require review.
 const reviewedIDs=new Set(["agent-stack","agentic-video-production-stack","ai-vector-asset-code-stack","codebase-agent-context-stack","coding-agent-stack","cross-agent-continuity-stack","generative-ui-stack","goal-build-evidence-learning-loop","local-pii-ai-processing-loop","long-running-agent-foundation-stack","reference-agent-implementation","spec-multi-agent-delivery-evidence-qa-stack","stack","stateful-repository-agent-automation-stack","system-1-system-2-agent-routing-stack","voice-publish-evidence-social-content-loop","web-research-agent-stack"]);
 const list=x=>Array.isArray(x)?x:[];
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const has=(refs,type,id)=>list(refs).some(x=>x?.type===type&&x.id===id);
 async function load(){try{const r=await fetch('data/relationship-audit/RELATIONSHIP_AUDIT06_OPTIONS_REVIEW_20261124.json');return r.ok?await r.json():null}catch{return null}}
 function model(flow,catalog,review,validator){
  if(!reviewedIDs.has(flow?.id)||flow.entityType!=='workflow')return null;
  const ws=list(catalog?.workflows).filter(w=>w.id===flow.id),cs=list(catalog?.combinations).filter(c=>c.id===flow.id);
  if(ws.length!==1||cs.length!==1)return null;
  const w=ws[0],c=cs[0];
  if(w.entityType!=='workflow'||c.entityType!=='combination'||w.title!==c.title||w.goal!==c.goal||
    !has(w.combinationRefs,'combination',c.id)||!has(c.workflowRefs,'workflow',w.id))return null;
  const members=list(c.members).map(ref=>{
   const found=list(catalog.resources).filter(x=>x.id===ref?.id&&x.entityType==='resource');
   return {id:ref?.id,title:found.length===1?found[0].title:ref?.id,linkable:ref?.type==='resource'&&found.length===1};
  });
  let row=null;
  try{const a=validator?.inspect(review,catalog);if(a?.ok&&members.every(x=>x.linkable))row=a.byWorkflow.get(w.id)||null}catch{}
  return {combo:c,members,row,stages:list(w.stages)};
 }
 function render(flow,catalog,review,validator,mode='catalog'){
  const m=model(flow,catalog,review,validator);if(!m)return '';
  const href=(type,id)=>mode==='knowledge'?'#/node/'+type+'/'+encodeURIComponent(id):'#/'+(type==='resource'?'resources':'combinations')+'/'+encodeURIComponent(id);
  const link=(type,id,label)=>'<a href="'+esc(href(type,id))+'">'+esc(label)+'</a>';
  const ul=items=>'<ul>'+items.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul>';
  const member=id=>{const x=m.members.find(a=>a.id===id);return x?.linkable?link('resource',x.id,x.title):esc(id)};
  const c=m.combo;
  const lane=m.row?'<p class="wf-reading-lane" data-review-lane="'+esc(m.row.reviewLane)+'"><strong>'+esc(validator.laneLabel(m.row.reviewLane))+'</strong> · '+esc(validator.sourceLabel(m.row.sourceLevel))+'</p>':'';
  const safety=m.row?.reviewLane==='safety-boundary-first'?'<p class="wf-reading-caution" data-safety-first><strong>先確認安全與權限</strong>：上方流程的授權、資料範圍及停止條件優先於工具選擇；沒有必要證據，不應執行。</p>':'';
  let h='<section class="wf-reading" data-workflow-reading="'+esc(flow.id)+'" aria-label="實作選型"><div class="wf-reading-kicker">WORKFLOW FIRST · 實作選型</div><h3>實作選型：如何搭配與取捨</h3><p>先理解上方流程及驗收，再依任務選用能力。正式收藏引用不代表必須安裝、工具互通或已執行。</p>'+lane+safety+'<p class="wf-reading-source">'+link('combination',c.id,'查看原始 Combination')+'</p><details class="wf-reading-details"><summary>搭配原因與替代方式</summary><p>'+esc(c.rationale)+'</p>'+ul(list(c.alternatives))+'</details>';
  h+='<div class="wf-reading-members"><h4>正式成員（'+m.members.length+'）</h4>'+(m.members.length?'<ul>'+m.members.map(x=>'<li>'+member(x.id)+'</li>').join('')+'</ul>':'<p>尚無正式工具成員；仍可依上方完整流程執行與驗收。</p>')+'</div>';
  if(list(c.unresolvedMembers).length)h+='<details class="wf-reading-details"><summary>尚未建立正式收藏的選項（'+c.unresolvedMembers.length+'）</summary>'+ul(c.unresolvedMembers)+'</details>';
  if(!m.row)return h+'<p class="wf-reading-caution" data-review-unavailable>階段候選資料無法核實；不顯示推測對應，原始 Workflow 與正式組合仍可閱讀。</p></section>';
  h+='<div class="wf-reading-caution" data-review-only><strong>階段候選 · REVIEW ONLY</strong><p>以下依 Audit06 來源文字對應，不是正式 stage uses，也不是必備或已驗證相容的工具。'+esc(m.row.gap)+'</p></div>';
  if(!m.row.options.length)h+='<p data-zero-options>沒有已建立的工具候選；依流程的輸入、產物及 Gate 判斷，不生成替代工具。</p>';
  else{
   h+='<ol class="wf-reading-stages">'+m.stages.map((s,i)=>{
    const opts=validator.optionsForStage(m.row,i);
    return '<li data-stage-index="'+i+'"><strong>'+esc(s.title||s.id)+'</strong>'+(opts.length?'<ul>'+opts.map(o=>'<li data-candidate-resource="'+esc(o.resourceId)+'">'+member(o.resourceId)+'</li>').join('')+'</ul>':'<p>未建立此階段的工具候選。</p>')+'</li>';
   }).join('')+'</ol>';
   const unmatched=validator.unassignedOptions(m.row);
   if(unmatched.length)h+='<h4>尚未定位階段的正式成員</h4><ul>'+unmatched.map(o=>'<li data-unassigned-resource="'+esc(o.resourceId)+'">'+member(o.resourceId)+'</li>').join('')+'</ul>';
  }
  return h+'<p><strong>下一個證據：</strong>'+esc(m.row.nextEvidence)+'</p><p><a href="data/relationship-audit/RELATIONSHIP_AUDIT06_OPTIONS_REVIEW_20261124.json">查看 Audit06 原始審查資料</a></p></section>';
 }
 return Object.freeze({load,model,render});
});
