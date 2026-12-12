const $=s=>document.querySelector(s)
const send=m=>browser.runtime.sendMessage(m)
send('start').then(host=>$('#site').textContent=host||'Reopen the site')
$('#theme').onclick=()=>{
  const dark=document.documentElement.dataset.theme!=='dark'
  document.documentElement.dataset.theme=dark?'dark':'light'
  $('#theme').textContent=dark?'Light':'Dark'
}
$('#leave').onclick=async()=>browser.tabs.remove((await browser.tabs.getCurrent()).id)
let elapsed=0,last=performance.now(),solved=0,result
const pick=values=>values[Math.floor(Math.random()*values.length)]
const warnings=[
  "Pause. What did you come here to find? Name it before you go any further.",
  "You wanted news. Firecrawl can get that for you. What are you hoping the feed will give you?",
  "Watch the bargain forming. “Just one post” is how the old routine gets started.",
  "Remember how you felt after the last scroll. Is that how you want to feel five minutes from now?",
  "You built this gate because the feed was messing with your head. Trust the version of you who asked for it.",
  "The math is starting to feel like a game. The prize is the exact habit you wanted to break.",
  "This is the relapse risk you saw coming. You can still interrupt the habit before the first swipe.",
  "The Matrix gets a vote in what fills your mind the moment you open that feed. Do you want to hand it one?",
  "Nine problems in. Don’t let the time you’ve spent here talk you into losing more. Close the tab.",
  "STOP. You said you were done. Why let the feed poison your peace again? You owe it nothing, even after all this work. Walk away now."
]
function next(){
  $('#warning').textContent=warnings[solved]
  const a=10+Math.floor(Math.random()*10)
  const b=pick([2,3,4,5])
  const c=pick([100,110,120,150,200,300])
  const d=10+Math.floor(Math.random()*90)
  result=a*b+c-d
  $('#count').textContent='Problem '+(solved+1)+' / 10'
  $('label').textContent=a+' × '+b+' + '+c+' − '+d
}
next()
function tick(){
  const now=performance.now()
  if(document.hasFocus()&&!document.hidden) elapsed+=Math.min(300,now-last)
  last=now
  const left=Math.max(0,Math.ceil((300000-elapsed)/1000))
  $('h1').textContent='0'+Math.floor(left/60)+':'+String(left%60).padStart(2,'0')
  $('progress').value=elapsed
  if(solved===10) $('form button').disabled=left>0
}
setInterval(tick,200)
$('form').onsubmit=e=>{
  e.preventDefault()
  if(solved===10){
    if(elapsed>=300000) send('done')
    return
  }
  const input=$('#answer')
  if(Number(input.value)!==result){
    $('#status').textContent='Try again.'
    input.select()
    return
  }
  input.value=''
  input.focus()
  $('#status').textContent=''
  if(++solved<10) return next()
  input.disabled=true
  input.hidden=true
  $('#count').textContent='10 / 10 correct'
  $('#warning').textContent='You solved all ten. You still get to choose. Close this tab and keep the next five minutes for yourself.'
  $('label').textContent=''
  $('form button').textContent='Open for five minutes'
  tick()
}
