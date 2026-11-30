/* Shared safe renderer for the versioned learning diagrams. No external libraries. */
(function(root){
 'use strict';
 let records=[],approvedCoverage=[];
 // Explicit semantic review, not similarity-based deletion. Original text is a version guard, not a second knowledge record.
 const reviewedCoverage=Object.freeze([Object.freeze({
  owner:'system-1-decision-layer',diagramId:'system1-escalation-gate',
  diagramSha256:'68649266a4fb4d9ef041f6f5677714d38109d5574357b91f4cbb1940f51578f4',
  method:"設定低信心、資料缺失、衝突或高風險案例的 abstain／升級條件；較大模型或人工判斷仍需驗收，高風險行為由獨立政策核准。"
 })]);
 const esc=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const arr=value=>Array.isArray(value)?value:[];
 const role=value=>['primary','gate'].includes(value)?' kd-'+value:'';
 function renderDiagram(d){
  const groups=arr(d.groups).map(g=>'<div class="kd-group"><h4>'+esc(g.title)+'</h4>'+arr(g.rows).map(r=>{
   const nodes=arr(r.nodes);
   return '<div class="kd-row" data-count="'+Math.min(nodes.length,6)+'">'+nodes.map(n=>'<div class="kd-node'+role(n.role)+'"><strong>'+esc(n.title)+'</strong><span>'+esc(n.detail)+'</span></div>').join('')+'</div>'+(r.connection?'<div class="kd-connector"><span aria-hidden="true">↓</span><span>'+esc(r.connection)+'</span></div>':'');
  }).join('')+'</div>').join('');
  const refs=arr(d.sourceConceptIds).map(id=>'<a href="index.html#/concepts/'+encodeURIComponent(id)+'">'+esc(id)+'</a>').join(' · ');
  return '<figure class="kd-figure" data-diagram-id="'+esc(d.id)+'"><div class="kd-head"><span class="kd-kind">'+(d.kind==='candidate'?'概念組合候選 · 未實測':'核心原理 · 示意')+'</span><h3>'+esc(d.title)+'</h3></div>'+groups+'<figcaption><strong>核心原理</strong><p>'+esc(d.takeaway)+'</p><p class="kd-boundary">'+esc(d.boundary)+'</p><details class="kd-sources"><summary>對應的既有知識來源（閱讀導覽，非 Graph 關聯）</summary><p>'+refs+'</p></details></figcaption></figure>';
 }
 const nonempty=value=>typeof value==='string'&&value.trim().length>0;
 function validDiagram(d){
  return !!(d&&nonempty(d.id)&&nonempty(d.owner)&&nonempty(d.title)&&nonempty(d.takeaway)&&nonempty(d.boundary)&&['principle','candidate'].includes(d.kind)&&
   Array.isArray(d.sourceConceptIds)&&d.sourceConceptIds.includes(d.owner)&&d.sourceConceptIds.every(nonempty)&&
   arr(d.groups).length&&d.groups.every(g=>g&&nonempty(g.title)&&arr(g.rows).length&&g.rows.every((r,i)=>r&&arr(r.nodes).length>0&&r.nodes.length<=6&&r.nodes.every(n=>n&&nonempty(n.title)&&nonempty(n.detail)&&(!n.role||['primary','gate'].includes(n.role)))&&(i<g.rows.length-1?nonempty(r.connection):!r.connection))));
 }
 function render(id,data=records){return arr(data).filter(d=>validDiagram(d)&&d.owner===id).map(renderDiagram).join('')}
 async function digest(d){
  const bytes=new TextEncoder().encode(JSON.stringify(d));
  const hash=await root.crypto.subtle.digest('SHA-256',bytes);
  return Array.from(new Uint8Array(hash),v=>v.toString(16).padStart(2,'0')).join('');
 }
 async function verifyCoverage(data){
  if(!root.crypto?.subtle||typeof TextEncoder==='undefined')return [];
  const accepted=[];
  for(const rule of reviewedCoverage){
   // Count raw IDs before structural filtering: even malformed or wrong-owner duplicates invalidate coverage.
   const candidates=data.filter(d=>d?.id===rule.diagramId);
   try{if(candidates.length===1&&validDiagram(candidates[0])&&candidates[0].owner===rule.owner&&candidates[0].kind==='principle'&&await digest(candidates[0])===rule.diagramSha256)accepted.push(rule)}catch(error){/* keep full text */}
  }
  return accepted;
 }
 function renderConcept(record){
  const methods=record?.solutionMethods;
  let html='';
  try{html=render(record?.id)}catch(error){return {html:'',methods}}
  if(!html||!Array.isArray(methods))return {html,methods};
  const applicable=approvedCoverage.filter(rule=>rule.owner===record.id);
  // Preserve duplicate occurrences conservatively; only one exact reviewed occurrence may be omitted.
  const visible=methods.filter(method=>!applicable.some(rule=>rule.method===method&&methods.filter(m=>m===method).length===1));
  return {html,methods:visible};
 }
 async function load(){
  records=[];approvedCoverage=[];
  try{
   const response=await fetch('data/knowledge-diagrams.json',{cache:'no-store'});
   if(!response.ok)throw Error('Diagram data HTTP '+response.status);
   const data=await response.json();
   if(data.schemaVersion!==1||!Array.isArray(data.diagrams))throw Error('Invalid diagram data');
   records=data.diagrams.filter(validDiagram);
   approvedCoverage=await verifyCoverage(data.diagrams);
  }catch(error){records=[];approvedCoverage=[];console.warn('Optional learning diagrams unavailable; retaining canonical knowledge',error)}
 }
 root.KnowledgeDiagrams=Object.freeze({load,render,renderDiagram,renderConcept});
})(globalThis);
