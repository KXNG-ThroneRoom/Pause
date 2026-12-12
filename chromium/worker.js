const gate=chrome.runtime.getURL('gate.html')
const db=chrome.storage.session
chrome.runtime.onMessage.addListener((msg,s,reply)=>{
  const key=String(s.tab.id)
  async function handle(){
    const state=(await db.get(key))[key]
    if(s.url===gate){
      if(!state || state.ticket) return
      if(msg==='start') return new URL(state.url).hostname
      if(msg==='done'){
        await db.set({[key]:{...state,ticket:Date.now()+10000}})
        await chrome.tabs.update(s.tab.id,{url:state.url})
      }
      return
    }
    if(msg==='check' && state?.ticket>Date.now() && state.url===s.url){
      await db.remove(key)
      return true
    }
    await db.set({[key]:{url:s.url}})
    await chrome.tabs.update(s.tab.id,{url:gate})
  }
  handle().then(reply)
  return true
})
chrome.tabs.onRemoved.addListener(id=>chrome.storage.session.remove(String(id)))
