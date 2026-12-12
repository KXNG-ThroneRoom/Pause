let open=false
function lock(){
  open=false
  document.documentElement?.removeAttribute('data-pause-open')
  browser.runtime.sendMessage('lock')
}
browser.runtime.sendMessage('check').then(ok=>{
  if(!ok || document.hidden) return lock()
  open=true
  document.documentElement.setAttribute('data-pause-open','')
  setTimeout(lock,300000)
})
document.addEventListener('visibilitychange',()=>{if(open && document.hidden) lock()})
window.addEventListener('pageshow',e=>{if(e.persisted) lock()})
