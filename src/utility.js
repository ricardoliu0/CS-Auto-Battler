 const thrown19=new Set()
 let next19=[0,0],contact19=-99
 function cast19(key,pool,point=null){
 const d=DB19[key],side=+(d.team==='CT'),p=point||d.target
 if(!utilities||result||thrown19.has(key)&&key!=='rescue'||next19[side]>now||!pool.length)return false
 const others=[...air17,...tools].filter(g=>g.end>now+.4)
 if(d.type==='smoke'&&others.some(g=>g.type==='smoke'&&len(g.p,p)<Math.max(d.radius,g.r)))return false
 if(d.type==='fire'&&(alive99(side).some(a=>len(a.p,p)<d.radius+22)||others.some(g=>g.type!=='flash'&&len(g.p,p)<g.r+d.radius*.5)))return false
 if(d.type==='flash'&&others.some(g=>g.type==='flash'&&len(g.p,p)<150))return false
 const candidates=pool.filter(a=>a.hp&&+(a.i>=5)===side&&a.bag[d.type]&&a.lock<0&&a!==rescue&&
 (side||key==='rescue'||!wings.includes(a)||site===a.role16[0])&&reachable17(a,p,d.type,key))
 if(key==='rescue'&&rescue?.hp&&rescue.bag.smoke&&rescue.lock<0&&reachable17(rescue,p,d.type,key))candidates.unshift(rescue)
 candidates.sort((a,b)=>Number(a.used19||0)-Number(b.used19||0))
 const a=candidates[0]
 if(!a)return false
 const start=Math.round((now+.28+len(a.p,p)/340+(d.type==='smoke'?.55:0))*10)/10
 a.bag[d.type]--;a.used19=(a.used19||0)+1;a.nextThrow=now+.65
 thrown19.add(key);next19[side]=now+.3
 air17.push({key,side16:side,owner:a.i,who:a.name,from:a.p.slice(),at:now,type:d.type,p:p.slice(),r:d.radius,start,end:start+d.duration,name:d.name})
 event(d.team,a.name+' 投出 '+d.name+' · '+start.toFixed(1)+' 秒生效')
 return true
 }
 function utility19(){
 if(!utilities||result)return
 const T=alive99(0),C=alive99(1)
 const group=(list,p,r)=>list.filter(a=>len(a.p,p)<r).sort((a,b)=>len(b.p,p)-len(a.p,p))
 const guards=C.filter(a=>spots96[a.id].zone===2)
 const shortT=T.filter(a=>a.p[0]>520&&a.p[0]<690&&a.p[1]<430&&a.p[1]>175)
 const bTeam=T.filter(a=>a.p[0]<250&&a.p[1]>279&&a.p[1]<582&&a!==rescue&&a.role16!=='A 侧自由人').sort((a,b)=>b.p[1]-a.p[1])
 if(plant){
 if(known){
 const pool=group(C,centers[known],330).filter(a=>len(a.p,centers[known])>85)
 if((plant.end/10-now)>8&&pool.length){
 if(known==='B'){
 const back=pool.filter(a=>a.p[0]>250&&a.p[1]<290)
 if(back.length>=2)cast19('isolate',back)
 if(back.some(a=>a.p[0]<365))cast19('retakeB',back)
 }else cast19('retakeA',pool)
 }
 }
 if(site==='B'&&recent(0,'B',2).some(x=>len(x.p,[265,234])<80))cast19('holdB',group(T,centers.B,130))
 return
 }
 // Opening defence is selected from CT positions, never the T plan.
 if(now<5&&style===0&&guards.length>=2)cast19('ctDoorB',guards.filter(a=>a.p[0]<520))
 if(now<5&&style!==2&&(playSeed%3===0||style===0))cast19('ctLong',C.filter(a=>lane98(a.id)==='A大'))
 if(now<9&&style!==2)cast19('rushFire',guards.filter(a=>a.p[0]<350&&a.p[1]<305&&len(a.p,[110,332])<=265))
 if(recent(1,'小',2).length)cast19('ctShort',group(C,[642,306],190).filter(a=>!a.p[2]&&a.p[0]>535))
 if(recent(1,'大',2).length&&style!==0)cast19('ctFlashA',C.filter(a=>a.p[0]>600&&a.p[1]<500))
 if(recent(1,'B',2).some(x=>x.p[1]>265)){
 const defenders=group(C,centers.B,195)
 if(style===2||defenders.length>=2)cast19('counter',defenders)
 if(!tools.some(g=>g.key==='rushFire'&&g.end>now+1))cast19('tunnelSmoke',defenders)
 }
 if(action||solo)return
 if(!site&&now>=.4&&now<4){
 const midT=T.filter(a=>a.role16==='中路组').sort((a,b)=>Number(a.gun==='狙击')-Number(b.gun==='狙击'))
 if(cast19(layout==='122'&&risk18<0?'midDoor':'xbox',midT))smoked=true
 }
 if(!holdLong&&(!site||site==='A')&&now<5&&risk18<=0&&playSeed%2===0)cast19('longCover',T.filter(a=>a.p[0]>508&&a.p[1]>695))
 if(site==='A'&&shortT.length){
 if(shortT.some(a=>a.p[1]<380))cast19('short',shortT)
 if(shortT.some(a=>a.p[1]<350))cast19('shortFlash',shortT)
 if(T.some(a=>a.role16==='中路组'&&a.p[1]<465))cast19('bridge',group(T,[470,407],118))
 }
 if(site==='A'&&pit17>=0&&now-pit17>1&&T.some(a=>a.p[0]>810&&a.p[1]<313&&a.p[1]>180))cast19('siteA',group(T,[873,305],120))
 if((site==='B'||(!site&&layout==='122'&&risk18>0))&&now<14&&playSeed%3===0)
 cast19('garden',T.filter(a=>a.p[0]<290&&a.p[1]>575&&a.p[1]<690))
 if(site!=='B'||bTeam.length<2||firstEntry!==null)return
 const lead=bTeam.at(-1),y=lead.p[1],rear=bTeam.slice(0,-1)
 if(y<535&&!thrown19.has('garden'))cast19('doorB',rear)
 if(y<474&&bTeam.length>=3)cast19('window',rear)
 if(y<461&&bTeam.length>=3&&risk18<0)cast19('exitB',rear)
 const fireUntil=Math.max(0,...tools.filter(g=>g.type==='fire'&&len(g.p,tunnel)<60).map(g=>g.end))
 if(y<441&&y>310&&fireUntil-now<1.6)cast19('entry',rear)
 if(y<457){
 const eyes=recent(0,'B',3)
 const spot=eyes.find(x=>x.p[1]<175)
 const key=spot?(spot.p[1]<125?'deep':'boxB'):bTeam.length>=3?(risk18<0?'boxB':'deep'):'carB'
 if(!['deep','boxB','carB'].some(k=>thrown19.has(k)))cast19(key,rear)
 if(eyes.length&&contact19<0)contact19=now
 if(eyes.length&&now-contact19>1.3&&thrown19.has('entry'))cast19('secondB',rear)
 }
 }
