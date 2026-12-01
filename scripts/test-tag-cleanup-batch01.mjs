import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {execFileSync} from 'node:child_process';
import {normalizeTags} from './tag-taxonomy-core.mjs';
const read=p=>JSON.parse(fs.readFileSync(p,'utf8'));
const fixture=read('scripts/fixtures/tag-cleanup-batch01-20261201.json');
const taxonomy=read('data/taxonomy-v1.json');
const canonical=['resources','skills','concepts','prompts','combinations','workflows'].map(x=>'data/'+x+'/');
const git=args=>execFileSync('git',args,{encoding:'utf8'}).trim();
const at=(ref,p)=>JSON.parse(git(['show',ref+':'+p]));
const ids=tags=>normalizeTags(tags,taxonomy).normalized.map(x=>x.id).sort();
const strip=x=>{const {tags,updatedAt,...other}=x;return other;};
const normal=s=>String(s).normalize('NFKC').toLowerCase().replace(/[-_\s]+/g,' ');
const match=(value,tag)=>new RegExp('(^|[^a-z0-9])'+normal(tag).replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'(?=$|[^a-z0-9])','i').test(normal(value));
test('exact migration removes only documented historical duplicates and preserves all 565 records',()=>{
 const rows=fixture.records;
 assert.equal(rows.length,12);
 assert.equal(rows.reduce((s,x)=>s+x.before.length,0),318);
 assert.equal(rows.reduce((s,x)=>s+x.after.length,0),205);
 assert.equal(rows.reduce((s,x)=>s+x.removed.length,0),113);
 const paths=rows.map(x=>'data/resources/'+x.id+'.json').sort();
 const changed=git(['diff','--name-only',fixture.base,'HEAD','--',...canonical]).split('\n').filter(Boolean).sort();
 assert.deepEqual(changed,paths);
 const files=ref=>git(['ls-tree','-r','--name-only',ref,'--',...canonical]).split('\n').filter(x=>x.endsWith('.json')).sort();
 const previous=files(fixture.base),current=files('HEAD');
 assert.equal(previous.length,565);
 assert.deepEqual(current,previous);
 const catalog=read('data/catalog-v2.json');
 const index=read('data/tag-index-v1.json');
 const graph=read('data/knowledge-graph-v1.json');
 assert.ok(!fs.existsSync('data/featured-tags-v1.json'));
 assert.equal(index.summary.records,565);
 for(const row of rows){
  const p='data/resources/'+row.id+'.json',before=at(fixture.base,p),after=read(p);
  assert.deepEqual(before.tags,row.before);
  assert.deepEqual(after.tags,row.after);
  assert.deepEqual(strip(after),strip(before));
  assert.deepEqual(ids(after.tags),ids(before.tags));
  assert.ok(row.originalTarget.every(t=>after.tags.includes(t)));
  assert.ok(after.tags.every(t=>before.tags.includes(t)));
  assert.deepEqual(before.tags.filter(t=>!after.tags.includes(t)),row.removed.map(x=>x.tag));
  for(const item of row.removed){
   assert.ok(!row.originalTarget.includes(item.tag));
   assert.ok(item.fields.length>0);
   assert.ok(item.fields.every(f=>f!=='tags'&&match(JSON.stringify(after[f]),item.tag)));
  }
  assert.ok(row.retained.every(x=>after.tags.includes(x.tag)));
  assert.deepEqual(catalog.resources.find(x=>x.id===row.id),after);
  assert.ok(after.url||after.repo);
  assert.deepEqual(graph.nodes.find(x=>x.key==='resource:'+row.id)?.tags,after.tags);
  const indexed=index.records['resource/'+row.id];
  assert.deepEqual(indexed.normalized,normalizeTags(after.tags,taxonomy).normalized);
  assert.deepEqual(indexed.unmapped,normalizeTags(after.tags,taxonomy).unmapped);
  assert.equal(indexed.normalized.flatMap(x=>x.sourceTags).length+indexed.unmapped.length,after.tags.length);
 }
});
