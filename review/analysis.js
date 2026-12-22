function check(ok,message='Check the field names, types and values against the example.'){
 if(!ok)throw new Error(message)
}
const valid=(...values)=>values.every(v=>typeof v==='string'&&v.trim())
const num=Number.isFinite
const key=s=>s.trim().toLowerCase()
const pct=(a,b)=>b?(100*a/b).toFixed(1)+'%':'—'

function analyze(rows){
 check(Array.isArray(rows)&&rows.length>0&&rows.length<=500&&rows.every(r=>r&&typeof r==='object'&&!Array.isArray(r)),'Supply 1–500 JSON records.')
 const index=new Map()
for(const r of rows){
 check(valid(r.id,r.name,r.team)&&typeof r.manager==='string'&&!index.has(r.id.trim()),'Provide unique IDs, names, departments and a manager field.')
 index.set(r.id.trim(),r)
}
return rows.map(r=>{
 const seen=new Set([r.id.trim()]),chain=[]
 let id=r.manager.trim()
 while(id){
  check(!seen.has(id),'Circular reporting line at '+id)
  seen.add(id)
  const boss=index.get(id)
  check(boss,'Unknown manager '+id)
  chain.push(boss.name)
  id=boss.manager.trim()
 }
 return [r.id,r.name,r.team,chain.join(' → ')||'Root']
})
}
if(typeof module!=='undefined')module.exports=analyze
