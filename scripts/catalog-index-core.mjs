// 網站用的精簡索引（D-023，設計：private-collection/docs/catalog-split-design.md）。
// 索引 = catalog 每筆去掉 DETAIL_ONLY 欄位，再加 detailFields：有內容的導讀欄位。
// 頁面要看導讀時，才去抓 data/<type>/<id>.json 單筆檔（與 catalog 那筆完全相同）。
export const DETAIL_ONLY=['intakeReview','agentEvidence','repoGuide','readerGuide','skillGuide','promptGuide'];
export const GUIDE_FIELDS=['repoGuide','readerGuide','skillGuide','promptGuide'];

const hasContent=v=>Array.isArray(v)?v.length>0:v&&typeof v==='object'?Object.keys(v).length>0:typeof v==='string'?v.trim()!=='':v!=null;

export function indexRecord(record){
 const out={};
 for(const [k,v] of Object.entries(record))if(!DETAIL_ONLY.includes(k))out[k]=v;
 const detailFields=GUIDE_FIELDS.filter(f=>hasContent(record[f]));
 if(detailFields.length)out.detailFields=detailFields;
 return out;
}

export function buildCatalogIndex(catalog){
 const index={};
 for(const [k,v] of Object.entries(catalog))index[k]=Array.isArray(v)?v.map(indexRecord):v;
 return index;
}
