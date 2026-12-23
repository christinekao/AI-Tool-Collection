/* 搜尋比對（D-023）：只比對索引那筆（無導讀與審核紀錄內文）；detailFields 是版面旗標，不算內容。 */
(function(factory){
 const api=factory();
 if(typeof module!=='undefined'&&module.exports)module.exports=api;
 if(typeof window!=='undefined')window.CatalogSearch=api;
})(function(){
 const haystack=item=>JSON.stringify(item,(k,v)=>k==='detailFields'?undefined:v).toLowerCase();
 const matches=(item,terms)=>{const h=haystack(item);return terms.every(t=>h.includes(t))};
 return {matches};
});
