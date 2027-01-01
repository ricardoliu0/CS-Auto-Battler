const assert=require('node:assert/strict')
assert.equal(Object.keys(DB19).length,32)
assert.equal(Object.values(DB19).filter(d=>d.source==='用户清单').length,16)
function run(seed,risk,ct,form='auto',on=true,live=true,style=1,mode='carry',round=null){
 global.cfg={risk18:{value:String(risk)},form16:{value:form},mode15:{value:mode}}
 const match=round===null?null:{round,guns:Array(10).fill('步枪')}
 const result=round98(seed,'auto',style,live,on,100,ct,115,seed===98509?'mixed':'rifle',0,match)
 assert.ok(result.result)
 const shots=[...new Set(result.frames.flatMap(f=>f.air))]
 const stock=new Set()
 for(const g of shots){
  const d=DB19[g.key],slot=g.owner+'/'+g.type
  assert.ok(d)
  assert.equal(d.team,g.owner<5?'T':'CT')
  assert.ok(!stock.has(slot),'Inventory used twice '+slot)
  stock.add(slot)
  assert.ok(g.at<g.start&&g.start<g.end)
  assert.ok(len(g.from,g.p)<=(g.key==='deep'?345:{fire:305,flash:380,smoke:465}[g.type]))
  assert.ok(result.frames[Math.round(g.at*10)].units[g.owner].hp||result.frames[Math.round(g.at*10)-1]?.units[g.owner].hp)
  if(g.start<result.frames.length/10)assert.ok(result.frames[Math.round(g.start*10)].active.includes(g))
 }
 if(!on)assert.equal(shots.length,0)
 console.log(seed,form,result.result.why,shots.map(g=>g.key).join(','))
 return shots
}
const b=run(98509,1,0)
for(const k of ['doorB','window','entry','deep']) assert.ok(b.some(g=>g.key===k),k)
assert.ok(new Set(b.filter(g=>g.at<16&&g.owner<5).map(g=>g.owner)).size>=3)
const mid=run(6959,0,15)
assert.ok(mid.some(g=>g.key==='xbox'&&g.at<=2))
for(const ct of [0,100])assert.ok(run(3568,0,ct).some(g=>g.key==='car'&&g.at>8))
run(3568,0,0,'A',false)
run(96,0,100,'131',true,true,2,'park')
run(112,-1,75,'122',true,false,0)
run(128,0,90,'221')
run(172,1,50,'B')
run(274,0,65,'RA')
run(315,-1,45,'RB')
for(let r=0;r<6;r++)run(51+137*r,0,65,'auto',true,true,1,'carry',r)
console.log('17 simulations passed')
