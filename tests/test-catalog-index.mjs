// 精簡索引（D-023）與 catalog、manifest、單筆檔一致。需要先跑 build-v2.mjs；由 scripts/check --full 執行（CI 的 check）。
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {DETAIL_ONLY,GUIDE_FIELDS,indexRecord} from '../scripts/catalog-index-core.mjs';

const read=p=>JSON.parse(fs.readFileSync(p,'utf8'));
const types=['resources','skills','concepts','prompts','combinations','workflows'];
const catalog=read('data/catalog-v2.json'),index=read('data/catalog-index-v1.json'),manifest=read('data/manifest-v2.json');

test('索引的 id 與 manifest、單筆檔相同',()=>{
 for(const t of types){
  const ids=index[t].map(r=>r.id);
  assert.deepEqual(ids,manifest.entities[t],t);
  const files=fs.readdirSync(path.join('data',t)).filter(f=>f.endsWith('.json')).map(f=>f.slice(0,-5)).sort();
  assert.deepEqual([...ids].sort(),files,t);
 }
});

test('每筆 = catalog 那筆去掉詳情欄位，再加 detailFields',()=>{
 for(const t of types)catalog[t].forEach((full,i)=>{
  const r=index[t][i];
  const {detailFields,...rest}=r;
  const expected=Object.fromEntries(Object.entries(full).filter(([k])=>!DETAIL_ONLY.includes(k)));
  assert.deepEqual(rest,expected,t+'/'+full.id);
  for(const f of GUIDE_FIELDS)if(f in full)assert.equal(typeof full[f],'object',t+'/'+full.id+' '+f+' 應為物件');
  const withContent=GUIDE_FIELDS.filter(f=>full[f]&&Object.keys(full[f]).length);
  assert.deepEqual(detailFields||[],withContent,t+'/'+full.id);
 });
});

test('detailFields 只列有內容的導讀欄位',()=>{
 assert.deepEqual(indexRecord({id:'a',repoGuide:{features:[1]},readerGuide:{},skillGuide:[],intakeReview:{x:1}}),{id:'a',detailFields:['repoGuide']});
 assert.deepEqual(indexRecord({id:'b',title:'t'}),{id:'b',title:'t'});
});

test('索引比 catalog 小',()=>{
 assert.ok(fs.statSync('data/catalog-index-v1.json').size<fs.statSync('data/catalog-v2.json').size*0.5);
});
