const fs=require('fs'),el=new Proxy(()=>el,{get:(o,k)=>k===Symbol.toPrimitive?()=>0:k==='value'?'0':k==='length'?0:k==='complete'?false:el})
global.Option=class{};global.Image=class{}
global.document={getElementById:id=>global.cfg?.[id]||({spec16:{value:'4'},second16:{value:'auto'},mode15:{value:'carry'},form16:{value:'auto'},pick16:{value:'auto'},alt16:{value:'none'},risk18:{value:'1'}}[id]||el),createElement:()=>el,querySelectorAll:()=>[]};global.window=el;global.requestAnimationFrame=global.cancelAnimationFrame=()=>0

const html=fs.readFileSync(require('path').join(__dirname,'../index.html'),'utf8')
const source=html.split('<script>').pop().split('</script>')[0]
new Function(source)
const model=source.replace(/^reset90.*$/gm,'').split('const roles98=')[0]
eval(model+'\n'+fs.readFileSync(process.argv[2]||__dirname+'/cases.js','utf8'))
