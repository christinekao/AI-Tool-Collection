#!/usr/bin/env node
/** Real GitHub Pages HTTP contract test; separate from local-source CI. */
const BASE='https://christinekao.github.io/AI-Tool-Collection/';
// Fixed final batch markers verify that the published data contains the reviewed content.
const finalResourceStarts={"zeabur-oss-ai-agent-installer-guide":"合成 Linux 伺服器清單","zed-industries-zed":"兩個獨立任務","zenbuapps":"虛構服務、網站內容","zhouxiaoka-autoclip":"自有已授權合成影音","zhulinsen-daily-stock-analysis":"合成行情 API 回應","zichuanlan-freebie-radar":"合成多語資訊標題"};
const targets=[
 ['catalog-style.css','css',text=>text.includes('.detail{width:100%;max-width:none;margin:28px 0 65px}')],
 ['learning-detail.css','css',text=>text.includes('.learn-decision-check')&&text.includes('.learn-decision-scroll')&&text.includes('.learn-module-inline')],
 ['catalog-app.js','javascript',text=>text.includes('function learningGuideHtml')&&text.includes('三個判斷原則')&&text.includes('learn-principle-check')&&!text.includes('<div class="learn-header">')],
 ['knowledge.html','text/html',text=>text.includes('knowledge-learning.js?v=20261118')&&/knowledge-app\.js\?v=[^"']+/.test(text)],
 ['ask.html','text/html',text=>/knowledge-answer-app\.mjs\?v=[^"']+/.test(text)&&text.includes('從收藏找答案')],
 ['knowledge-answer-app.mjs','javascript',text=>text.includes('createAnswer')&&text.includes('ask-form')],
 ['knowledge-answer-core.mjs','javascript',text=>text.includes('export function createAnswer')&&text.includes('searchKnowledge')],
 ['knowledge-answer.css','text/css',text=>text.includes('.ask-panel')&&text.includes('@media')],

 ['knowledge-app.js','javascript',text=>text.includes('kg-retry-load')&&text.includes('fetchKnowledgeJson')&&text.includes('DATA_RETRY_COUNT=3')],
 ['knowledge-learning.js','javascript',text=>text.includes('renderProblem')],
 ['workflow-engine.js','javascript',text=>text.includes('WorkflowEngine')],
 ['data/knowledge-graph-v1.json','json',text=>{const j=JSON.parse(text);return j.schemaVersion===1&&j.nodes?.length>=568&&j.edges?.length>=1813}],
 ['data/catalog-v2.json','json',text=>{const j=JSON.parse(text);return j.schemaVersion===2&&j.resources?.length>=286&&Object.entries(finalResourceStarts).every(([id,phrase])=>j.resources.some(r=>r.id===id&&r.readerGuide?.start?.[0]?.includes(phrase)))&&j.resources.some(x=>x.id==='aiposthub-awesome-opensource-ai-cheat-sheets-guide'&&x.learningGuide?.version===2&&x.learningGuide?.modules?.length===10&&x.learningGuide?.modules?.flatMap(m=>m.essentials||[]).length===30&&x.learningGuide?.modules?.find(m=>m.id==='system-design')?.decisionTable?.length===5&&x.learningGuide?.modules?.find(m=>m.id==='system-design')?.decisionChecks?.length===3&&x.learningGuide?.outcomes?.length===5)&&j.resources.some(x=>x.id==='tip31812-ai-usage-bar')}],
 ['data/problems/ai-coding-spec-delivery.json','json',text=>{const j=JSON.parse(text);return j.id==='ai-coding-spec-delivery'&&j.learning?.version===1}],
 ['data/resources/aiposthub-awesome-opensource-ai-cheat-sheets-guide.json','json',text=>{const j=JSON.parse(text);return j.url==='https://www.aiposthub.com/sraodev-awesome-opensource-ai-cheat-sheets-guide/'&&j.repo==='sraodev/awesome-opensource-ai-cheat-sheets'&&j.implementationKnowledge?.executionStatus==='NOT_EXECUTED'&&j.learningGuide?.version===2&&j.learningGuide?.modules?.length===10&&j.learningGuide?.modules?.flatMap(m=>m.essentials||[]).length===30&&j.learningGuide?.modules?.find(m=>m.id==='system-design')?.decisionTable?.length===5&&j.learningGuide?.modules?.find(m=>m.id==='system-design')?.decisionChecks?.length===3&&j.learningGuide?.outcomes?.length===5}],
 ['data/resources/tip31812-ai-usage-bar.json','json',text=>{const j=JSON.parse(text);return j.url==='https://github.com/tip31812/ai-usage-bar'&&j.implementationKnowledge?.executionStatus==='NOT_EXECUTED'&&j.source?.upstreamCommit?.length===40}],
 ['playground.html','text/html',text=>text.includes('playground-app.js')],
 ['playground-app.js','javascript',text=>text.includes('PG_RECIPES')],
 ['index.html','text/html',text=>text.includes('id="topics"')&&text.includes('#/browse/all')&&text.includes('ask.html')&&text.includes('catalog-style.css?v=')&&text.includes('learning-detail.css?v=')&&text.includes('catalog-app.js?v=')]
];
// The main-branch release wait verifies exact bytes. PRs still check the current live site,
 // which may legitimately be the preceding release.
if(process.env.REQUIRE_CURRENT_DIAGRAMS==='1'){
 targets.push(
  ['workflow-reading.js','javascript',text=>text.includes('WorkflowReading')&&text.includes('data-workflow-reading')&&text.includes('REVIEW ONLY')],
  ['workflow-reading.css','css',text=>text.includes('.wf-reading')&&text.includes('.wf-reading-stages')],
  ['workflow-review.js','javascript',text=>text.includes('WorkflowReview')&&text.includes('interoperabilityVerified')],
  ['data/relationship-audit/RELATIONSHIP_AUDIT06_OPTIONS_REVIEW_20261124.json','json',text=>{const j=JSON.parse(text);return j.authority==='review-only'&&j.migrationApproved===false&&j.graphPromotionApproved===false&&j.cases?.length===17}],
  ...['index.html','v2.html','knowledge.html'].map(page=>[page,'text/html',text=>['workflow-reading.js','workflow-reading.css','workflow-review.js'].every(asset=>text.includes(asset))]),
  ['knowledge-diagrams.js','javascript',text=>text.includes('KnowledgeDiagrams')&&text.includes('renderDiagram')],
  ['knowledge-diagrams.css','css',text=>text.includes('.kd-figure')&&text.includes('.kd-connector')],
  ['data/knowledge-diagrams.json','json',text=>{const d=JSON.parse(text);return d.schemaVersion===1&&d.diagrams?.some(x=>x.id==='skill-contract')}],
  ['index.html','text/html',text=>text.includes('knowledge-diagrams.js')&&text.includes('knowledge-diagrams.css')],
  ['knowledge.html','text/html',text=>text.includes('knowledge-diagrams.js')&&text.includes('knowledge-diagrams.css')],
  // 精簡索引（D-023）：六類都在、沒有詳情欄位、有導讀的筆有 detailFields
  ['data/catalog-index-v1.json','json',text=>{const j=JSON.parse(text),detail=['intakeReview','agentEvidence','repoGuide','readerGuide','skillGuide','promptGuide'];return j.schemaVersion===2&&j.resources?.length>=500&&['skills','concepts','prompts','combinations','workflows'].every(t=>j[t]?.length>0)&&Object.values(j).filter(Array.isArray).flat().every(r=>detail.every(k=>!(k in r)))&&j.prompts.every(r=>r.detailFields?.includes('promptGuide'))}]
 );
}
async function fetchWithTransientRetry(url){
 let lastError;
 for(let attempt=1;attempt<=4;attempt++){
  try{
   const response=await fetch(url,{signal:AbortSignal.timeout(12000),headers:{'Cache-Control':'no-cache'}});
   if(response.status!==429&&response.status<500)return {response,attempt};
   lastError=new Error('Transient HTTP '+response.status);
   if(attempt===4)return {response,attempt};
  }catch(error){
   lastError=error;
   if(attempt===4)throw error;
  }
  await new Promise(resolve=>setTimeout(resolve,attempt*450));
 }
 throw lastError||new Error('Network request did not complete');
}
let failed=0;
for(const [path,type,check] of targets){
 const url=BASE+path+'?live-check='+Date.now();
 try{
  const {response,attempt}=await fetchWithTransientRetry(url);
  const raw=await response.text();
  let valid=false,details='';
  if(response.ok){try{valid=Boolean(check(raw))}catch(err){details=String(err)}}
  if(!response.ok||!valid)failed++;
  console.log(JSON.stringify({path,status:response.status,attempt,bytes:raw.length,contentType:response.headers.get('content-type'),valid,details,sample:response.ok?'':raw.slice(0,140)}));
 }catch(err){failed++;console.log(JSON.stringify({path,error:String(err)}))}
}
if(failed){console.error('LIVE SITE FAIL: '+failed+' assets not available/invalid');process.exitCode=1}
else console.log('LIVE SITE PASS: all '+targets.length+' assets are accessible and valid');
