// 搜尋範圍（D-023 選項 A）：只比對索引欄位；導讀與審核紀錄內文搜不到。需要先跑 build-v2.mjs；由 scripts/check --full 執行。
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {createRequire} from 'node:module';

const {matches}=createRequire(import.meta.url)('../src/catalog-search-core.js');
const read=p=>JSON.parse(fs.readFileSync(p,'utf8'));
const ID='abi-screenshot-to-code';
const GUIDE_ONLY_TERM='stream_code'; // 只出現在這筆的 repoGuide／readerGuide 內文
const full=read('data/resources/'+ID+'.json');
const index=read('data/catalog-index-v1.json');
const rec=index.resources.find(r=>r.id===ID);
const terms=s=>s.toLowerCase().split(/\s+/).filter(Boolean);

test('前提：該詞在單筆導讀裡、不在索引任何一筆',()=>{
 assert.ok(JSON.stringify(full.repoGuide||{}).concat(JSON.stringify(full.readerGuide||{})).toLowerCase().includes(GUIDE_ONLY_TERM));
 assert.ok(!JSON.stringify(index).toLowerCase().includes(GUIDE_ONLY_TERM));
 assert.ok(rec.detailFields?.length);
});

test('標題、標籤、摘要搜得到',()=>{
 assert.ok(matches(rec,terms(rec.title)));
 assert.ok(matches(rec,terms(String(rec.tags[0].label||rec.tags[0].id||rec.tags[0]))));
 assert.ok(matches(rec,terms(rec.purpose.slice(0,6))));
});

test('只在導讀裡的字搜不到（索引筆；載入後的完整筆不會被拿來比對）',()=>{
 assert.equal(matches(rec,terms(GUIDE_ONLY_TERM)),false);
 assert.equal(index.resources.some(r=>matches(r,terms(GUIDE_ONLY_TERM))),false);
});

test('detailFields 是版面旗標，不算內容',()=>{
 assert.equal(matches(rec,terms('repoGuide')),false);
 assert.equal(matches({id:'x',title:'Alpha'},terms('alpha')),true);
});

test('多個詞需全部符合',()=>{
 assert.equal(matches(rec,terms(rec.title+' '+GUIDE_ONLY_TERM)),false);
});
