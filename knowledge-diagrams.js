/* Shared safe renderer for the versioned learning diagrams. No external libraries. */
(function(root){
 'use strict';
 let records=[];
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
 function render(id,data=records){return arr(data).filter(d=>d.owner===id).map(renderDiagram).join('')}
 async function load(){
  try{
   const response=await fetch('data/knowledge-diagrams.json',{cache:'no-store'});
   if(!response.ok)throw Error('Diagram data HTTP '+response.status);
   const data=await response.json();
   if(data.schemaVersion!==1||!Array.isArray(data.diagrams))throw Error('Invalid diagram data');
   records=data.diagrams;
  }catch(error){records=[];console.warn('Optional learning diagrams unavailable; retaining canonical knowledge',error)}
 }
 root.KnowledgeDiagrams=Object.freeze({load,render,renderDiagram});
})(globalThis);
