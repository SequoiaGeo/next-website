// No third-party requests. Only an accepted, current preference permits a browser ID.
;(() => {
  const day=86400000, idKey='sg_scorecard_browser_v1', scanKey='sg_scorecard_recent_v1'
  function context(entry) {
    const safe={'X-SC-Mode':'private','X-SC-Entry':entry}
    try {
      const pref=JSON.parse(localStorage.getItem('cookie_consent')), now=Date.now()
      if (navigator.globalPrivacyControl||pref?.choice==='declined')return safe
      const h={...safe,'X-SC-Mode':'service'}
      if(pref?.version!==2||pref.choice!=='accepted'||!(pref.expiresAt>now&&pref.expiresAt<=now+180*day))return h
      let saved=JSON.parse(localStorage.getItem(idKey))
      if(!saved||!(saved.until>now&&saved.until<=now+30*day)||!/^[0-9a-f-]{36}$/.test(saved.id)){
        saved={id:crypto.randomUUID(),until:Math.min(pref.expiresAt,now+30*day)}
        localStorage.setItem(idKey,JSON.stringify(saved))
      }
      h['X-SC-Browser']=saved.id
      const params=new URLSearchParams(location.search)
      const ref=document.referrer&&new URL(document.referrer).hostname.toLowerCase().replace(/^www\./,'')
      const known=['google.com','bing.com','chatgpt.com','chat.openai.com','gemini.google.com','perplexity.ai','claude.ai','grok.com','copilot.microsoft.com','facebook.com','instagram.com','linkedin.com','youtube.com','yahoo.com','duckduckgo.com']
      const host=known.find(x=>ref===x||ref.endsWith('.'+x))
      const medium=(params.get('utm_medium')||'').toLowerCase()
      const channel=({email:'email',paid_social:'paid social',paid_search:'paid search'})[medium]
      if(typeof channel==='string')h['X-SC-Source']=channel
      else if(params.has('gclid'))h['X-SC-Source']='paid search'
      else if(host)h['X-SC-Source']=host
      else if(ref&&ref!=='sequoiageo.com'&&ref!==location.hostname)h['X-SC-Source']='other referral'
      return h
    }catch{return safe}
  }
  function remember(scanId){
    try{
      const browser=context('home')['X-SC-Browser']
      if(browser&&scanId)sessionStorage.setItem(scanKey,JSON.stringify({browser,scanId,until:Date.now()+30*60000}))
      else sessionStorage.removeItem(scanKey)
    }catch{}
  }
  function current(){
    try{
      const last=JSON.parse(sessionStorage.getItem(scanKey))
      if(last?.until>=Date.now()&&last.browser&&last.browser===context('scorecard')['X-SC-Browser'])return last.scanId
    }catch{}
  }
  window.scorecardJourney={context,remember,current}
  window.dispatchEvent(new Event('scorecard-ready'))
  document.addEventListener('click',e=>{
    const a=e.target.closest?.('a[href]')
    if(!a||e.defaultPrevented||a.origin!==location.origin||a.pathname!=='/contact'||a.hash!=='#book')return
    try{
      const last=JSON.parse(sessionStorage.getItem(scanKey))
      if(!last||last.until<Date.now())return
      const h=context('scorecard')
      if(!last.browser||last.browser!==h['X-SC-Browser'])return
      void fetch('/api/scorecard',{method:'POST',mode:'same-origin',credentials:'omit',referrerPolicy:'no-referrer',redirect:'error',keepalive:true,
        headers:{...h,'Content-Type':'application/json'},body:JSON.stringify({mode:'booking-click',scanId:last.scanId})}).catch(()=>{})
    }catch{}
  },true)
})()
