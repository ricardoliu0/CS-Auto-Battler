function catalog19(){
 const root=$('list19'),kind=$('type19').value,side=$('team19').value,z=$('area19').value
 const rows=Object.values(DB19).filter(x=>(!side||x.team===side)&&(!z||z===x.zone)&&(!kind||kind===x.type))
 root.replaceChildren()
 $('count19').textContent=rows.length+' / '+Object.keys(DB19).length
 for(const d of rows){
 const item=document.createElement('div'),title=document.createElement('strong'),info=document.createElement('div')
 title.style.color=d.team==='T'?'#ffd16a':'#77d7ff'
 title.textContent=d.team+' · '+d.name
 info.textContent=d.phase+' ｜ '+d.origin
 item.append(title,info,document.createTextNode(d.purpose))
 root.append(item)
 }
 if(!rows.length)root.textContent='当前筛选没有匹配的道具。'
}
for(const id of ['type19','area19','team19'])$(id).onchange=catalog19
catalog19()
