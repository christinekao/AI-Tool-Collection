import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const payload=JSON.parse(fs.readFileSync('data/knowledge-diagrams.json','utf8'));
const ids=new Set(fs.readdirSync('data/concepts').filter(x=>x.endsWith('.json')).map(x=>x.slice(0,-5)));
const sandbox={};vm.createContext(sandbox);vm.runInContext(fs.readFileSync('knowledge-diagrams.js','utf8'),sandbox);
const api=sandbox.KnowledgeDiagrams;
const nonempty=v=>typeof v==='string'&&v.trim().length>0;
test('all previously illustrated principles/candidates are preserved, using real Concept IDs',()=>{
 assert.equal(payload.schemaVersion,1);
 const expected=['skill-contract','agent-core-responsibilities','reliable-historical-analysis','consistent-ai-video-production','heterogeneous-review','semantic-layer-query','enterprise-knowledge-system','cross-agent-project-continuity','file-first-source-of-truth','progressive-recall-depth','controlled-prompt-comparison','agentic-ci-boundaries','coding-stack-responsibilities','cognitive-transfer-evidence','generative-ui-trust-boundary','subagent-eval-comparison','job-source-identity-validation','system1-escalation-gate','desktop-ipc-trust-boundary'];
 assert.ok(expected.every(id=>payload.diagrams.some(d=>d.id===id)));
 const unique=new Set();
 for(const d of payload.diagrams){
  assert.match(d.id,/^[a-z0-9-]+$/);assert.ok(!unique.has(d.id));unique.add(d.id);
  assert.ok(ids.has(d.owner),d.id);
  assert.ok(['principle','candidate'].includes(d.kind));
  assert.ok(d.sourceConceptIds.includes(d.owner));assert.ok(d.sourceConceptIds.every(id=>ids.has(id)),d.id);
  assert.ok(nonempty(d.title)&&nonempty(d.takeaway)&&nonempty(d.boundary),d.id);
  if(d.kind==='candidate')assert.match(d.boundary,/候選.*(?:非正式|尚未)/);
  assert.ok(d.groups.length>0,d.id);
  for(const group of d.groups){
   assert.ok(nonempty(group.title)&&group.rows.length>0,d.id);
   for(const [i,row] of group.rows.entries()){
    assert.ok(row.nodes.length>=1&&row.nodes.length<=6,d.id);
    if(i<group.rows.length-1)assert.ok(nonempty(row.connection),d.id);else assert.ok(!row.connection,d.id);
    for(const n of row.nodes){
     assert.ok(nonempty(n.title)&&nonempty(n.detail),d.id);
     assert.ok(!n.role||['primary','gate'].includes(n.role),d.id);
    }
   }
  }
 }
});
test('shared renderer preserves all nodes, limits and source links; absent diagrams do not break details',()=>{
 for(const d of payload.diagrams){
  const html=api.render(d.owner,payload.diagrams);
  assert.ok(html.includes('data-diagram-id="'+d.id+'"'));
  assert.ok(html.includes(d.kind==='candidate'?'概念組合候選 · 未實測':'核心原理 · 示意'));
  assert.ok(html.includes(d.boundary.replaceAll('&','&amp;')));
  assert.equal((api.renderDiagram(d).match(/class="kd-node/g)||[]).length,d.groups.flatMap(g=>g.rows).reduce((n,r)=>n+r.nodes.length,0));
  for(const id of d.sourceConceptIds)assert.ok(html.includes('index.html#/concepts/'+id));
 }
 assert.equal(api.render('unknown',payload.diagrams),'');
 assert.equal(api.render('unknown',null),'');
});
test('diagram text is escaped and roles cannot inject arbitrary HTML',()=>{
 const d={...payload.diagrams[0],title:'<img src=x onerror=alert(1)>',groups:[{title:'<script>',rows:[{nodes:[{title:'<b>test</b>',detail:'"&',role:'" onclick="alert(1)'}]}]}]};
 const html=api.renderDiagram(d);
 assert.ok(!html.includes('<img')&&!html.includes('<script>')&&!html.includes('onclick='));
 assert.ok(html.includes('&lt;img')&&html.includes('&lt;b&gt;test&lt;/b&gt;'));
});
test('all detail entrypoints load the shared renderer before the main app',()=>{
 for(const [path,main] of [['index.html','catalog-app.js'],['v2.html','catalog-app.js'],['knowledge.html','knowledge-app.js']]){
  const html=fs.readFileSync(path,'utf8');assert.ok(html.includes('knowledge-diagrams.css'));
  assert.ok(html.indexOf('knowledge-diagrams.js')>=0&&html.indexOf('knowledge-diagrams.js')<html.indexOf(main),path);
 }
 for(const file of ['catalog-app.js','knowledge-app.js']){
  const code=fs.readFileSync(file,'utf8');assert.ok(code.includes('KnowledgeDiagrams?.load()')&&code.includes('KnowledgeDiagrams?.render('));
 }
});
