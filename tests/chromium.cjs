const vm=require('vm'),fs=require('fs'),assert=require('assert')
const run=(name,ctx)=>vm.runInNewContext(fs.readFileSync('chromium/'+name+'.js','utf8'),ctx)
const nodes={},querySelector=s=>nodes[s]??={}
let now=0,focus=true,timer,done=0
run('gate',{document:{querySelector,hasFocus:()=>focus},chrome:{runtime:{sendMessage:async m=>{if(m==='done')done++}}},performance:{now:()=>now},setInterval:f=>timer=f})
const submit=()=>nodes.form.onsubmit({preventDefault(){}})
querySelector("#answer")
nodes['#answer'].focus=nodes['#answer'].select=()=>{}
nodes['#answer'].value='0'
submit()
assert.equal(nodes['#status'].textContent,'Try again.')
for(let i=0;i<10;i++){
assert(nodes["#warning"].textContent.length>40)
assert.match(nodes.label.textContent,/^[1-9]\d × [1-9] \+ [1-9]\d\d − [1-9]\d$/)
const [a,b,c,d]=nodes.label.textContent.match(/\d+/g).map(Number)
nodes['#answer'].value=a*b+c-d
submit()
}
function step(n){for(let i=0;i<n;i++){now+=200;timer()}}
focus=false;step(1500);focus=true;step(1499);submit();assert.equal(done,0)
step(1);submit();assert.equal(done,1)
let listener,store={},url
run('worker',{URL,chrome:{runtime:{getURL:()=> 'gate',onMessage:{addListener:f=>listener=f}},storage:{session:{get:()=>store,set:x=>Object.assign(store,x),remove:k=>delete store[k]}},tabs:{update:(id,o)=>url=o.url,onRemoved:{addListener(){}}}}})
const send=(m,u)=>new Promise(resolve=>listener(m,{url:u,tab:{id:1}},resolve))
;(async()=>{
const site='https://x.com/news'
await send('check',site);assert.equal(url,'gate')
await send('done','gate');assert.equal(url,site)
assert(await send('check',site));assert(!await send('check',site));assert.equal(url,'gate')
console.log('Passed timer, focus pause, math, one-use ticket and relock')
})()
