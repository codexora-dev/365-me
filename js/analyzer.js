export function analyze(answers,questions,types,messages){
 const scores=Object.fromEntries(types.map(t=>[t.id,0]));let first=null;
 for(const q of questions){const o=q.options?.find(o=>o.id===answers[q.id]);if(!o)continue;for(const [id,w] of Object.entries(o.weights)){scores[id]+=w;if(!first)first=id;}}
 const order=types.map(t=>t.id);const max=Math.max(...Object.values(scores));const tied=order.filter(id=>scores[id]===max);const type=types.find(t=>t.id===(tied.includes(first)?first:tied[0]));
 const option=id=>questions.find(q=>q.id===id)?.options?.find(o=>o.id===answers[id]);
 const text=id=>typeof answers[id]==='string'?answers[id].trim().slice(0,160):'';
 const keywords=[...new Set([option('word')?.keyword,option('value')?.label,option('proud')?.keyword,type.keyword,type.value,'나의 기록'].filter(Boolean))].slice(0,3);
 return {type,keywords,emotion:option('emotion')?.label||'여러 마음',month:Number(answers.month)||null,value:option('value')?.label||type.value,memory:text('memory'),message:text('message')||messages.fallback,letter:text('letter'),future:option('future')?.label||'아직 쓰지 않은 이야기',nextKeyword:option('future')?.keyword||'가능성',line:type.line,scores};
}
