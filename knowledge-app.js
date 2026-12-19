'use strict';
/* Cross-domain knowledge discovery. Text search never invents graph edges. */
const LABEL={problem:'Problem',concept:'Concept',resource:'Resource',skill:'Skill',workflow:'Workflow',prompt:'Prompt',combination:'Combination'};
const ROUTES={resource:'resources',skill:'skills',concept:'concepts',prompt:'prompts',combination:'combinations',workflow:'workflows'};
const REL={explained_by:'相關原理',supported_by:'適用工具／技能',guided_by:'相關流程／提示詞',combined_in:'工具組合',has_subproblem:'延伸問題',declared_reference:'原有資料引用'};
const KG={graph:null,byKey:new Map(),incoming:new Map(),outgoing:new Map(),problems:[],query:'',type:'all',limit:24,focusKey:null,selectedNode:null,scrollOnChange:false,catalog:null,recordIndex:new Map(),problemDocs:new Map(),problemLoading:new Set(),didBind:false};
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const safeUrl=u=>{try{const x=new URL(u);return /^https?:$/.test(x.protocol)?x.href:''}catch{return ''}};
const shorten=(s,n=130)=>{const t=String(s??'').trim().replace(/\s+/g,' ');return t.length>n?t.slice(0,n-1)+'…':t};
const nodeKey=(type,id)=>type+':'+id;
const typeName=node=>LABEL[node.type]||node.type;
const detailUrl=node=>node.type==='problem'?'#/problem/'+encodeURIComponent(node.id):'index.html#/'+ROUTES[node.type]+'/'+encodeURIComponent(node.id);
function setData(graph){
 if(graph?.schemaVersion!==1||!Array.isArray(graph.nodes)||!Array.isArray(graph.edges))throw Error('Unsupported knowledge graph');
 KG.graph=graph;KG.byKey=new Map(graph.nodes.map(n=>[n.key,n]));
 KG.problems=graph.nodes.filter(n=>n.type==='problem').sort((a,b)=>(a.domain||'影音與內容').localeCompare(b.domain||'影音與內容','zh-Hant')||a.title.localeCompare(b.title,'zh-Hant'));
 KG.incoming=new Map();KG.outgoing=new Map();
 for(const edge of graph.edges){
  if(!KG.byKey.has(edge.from)||!KG.byKey.has(edge.to))throw Error('Invalid graph edge: '+edge.from+' → '+edge.to);
  if(!KG.outgoing.has(edge.from))KG.outgoing.set(edge.from,[]);
  if(!KG.incoming.has(edge.to))KG.incoming.set(edge.to,[]);
  KG.outgoing.get(edge.from).push(edge);KG.incoming.get(edge.to).push(edge);
 }
}
function routeKey(){
 const m=location.hash.match(/^#\/(problem|node)\/(.+)$/);
 if(!m)return null;
 try{
  const parts=m[2].split('/').map(decodeURIComponent);
  const key=m[1]==='problem'?'problem:'+parts[0]:(parts.length===2?nodeKey(parts[0],parts[1]):'');
  return KG.byKey.has(key)?key:null;
 }catch{return null}
}
const stop=new Set(['我','想','要','想要','我想','我想要','請問','如何','怎麼','怎樣','什麼','哪些','有沒有','是否','可以','學習','學','想學','找到','想找','幫我','推薦','相關','工具','有什麼','請','了解','知道','的']);
function tokens(query){
 const q=String(query||'').toLowerCase().trim().replace(/[？?！!，,。、：:；;（）()]/g,' ');
 const chunks=q.split(/\s+/).filter(Boolean);
 const result=[];
 for(const chunk of chunks){
  if(/[\u3400-\u9fff]/.test(chunk)&&typeof Intl.Segmenter==='function'){
   const parts=[...new Intl.Segmenter('zh-Hant',{granularity:'word'}).segment(chunk)]
    .filter(s=>s.isWordLike).map(s=>s.segment).filter(Boolean);
   result.push(...parts.filter(s=>s.length>=2&&!stop.has(s)));
  }else if(chunk.length>=2&&!stop.has(chunk))result.push(chunk);
 }
 return [...new Set(result.length?result:chunks.filter(s=>s.length>=2&&!stop.has(s)))];
}
function score(node,terms,full){
 const title=(node.title||'').toLowerCase(),tags=(node.tags||[]).join(' ').toLowerCase();
 const desc=(node.summary||'').toLowerCase(),hay=(node.searchText||[node.title,node.summary].join(' ')).toLowerCase();
 let s=full&&title.includes(full)?55:0;
 for(const term of terms){
  if(title.includes(term))s+=28;
  if(tags.includes(term))s+=14;
  if(desc.includes(term))s+=8;
  if(hay.includes(term))s+=3;
 }
 if(terms.length&&terms.every(t=>hay.includes(t)))s+=16;
 if(node.type==='problem'&&s>0)s+=5; // prioritize reviewed examples only when the query fits
 return s;
}
function found(){
 const all=KG.graph.nodes.filter(n=>KG.type==='all'||n.type===KG.type);
 const query=KG.query.trim().toLowerCase(),terms=tokens(query);
 if(query&&terms.length){
  return all.map(node=>({node,rank:score(node,terms,query)})).filter(x=>x.rank>0)
   .sort((a,b)=>b.rank-a.rank||a.node.title.localeCompare(b.node.title,'zh-Hant')).map(x=>x.node);
 }
 if(KG.type!=='all')return all.sort((a,b)=>String(b.updatedAt||'').localeCompare(String(a.updatedAt||''))||a.title.localeCompare(b.title,'zh-Hant'));
 const groups=['concept','resource','skill','workflow','prompt','combination','problem'];
 return groups.flatMap(type=>all.filter(n=>n.type===type)
    .sort((a,b)=>String(b.updatedAt||'').localeCompare(String(a.updatedAt||''))||a.title.localeCompare(b.title,'zh-Hant')).slice(0,3));
}
function renderFilters(){
 const totals=new Map();
 for(const node of KG.graph.nodes)totals.set(node.type,(totals.get(node.type)||0)+1);
 const arr=[['all','全部',KG.graph.nodes.length],...Object.entries(LABEL).map(([type,name])=>[type,name,totals.get(type)||0])];
 $('#kg-type-filters').innerHTML=arr.map(([type,name,count])=>
  '<button type="button" data-filter-type="'+esc(type)+'" aria-pressed="'+(KG.type===type)+'">'+esc(name)+' <small>'+count+'</small></button>').join('');
}
function renderExamples(){
 let previous='';
 $('#kg-problems').innerHTML=KG.problems.map((p,i)=>{
  const domain=p.domain||'影音與內容',heading=domain===previous?'':'<h3 class="kg-problem-domain">'+esc(domain)+'</h3>';
  previous=domain;
  return heading+'<button type="button" class="kg-problem-option" data-problem="'+esc(p.id)+'"><span>'+String(i+1).padStart(2,'0')+'</span><span>'+esc(p.title)+'</span></button>';
 }).join('')||'<p class="kg-empty">尚未建立經審查的問題範例。</p>';
}
function resultCard(node){
 const around=(KG.incoming.get(node.key)?.length||0)+(KG.outgoing.get(node.key)?.length||0);
 return '<button type="button" class="kg-result-card" data-open-node="'+esc(node.key)+'"><span class="kg-result-type">'+esc(typeName(node))+' · '+around+' 條資料引用</span><strong>'+esc(node.title)+'</strong><span class="kg-result-description">'+esc(shorten(node.summary||'尚未補充摘要',155))+'</span><span class="kg-result-explore">閱讀完整內容 →</span></button>';
}
function renderExplore(){
 renderFilters();
 const rows=found(),display=rows.slice(0,KG.limit),query=KG.query.trim(),all=!query&&KG.type==='all';
 const starter=$('#kg-learning-start');
 if(starter)starter.hidden=!all;
 if(starter&&all)starter.innerHTML=KnowledgeLearning.featuredMarkup(KG.byKey);
 $('#kg-results-title').textContent=query?'搜尋結果':all?'跨領域知識預覽':LABEL[KG.type]||'探索知識';
 $('#kg-result-count').textContent=query?'找到 '+rows.length+' 筆文字相符的資料':all?'各資料類型的近期收藏，輸入需求可搜尋全部 '+KG.graph.nodes.length+' 筆':'共 '+rows.length+' 筆資料';
 $('#kg-results').innerHTML=display.length?display.map(resultCard).join(''):'<p class="kg-empty kg-no-results">目前沒有符合的內容。可改用其他關鍵字或切換資料類型；這不代表相關工具不存在。</p>';
 $('#kg-loadmore').hidden=display.length>=rows.length;
 $('#kg-loadmore').textContent='顯示更多（剩餘 '+Math.max(0,rows.length-display.length)+' 筆）';
}
function neighborButton(edge,dir){
 const key=dir==='in'?edge.from:edge.to,n=KG.byKey.get(key);
 return '<button type="button" class="kg-graph-node" data-node-key="'+esc(key)+'" aria-pressed="'+(KG.selectedNode===key)+'"><small>'+esc(typeName(n))+' · '+esc(edge.kind==='curated'?(REL[edge.relation]||edge.relation):'原始引用')+'</small><strong>'+esc(shorten(n.title,75))+'</strong></button>';
}
function graphColumn(edges,dir,title){
 const show=edges.slice(0,9);
 return '<div class="kg-graph-group"><h3 class="kg-graph-group-title">'+esc(title)+' · '+edges.length+'</h3>'+
 (show.length?show.map(e=>neighborButton(e,dir)).join(''):'<p class="kg-empty-group">尚未建立直接關聯</p>')+
 (edges.length>show.length?'<p class="kg-more-count">其餘 '+(edges.length-show.length)+' 條引用可在下方詳情查看</p>':'')+'</div>';
}
function graphView(){
 const center=KG.byKey.get(KG.focusKey);if(!center)return;
 const incoming=(KG.incoming.get(center.key)||[]).slice(),outgoing=(KG.outgoing.get(center.key)||[]).slice();
 const isProblem=center.type==='problem';
 const left=isProblem?outgoing.filter(e=>KG.byKey.get(e.to)?.type==='concept'):incoming;
 const right=isProblem?outgoing.filter(e=>!['concept','problem'].includes(KG.byKey.get(e.to)?.type)):outgoing;
 $('#kg-focus').innerHTML='<span class="kg-kicker">'+esc(typeName(center))+' / '+esc(center.id)+'</span><h2>'+esc(center.title)+'</h2><p>'+
 esc(isProblem?(center.question||center.summary):(center.summary||'尚未補充這個項目的摘要。'))+'</p>'+
 (isProblem?'<p class="kg-outcome"><strong>探索目標：</strong>'+esc(center.outcome||'')+'</p>':'');
 $('#kg-network').innerHTML='<svg class="kg-lines" id="kg-lines" aria-hidden="true"></svg>'+
 graphColumn(left,isProblem?'out':'in',isProblem?'相關概念':'有哪些項目引用它')+
 '<div class="kg-graph-root"><div class="kg-root-node"><small>'+esc(typeName(center))+'</small><h3>'+esc(center.title)+'</h3><p>'+esc(shorten(center.summary,125))+'</p></div></div>'+
 graphColumn(right,'out',isProblem?'工具、技能與方法':'它引用哪些項目');
 const subs=isProblem?outgoing.filter(e=>e.relation==='has_subproblem'):[];
 $('#kg-subproblems').innerHTML=subs.length?'<h3>相關問題</h3><div class="kg-subproblem-row">'+subs.map(e=>'<button class="kg-subproblem" type="button" data-problem="'+esc(KG.byKey.get(e.to).id)+'">'+esc(KG.byKey.get(e.to).title)+' ↗</button>').join('')+'</div>':'';
 requestAnimationFrame(drawConnections);
}
function drawConnections(){
 const box=$('#kg-network'),svg=$('#kg-lines'),root=box?.querySelector('.kg-root-node');if(!box||!svg||!root||box.closest('[hidden]'))return;
 const stage=box.getBoundingClientRect(),source=root.getBoundingClientRect();if(!stage.width||!stage.height)return;
 svg.replaceChildren();svg.setAttribute('viewBox','0 0 '+stage.width+' '+stage.height);
 for(const el of box.querySelectorAll('[data-node-key]')){
  const rect=el.getBoundingClientRect(),left=rect.left<source.left;
  const x1=(left?source.left:source.right)-stage.left,y1=source.top+source.height/2-stage.top;
  const x2=(left?rect.right:rect.left)-stage.left,y2=rect.top+rect.height/2-stage.top;
  const bend=(x1+x2)/2;
  const path=document.createElementNS('http://www.w3.org/2000/svg','path');
  path.setAttribute('d','M '+x1+' '+y1+' C '+bend+' '+y1+', '+bend+' '+y2+', '+x2+' '+y2);
  path.setAttribute('stroke',left?'#53758a':'#667c47');path.setAttribute('stroke-width','1.5');path.setAttribute('stroke-opacity','.75');path.setAttribute('fill','none');svg.appendChild(path);
 }
}
function neighborList(key,dir,title){
 const all=dir==='in'?(KG.incoming.get(key)||[]):(KG.outgoing.get(key)||[]);
 const view=all.slice(0,12);
 return '<div><h3>'+esc(title)+' · '+all.length+'</h3><div class="kg-neighbor-list">'+
 (view.length?view.map(e=>{
  const other=KG.byKey.get(dir==='in'?e.from:e.to);
  return '<button type="button" data-inspect-key="'+esc(other.key)+'" class="kg-neighbor">'+esc(shorten(other.title,92))+'<small>'+esc(typeName(other))+' · '+esc(e.kind==='curated'?(REL[e.relation]||e.relation):'原始資料引用')+'</small></button>';
 }).join(''):'<p class="kg-empty">尚未建立直接關聯</p>')+
 (all.length>view.length?'<span class="kg-more-count">其餘 '+(all.length-view.length)+' 條引用尚未展開</span>':'')+'</div></div>';
}
function inspect(){
 const section=$('#kg-inspector'),node=KG.byKey.get(KG.selectedNode||KG.focusKey);
 if(!node){section.innerHTML='';return;}
 const parentEdges=(KG.outgoing.get(KG.focusKey)||[]).concat(KG.incoming.get(KG.focusKey)||[]);
 const edge=parentEdges.find(e=>(e.to===node.key||e.from===node.key)&&e.kind==='curated');
 const official=safeUrl(node.url);
 const actions=node.type==='problem'?'':('<a class="kg-link" href="'+esc(detailUrl(node))+'">查看完整收藏詳情</a>');
 section.innerHTML='<span class="kg-kicker">'+esc(typeName(node))+' / NODE DETAIL</span><h2>'+esc(node.title)+'</h2><p>'+esc(node.summary||'目前尚未補充詳細內容。')+'</p>'+
 (edge?.why?'<p class="kg-reason"><strong>關聯依據：</strong>'+esc(edge.why)+'</p>':'')+
 '<div class="kg-node-actions">'+actions+(official?'<a class="kg-link" href="'+esc(official)+'" target="_blank" rel="noopener noreferrer">官方／原始來源</a>':'')+
 (node.key!==KG.focusKey?'<button type="button" class="kg-link kg-focus-action" data-center-key="'+esc(node.key)+'">以此節點繼續探索</button>':'')+'</div>'+
 '<div class="kg-related">'+neighborList(node.key,'in','哪些節點連到這裡')+neighborList(node.key,'out','此節點連到哪裡')+'</div>'+
 '<p class="kg-disclaimer-bottom">「原始資料引用」僅代表已建立資料關聯，不保證工具功能、最新狀態或相互替代性。</p>';
}

/* Knowledge-first reading experience; never replace original source material with a graph summary. */
function recordFor(node){return node?KG.recordIndex.get(node.key):null}
function renderList(values,limit=30){
 if(!values||!Array.isArray(values)||!values.length)return '';
 const rows=values.slice(0,limit).map(v=>{
  if(typeof v==='string')return '<li>'+esc(v)+'</li>';
  if(v&&typeof v==='object'){
   if(v.type&&v.id&&KG.byKey.has(nodeKey(v.type,v.id))){
    const n=KG.byKey.get(nodeKey(v.type,v.id));
    return '<li><button class="kg-inline-ref" data-read-node="'+esc(n.key)+'">'+esc(n.title)+'</button></li>';
   }
   const summary=v.title||v.name||v.description||v.summary||v.details||v.id;
   return '<li>'+esc(summary||JSON.stringify(v))+'</li>';
  }
  return '<li>'+esc(String(v))+'</li>';
 }).join('');
 return '<ul class="kg-reading-list">'+rows+'</ul>';
}
function readableText(value){
 if(typeof value==='string')return value.trim();
 if(value&&typeof value==='object'&&!Array.isArray(value))return value.summary||value.description||value.details||'';
 return '';
}
function knowledgeSection(title,value){
 if(value===undefined||value===null||value===''||Array.isArray(value)&&!value.length)return '';
 const inner=Array.isArray(value)?renderList(value):'<p>'+esc(readableText(value))+'</p>';
 if(!inner||inner==='<p></p>')return '';
 return '<section class="kg-reading-section"><h3>'+esc(title)+'</h3>'+inner+'</section>';
}
function renderWorkflowStages(record){
 if(!Array.isArray(record.stages)||!record.stages.length)return '';
 return '<section class="kg-reading-section"><h3>Workflow 階段與交付條件</h3><div class="kg-reading-steps">'+record.stages.map((stage,i)=>{
  const uses=renderList(stage.uses||[],8);
  return '<article class="kg-reading-step"><span class="kg-step-number">'+(i+1)+'</span><div><h4>'+esc(stage.title||stage.id)+'</h4>'+
  '<p>'+esc(stage.purpose||'尚未整理這一步的說明')+'</p>'+
  (uses?'<div class="kg-step-uses"><strong>使用的工具／Skill</strong>'+uses+'</div>':'')+
  (stage.outputs?.length?'<div class="kg-step-uses"><strong>預期產物</strong>'+renderList(stage.outputs)+'</div>':'')+
  (stage.gate?'<p class="kg-step-gate"><strong>驗收：</strong>'+esc(stage.gate)+'</p>':'')+'</div></article>';
 }).join('')+'</div></section>';
}
function loadProblemDoc(id){
 if(KG.problemDocs.has(id)||KG.problemLoading.has(id))return;
 KG.problemLoading.add(id);
 fetch('data/problems/'+encodeURIComponent(id)+'.json',{cache:'no-store'})
  .then(response=>{if(!response.ok)throw Error('Problem source unavailable: '+id);return response.json()})
  .then(doc=>{
   if(doc?.schemaVersion!==1||doc?.id!==id)throw Error('Mismatched Problem source '+id);
   KG.problemDocs.set(id,doc);
   if(KG.focusKey==='problem:'+id&&(KG.selectedNode===null||KG.selectedNode==='problem:'+id))renderKnowledge();
  })
  .catch(error=>console.warn('Problem guide was not loaded; retaining canonical source-based overview',error))
  .finally(()=>KG.problemLoading.delete(id));
}
function renderKnowledge(){
 const section=$('#kg-knowledge');if(!section)return;
 const node=KG.byKey.get(KG.selectedNode||KG.focusKey),rec=recordFor(node);
 if(!node)return;
 if(node.type==='problem'){
  loadProblemDoc(node.id);
  section.innerHTML=KnowledgeLearning.renderProblem(node,KG.problemDocs.get(node.id),{
   edges:KG.graph.edges,recordIndex:KG.recordIndex,nodeIndex:KG.byKey
  });
  return;
 }
 if(!rec){
  section.innerHTML='<h2 id="kg-knowledge-heading">知識與實作筆記</h2><p>正式原始資料讀取中；圖譜摘要不是完整知識內容。</p>';
  return;
 }
 let block='<div class="kg-panel-heading"><span class="kg-kicker">'+esc(typeName(node))+' / SOURCE KNOWLEDGE</span>'+
 '<h2 id="kg-knowledge-heading">知識與實作筆記</h2></div>';
 const byType={
  resource:[['主要用途',rec.purpose],['適合什麼情境',rec.recommendation],['核心能力',rec.features],['使用條件',rec.requirements],['使用限制',rec.limitations],['重要備註',rec.notes]],
  skill:[['它解決的問題',rec.problem],['用途',rec.purpose],['輸入／前置條件',rec.inputs],['預期輸出',rec.outputs],['操作方式',rec.execution]],
  concept:[['核心問題',rec.coreProblem],['概念定義',rec.definition],['解決方法',rec.solutionMethods],['取捨與限制',rec.tradeoffs],['適用訊號',rec.signals],['常見反模式',rec.antiPatterns],['候選跨領域應用（非實測）',rec.applicationScenarios],['驗證時該問',rec.validationQuestions],['已記錄的案例',rec.examples]],
  prompt:[['它解決的問題',rec.problem],['使用目標',rec.goal],['適用情境',rec.whenToUse],['需要提供什麼',rec.inputs],['預期輸出',rec.expectedOutput],['限制',rec.constraints]],
  workflow:[['目標',rec.goal],['主要問題',rec.problem],['流程策略',rec.solutionStrategy],['適用情境',rec.useCases],['備註',rec.notes]],
  combination:[['組合目標',rec.goal],['要解決的問題',rec.problem],['為什麼一起使用',rec.rationale],['適用情境',rec.useCases],['已記錄的替代方式',rec.alternatives]]
 };
 const diagramView=node.type==='concept'?(globalThis.KnowledgeDiagrams?.renderConcept?.(rec)||{html:globalThis.KnowledgeDiagrams?.render?.(rec.id)||'',methods:rec.solutionMethods}):null;
 for(const [heading,value] of byType[node.type]||[]){
  block+=knowledgeSection(heading,diagramView&&heading==='解決方法'?diagramView.methods:value);
  if(diagramView&&heading==='概念定義')block+=diagramView.html;
 }
 if(node.type==='workflow'){block+=renderWorkflowStages(rec);block+=globalThis.WorkflowReading?.render(rec,KG.catalog,KG.workflowReview,globalThis.WorkflowReview,'knowledge')||'';}
 if(node.type==='combination')block+=knowledgeSection('組合成員（無固定順序）',rec.members);
 if(node.type==='prompt'&&typeof rec.prompt==='string'&&rec.prompt.trim())
  block+='<section class="kg-reading-section"><div class="kg-copy-head"><h3>完整 Prompt（保留收藏原文）</h3><button type="button" class="kg-copy" data-copy-prompt>複製 Prompt</button></div><pre class="kg-prompt-source">'+esc(rec.prompt)+'</pre></section>';
 if(rec.security?.risks?.length)block+=knowledgeSection('安全與資料注意事項',rec.security.risks);
 if(rec.source){
  const original=safeUrl(rec.source.url),link=original?'<a class="kg-inline-source" href="'+esc(original)+'" target="_blank" rel="noopener noreferrer">開啟原始來源</a>':'';
  block+='<section class="kg-reading-section"><h3>來源與可信程度</h3><p>'+esc(rec.source.summary||rec.source.type||'已記錄來源，但未補充摘要')+'</p>'+link+'</section>';
 }
 block+='<p class="kg-source-note">收藏狀態：'+esc(rec.status||'未記錄')+' · 資料更新：'+esc(rec.updatedAt||'未記錄')+'。引用與原始資料不等於工具已安裝或驗證可用。</p>';
 section.innerHTML=block;
}

async function copyToClipboard(text,button){
 try{await navigator.clipboard.writeText(text);if(button)button.textContent='已複製';}
 catch(error){console.warn('Clipboard permission unavailable',error);if(button)button.textContent='瀏覽器未授權複製';}
}

function render(){
 if(!KG.graph)return;
 KG.focusKey=routeKey();
 const open=Boolean(KG.focusKey);
 $('#kg-explore').hidden=open;$('#kg-node-view').hidden=!open;
 if(open){
  KG.selectedNode=KG.selectedNode&&KG.byKey.has(KG.selectedNode)?KG.selectedNode:KG.focusKey;
  graphView();inspect();renderKnowledge();
  const center=KG.byKey.get(KG.focusKey);
  const target=center.type==='problem'?'playground.html?problem='+encodeURIComponent(center.id):
   center.type==='workflow'?'playground.html?workflow='+encodeURIComponent(center.id):
   ['resource','skill'].includes(center.type)?'playground.html?seed='+encodeURIComponent(center.key):'playground.html';
  $('#kg-playground-link').href=target;
 }else{
  KG.selectedNode=null;renderExplore();
 }
}
function navigateNode(key){
 if(!KG.byKey.has(key))return;
 KG.selectedNode=null;KG.scrollOnChange=true;
 const node=KG.byKey.get(key),hash=node.type==='problem'?'#/problem/'+encodeURIComponent(node.id):'#/node/'+encodeURIComponent(node.type)+'/'+encodeURIComponent(node.id);
 if(location.hash===hash){render();KG.scrollOnChange=false;requestAnimationFrame(bringFocusIntoView)}
 else location.hash=hash;
}
function bringFocusIntoView(){
 const el=$('#kg-focus');if(!el||el.closest('[hidden]'))return;
 el.focus({preventScroll:true});el.scrollIntoView({block:'start',behavior:'auto'});
}
function updateSearch(value){
 KG.query=value;KG.limit=24;$('#kg-search').value=value;
 const ask=$('#kg-ask-link');if(ask){const q=value.trim().slice(0,350);ask.href='ask.html'+(q?'?q='+encodeURIComponent(q):'');}
 if(KG.focusKey){location.hash='#/explore'}else renderExplore();
}
function bind(){
 $('#kg-knowledge').addEventListener('click',event=>{
  const ref=event.target.closest('[data-read-node]');
  if(ref){navigateNode(ref.dataset.readNode);return;}
  if(event.target.closest('[data-copy-prompt]')){
   const current=recordFor(KG.byKey.get(KG.selectedNode||KG.focusKey));
   if(current?.prompt)copyToClipboard(current.prompt,event.target.closest('button'));
  }
 });
 $('#kg-search').addEventListener('input',e=>updateSearch(e.target.value));
 $('#kg-type-filters').addEventListener('click',e=>{const x=e.target.closest('[data-filter-type]');if(!x)return;KG.type=x.dataset.filterType;KG.limit=24;if(KG.focusKey)location.hash='#/explore';else renderExplore()});
 $('#kg-suggestions').addEventListener('click',e=>{const x=e.target.closest('[data-suggest]');if(x)updateSearch(x.dataset.suggest)});
 $('#kg-problems').addEventListener('click',e=>{const x=e.target.closest('[data-problem]');if(x)navigateNode('problem:'+x.dataset.problem)});
 $('#kg-subproblems').addEventListener('click',e=>{const x=e.target.closest('[data-problem]');if(x)navigateNode('problem:'+x.dataset.problem)});
 $('#kg-learning-start').addEventListener('click',e=>{const x=e.target.closest('[data-open-node]');if(x)navigateNode(x.dataset.openNode)});
 $('#kg-results').addEventListener('click',e=>{const x=e.target.closest('[data-open-node]');if(x)navigateNode(x.dataset.openNode)});
 $('#kg-network').addEventListener('click',e=>{const x=e.target.closest('[data-node-key]');if(x)navigateNode(x.dataset.nodeKey)});
 $('#kg-inspector').addEventListener('click',e=>{
  const center=e.target.closest('[data-center-key]');if(center){navigateNode(center.dataset.centerKey);return;}
  const inspectKey=e.target.closest('[data-inspect-key]');if(!inspectKey)return;
  navigateNode(inspectKey.dataset.inspectKey);
 });
 $('#kg-loadmore').addEventListener('click',()=>{KG.limit+=24;renderExplore()});
 $('#kg-back').addEventListener('click',()=>{KG.scrollOnChange=false;location.hash='#/explore'});
 window.addEventListener('hashchange',()=>{KG.selectedNode=null;render();if(KG.scrollOnChange){KG.scrollOnChange=false;requestAnimationFrame(bringFocusIntoView)}});
 window.addEventListener('resize',()=>requestAnimationFrame(drawConnections));
}
const DATA_RETRY_COUNT=3;
async function fetchKnowledgeJson(filename){
 let lastError;
 for(let attempt=1;attempt<=DATA_RETRY_COUNT;attempt++){
  try{
   const response=await fetch('data/'+filename,{cache:'no-store'});
   if(!response.ok)throw Error(filename+'：HTTP '+response.status);
   const result=await response.json();
   if(!result||typeof result!=='object')throw Error(filename+'：資料格式不正確');
   return result;
  }catch(error){
   lastError=error;
   console.warn('Knowledge data request failed ('+attempt+'/'+DATA_RETRY_COUNT+')',filename,error);
   if(attempt<DATA_RETRY_COUNT)await new Promise(resolve=>setTimeout(resolve,200*attempt));
  }
 }
 throw lastError||Error(filename+'：資料讀取失敗');
}
function reportKnowledgeFailure(error){
 console.error('Knowledge Graph failed to load',error);
 const message=error instanceof Error?error.message:String(error);
 $('#kg-count').textContent='知識資料載入失敗';
 $('#kg-results').innerHTML='<div class="kg-error" role="alert"><strong>知識資料暫時無法載入</strong>'+
  '<p>可能是網路連線或網站部署更新造成的暫時性問題。你可以直接重試，不需要重新輸入搜尋內容。</p>'+
  '<button type="button" id="kg-retry-load">重新載入知識資料</button>'+
  '<details><summary>查看錯誤原因</summary><code>'+esc(message)+'</code></details></div>';
 $('#kg-retry-load').addEventListener('click',()=>init());
}
async function init(){
 const oldRetry=$('#kg-retry-load');
 if(oldRetry)oldRetry.disabled=true;
 $('#kg-count').textContent='讀取知識資料中…';
 try{
  const [data,catalog,,workflowReview]=await Promise.all([
   fetchKnowledgeJson('knowledge-graph-v1.json'),
   fetchKnowledgeJson('catalog-index-v1.json'),
   globalThis.KnowledgeDiagrams?.load(),globalThis.WorkflowReading?.load()
  ]);
  setData(data);KG.catalog=catalog;KG.workflowReview=workflowReview;
  KG.recordIndex=WorkflowEngine.indexCatalog(catalog);
  if(!KG.didBind){bind();KG.didBind=true}
  renderFilters();renderExamples();render();
  $('#kg-count').textContent=(data.counts.nodes-data.counts.problems)+' 筆正式知識 · '+data.counts.problems+' 個已整理 Problem · '+(data.counts.canonicalEdges+data.counts.curatedEdges)+' 條既有關聯';
 }catch(error){reportKnowledgeFailure(error)}
}
init();
