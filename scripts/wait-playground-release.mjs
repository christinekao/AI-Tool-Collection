#!/usr/bin/env node
/**
 * Wait for the deployed Pages catalog to match this checkout's canonical data.
 * The historical Playground asset check alone cannot prove a new data release.
 * This is HTTP publication evidence; deployed Chromium follows independently.
 */
import fs from 'node:fs';
import path from 'node:path';
import {isDeepStrictEqual} from 'node:util';

const base=(process.env.LIVE_SITE_BASE||'https://christinekao.github.io/AI-Tool-Collection').replace(/\/$/,'');
const signature='playground-app.js?v=20261124-audit08';
const types=['resources','skills','concepts','prompts','combinations','workflows'];
const expected={schemaVersion:2};
for(const type of types){
 const dir=path.join('data',type);
 expected[type]=fs.readdirSync(dir).filter(f=>f.endsWith('.json')).sort().map(f=>JSON.parse(fs.readFileSync(path.join(dir,f),'utf8')));
}
// Catalog equality alone cannot identify a UI-only Pages release.
const visualFiles=['index.html','v2.html','knowledge.html','catalog-app.js','knowledge-app.js','knowledge-diagrams.js','knowledge-diagrams.css','workflow-reading.js','workflow-reading.css','workflow-review.js','catalog-style.css','ask.html','knowledge-answer-app.mjs','knowledge-answer-core.mjs','knowledge-answer.css','playground.html','playground-app.js','playground-style.css'];
const visualExpected=Object.fromEntries(visualFiles.map(file=>[file,fs.readFileSync(path.join('src',file),'utf8')]));
// catalog-index-v1.json（D-023）只在這個 checkout 會產生它時才比對：PR 的腳本也會對 main 的 checkout 跑。
const jsonFiles=['data/knowledge-diagrams.json','data/relationship-audit/RELATIONSHIP_AUDIT06_OPTIONS_REVIEW_20261124.json',...(fs.existsSync('data/catalog-index-v1.json')?['data/catalog-index-v1.json']:[])];
const jsonExpected=Object.fromEntries(jsonFiles.map(file=>[file,JSON.parse(fs.readFileSync(file,'utf8'))]));
const attempts=45,delayMs=3000;
let status='not-requested';
for(let i=0;i<attempts;i++){
 try{
  const suffix='?release-gate='+Date.now()+'-'+i;
  const opts={headers:{'Cache-Control':'no-cache'},signal:AbortSignal.timeout(20_000)};
  const page=await fetch(base+'/playground.html'+suffix,opts);
  const html=await page.text();
  if(page.ok&&html.includes(signature)){
   const response=await fetch(base+'/data/catalog-v2.json'+suffix,{headers:{'Cache-Control':'no-cache'},signal:AbortSignal.timeout(20_000)});
   if(response.ok){
    const actual=await response.json();
    const match=isDeepStrictEqual(actual,expected);
    status='HTTP '+response.status+'; exact canonical catalog='+match;
    if(match){
     console.log('PASS: deployed catalog matches all six canonical collections '+JSON.stringify(Object.fromEntries(types.map(t=>[t,expected[t].length])))+' (attempt '+(i+1)+')');
     const checks=await Promise.all([...visualFiles,...jsonFiles].map(async file=>{
      const asset=await fetch(base+'/'+file+suffix,opts);
      if(!asset.ok)return file+' HTTP '+asset.status;
      const raw=await asset.text();
      const same=jsonFiles.includes(file)?isDeepStrictEqual(JSON.parse(raw),jsonExpected[file]):raw===visualExpected[file];
      return same?null:file+' differs from checkout';
     }));
     const missing=checks.filter(Boolean);
     if(!missing.length){console.log('PASS: deployed diagrams, Audit06 and all visual assets match checkout');process.exit(0);}
     status='catalog matches; visual release pending: '+missing.join(', ');
    }
   }else status='catalog HTTP '+response.status;
  }else status='Playground HTTP '+page.status+'; historical asset='+html.includes(signature);
 }catch(error){status=String(error.message).slice(0,200);}
 if(i<attempts-1)await new Promise(resolve=>setTimeout(resolve,delayMs));
}
console.error('FAIL: deployed release did not match this checkout: '+status);
process.exit(1);
