(() => {
  'use strict'
  const $ = id => document.getElementById(id)
  const make = (tag, text) => { const el = document.createElement(tag); el.textContent = text; return el }
  const checks = [
    ['call','Tap-to-call link','Make the phone number tappable','Add a phone link near the top of the mobile homepage. Tap it on a phone and confirm it reaches dispatch.'],
    ['contact','Contact or booking path','Give visitors a way to request service','Look for a form or booking widget after the page loads. If it is missing, add a request option and verify delivery.'],
    ['area','Named service area','Tell homeowners where you work','Name your main city near the service you provide. Link to a list of the communities you actually serve.'],
    ['heading','Main heading (H1)','State your main service in a heading','Use a descriptive H1 so visitors can tell what you fix before they scroll.'],
    ['mobile','Mobile viewport setting','Check the mobile layout','Set the viewport to device width. Confirm the phone number and service button fit on a narrow screen.'],
    ['title','Page title','Give the page a clear title','Include your primary service, city and business name in the homepage title.'],
    ['structured','Business data (JSON-LD)','Describe your business to search engines','Add business markup matching the name, website and phone number on your public profiles.']
  ]
  function readiness(r,e) {
    $('readiness').hidden=!r||!e
    $('ready-list').replaceChildren()
    $('ready-count').textContent=$('ready-next').textContent=''
    if(!r||!e)return
    const channels={link:'Link',form:'Form',button:'Button',widget:'widget'}
    const rows=[
      ['Trade in title or H1',r.trade,e.service,'Name your trade in the page title or first heading.'],
      [e.marketSource==='heading'?'Area in headline':'Area in page text',r.market,e.market,e.locator?'Try the location finder with a service ZIP code. Confirm which office covers it.':'Name a city or county you serve near your main service.'],
      ['Tap to call',r.phone,'Labeled link',e.phoneIssue?'Verify the phone link against the displayed number and approved tracking numbers.':'Give the phone link a clear label and test it on mobile.'],
      ['Online request',r.request,(e.scheduler?'Scheduling ':'Request ')+(channels[e.scheduler||e.direct]||'').toLowerCase(),e.candidate?'Try the possible widget on mobile and confirm where the request goes.':'Check for a booking or quote option after the page loads.']
    ]
    const keys=['trade','market','phone','request']
    const gap=rows.find((row,i)=>!row[1]||window.scoreProof.pending(keys[i],row[1],e))
    $('ready-count').textContent=window.scoreProof.assessment(r,e).label
    $('ready-next').textContent=gap?gap[3]:'All four signals found. Try a test request on your phone and confirm who receives it.'
    for(const [i,[name,found,detail]] of rows.entries()){
      const reason=window.scoreProof.pending(keys[i],found,e)
      const li=make('li','')
      li.append(make('span',name),make('strong',reason||(found?detail:'Not detected')))
      if(!found||reason)li.className='ready-gap'
      $('ready-list').append(li)
    }
  }
  function render({host, checks: flags, signals, maps,liveAI,speed,readiness:quality,localePath,scanId}) {
    if (!host || !checks.every(([key]) => typeof flags?.[key] === 'boolean')) throw Error()
    const missing = checks.filter(([key]) => !flags[key])
    $('score').textContent = host
    $('warning').hidden = !flags.indexBlock
    $('signals').replaceChildren(...checks.map(([key,label]) => {
      const reason=window.scoreProof.pending(key,flags[key],signals?.evidence)
      const li = make('li',label), status = make('b', reason || (flags[key] ? 'Found' : 'Not detected'))
      if (reason || !flags[key]) status.className='review'
      li.append(status)
      return li
    }))
    $('next-title').textContent = missing.length ? 'What to check first' : 'Now test the customer experience'
    const e=signals?.evidence
    const next = missing.length ? missing.slice(0,3).map(row => {
      if(row[0]==='area'&&e?.nationwide)return ['National coverage','Confirm which services are available nationally and which require a local office.']
      if(row[0]==='area'&&e?.locator)return ['Test the location finder','Enter a ZIP code and check which office covers it.']
      if(row[0]==='contact'&&e?.candidate)return ['Test the possible widget','Open the control on a phone before deciding whether another form is needed.']
      if(row[0]==='call'&&e?.phoneIssue)return ['Verify the number','Inspect the dial target for placeholders or tracking substitutions.']
      return row.slice(2)
    }) : [
      ['Test your phone number','Tap the number on a phone. Confirm who answers and whether they can schedule a job.'],
      ['Follow a booking request','Send a labeled test and confirm it reaches the person who schedules work. Exclude it from lead counts.'],
      ['Check your service area','Ask someone outside your team to name your service and city after five seconds on the homepage.']
    ]
    const showFixes=general=>{
      $('site-fixes').hidden=general
      if(general){$('fixes').replaceChildren();return}
      $('fixes').replaceChildren(...next.map(([title,detail]) => {
        const li = make('li','')
        li.append(make('strong',title),make('p',detail))
        return li
      }))
    }
    showFixes(signals?.audience==='general')
    $('home-evidence').hidden=false
    $('compare').hidden=false
    readiness(quality,signals?.evidence)
    const scan={host,checks:flags,signals,maps,liveAI,speed,readiness:quality,localePath,scanId}
    window.sequoiaLocal?.show(scan,checks)
    if(e){
      $('business-view').hidden=false
      const choice=$('audience')
      choice.value=signals.audience
      $('audience-status').textContent='Suggested from the homepage. Change if needed.'
      choice.onchange=()=>{
        scan.userSelected=true
        signals.audience=choice.value
        const general=choice.value==='general'
        scan.readiness=general?null:{trade:!!e.service,market:!!e.market,phone:e.labeledCall,request:!!e.direct}
        showFixes(general)
        readiness(scan.readiness,e)
        $('audience-status').textContent='Guidance updated. The homepage checks are unchanged.'
        window.scorePlan.show(scan)
      }
    }
    display()
  }
  function display(){
    $('scan-start').hidden = true
    $('site-results').hidden = false
    window.scoreDesk.show()
    $('score').focus({preventScroll:true})
    window.scrollTo(0,0)
  }
  function parseSite(value){
    const raw=value.trim()
    if(!raw)throw Error('Enter your website address to run the check.')
    if(/\s|\\/.test(raw)||!raw.includes('.')&&!raw.includes(':'))throw Error('Enter a public business domain, such as example.com. A business name or search phrase won’t work.')
    if(/^[a-z][a-z0-9+.-]*:/i.test(raw)&&!/^https?:\/\//i.test(raw))throw Error('Use an HTTP or HTTPS website address. Other protocols are unsupported.')
    let url
    try{url=new URL(/^https?:\/\//i.test(raw)?raw:'https://'+raw)}catch{throw Error('Check the format of your address. For example, enter www.example.com.')}
    const host=url.hostname
    if(url.port||url.username||url.password||!host.includes('.')||/^[0-9.]+$/.test(host)||host.includes(':')||host.endsWith('.')||host.includes('..'))
      throw Error('Use a public website domain without credentials, a port or an IP address.')
    return {host,rootOnly:url.pathname!=='/'||!!url.search||!!url.hash}
  }
  const messages={
    dns:'We couldn’t find a public web address for this domain. Check the spelling or ask your host to confirm its DNS records.',
    tls:'The secure connection could not be verified. Check the site’s HTTPS certificate.',
    timeout:'The homepage did not respond in time. Try again later or check the address in your browser.',
    restricted:'The site restricted automated access or showed a verification screen. Try a manual review.',
    server:'The website server returned an error. Try again later or check with your host.',
    missing:'The server could not find this homepage. Verify the website address.',
    response:'The server did not return a standard homepage. Try opening the address in a browser.',
    redirect:'The address redirects outside the supported homepage rules. Check the destination and enter its main domain directly.',
    clientRedirect:'This page sends visitors elsewhere using a script or page refresh. Check the destination and enter its main domain.',
    loop:'The address loops or redirects too many times. Enter the final homepage directly.',
    empty:'The initial HTML has too little readable content to score. The site may load its content later.',
    unsupported:'This address is outside the supported public website range.',
    connection:'The connection ended before the homepage arrived. Check that the website is reachable.',
    format:'This address didn’t return a supported HTML page. Enter the main website address.',
    size:'The homepage exceeded the scan size limit. A manual review is needed.',
    unreadable:'We couldn’t verify this homepage. Check the address or request a manual review.'
  }
  function explain(data){
    const text=Object.hasOwn(messages,data.reason)?messages[data.reason]:messages.unreadable
    return text+(Number.isInteger(data.status)&&data.status>=300?' (HTTP '+data.status+')':'')
  }
  window.scoreInput={parseSite,explain}
  const status=$('scan-status'),field=$('site')
  function notify(message,invalid=false){
    status.textContent=message
    status.classList.toggle('input-error',invalid)
    field.setAttribute('aria-invalid',String(invalid))
    if(invalid)field.focus()
  }
  function panels(available){
    readiness(null)
    $('business-view').hidden=true
    $('audience').onchange=null
    for(const id of ['grades','mobile','tools','save','review','home-evidence','compare'])$(id).hidden=!available
    $('scan-recovery').hidden=available
    $('scan-note').hidden=true
    $('scan-note').textContent=''
  }
  field.oninput=()=>notify('')
  $('scan').onsubmit=async event=>{
    event.preventDefault()
    if($('run').disabled)return
    let website,rootOnly
    try{({host:website,rootOnly}=parseSite(field.value))}
    catch(error){notify(error.message,true);return}
    $('run').disabled=$('manual').disabled=field.disabled=true
    notify(rootOnly?'Checking the main homepage only…':'Checking your public homepage…')
    const controller=new AbortController()
    const progress=setTimeout(()=>notify('Still waiting for the homepage. We’ll stop after 12 seconds.'),3000)
    const timer=setTimeout(()=>controller.abort(),12000)
    let error='',invalid=false
    try{
      const response=await fetch('/api/scorecard',{method:'POST',mode:'same-origin',credentials:'omit',redirect:'error',
        headers:{...window.scorecardJourney?.context('scorecard'),'Content-Type':'application/json'},body:JSON.stringify({website}),signal:controller.signal})
      const data=await response.json()
      if(response.status===422){
        panels(false)
        $('score').textContent=website
        $('warning').textContent=explain(data)
        $('warning').hidden=false
        window.sequoiaLocal.show({host:website,maps:data.maps},checks)
        display()
        return
      }
      if(!response.ok){
        invalid=response.status===400
        error=invalid?'Only the main domain and www are supported. For example, use example.com instead of blog.example.com. Check the domain ending too.':
          response.status===403?'Browser verification failed. Reload and try again.':response.status===429?'Check limit reached. Please try again later.':'The Scorecard service is unavailable. Please retry later.'
        return
      }
      panels(true)
      window.scorecardJourney?.remember(data.scanId)
      render(data)
      const notes=[]
      if(rootOnly)notes.push('Only the homepage was checked. The submitted path or query was excluded.')
      if(website!==data.host)notes.push(website+' redirected to '+data.host+'. The report uses the destination.')
      if(data.localePath)notes.push('Regional homepage checked at '+data.host+data.localePath+'.')
      $('scan-note').textContent=notes.join(' ')
      $('scan-note').hidden=!notes.length
    }catch{error=controller.signal.aborted?messages.timeout:'The check was interrupted. Check your connection and retry.'}
    finally{
      clearTimeout(progress);clearTimeout(timer)
      $('run').disabled=$('manual').disabled=field.disabled=false
      notify(error,invalid)
    }
  }
  $('correct-site').onclick=()=>{
    const address=field.value
    $('again').click()
    field.value=address
    field.select()
  }
  $('save').onclick = () => window.print()
  $('again').onclick = () => {
    panels(false)
    window.sequoiaLocal?.reset()
    $('warning').textContent='We found a noindex instruction. Check whether this homepage should appear in search before you remove it.'
    $('site-results').hidden = true
    window.scoreDesk.reset()
    $('scan-start').hidden = false
    $('score').textContent = $('site').value = ''
    notify('')
    $('signals').replaceChildren()
    $('fixes').replaceChildren()
    $('site').focus()
    window.scrollTo(0,0)
  }

  function restore({scan,at,referral}){
    if(!Number.isFinite(at)||Date.now()-at>300000||Date.now()<at||!scan?.host||
       parseSite(scan.host).host!==scan.host||!/^[0-9a-f-]{36}$/.test(scan.scanId))throw Error()
    panels(true)
    window.sequoiaReportOrigin={scanId:scan.scanId,referral}
    render(scan)
    $('scan-note').textContent=''
    $('scan-note').hidden=true
  }
  if(document.body.classList.contains('inline-report') && window.parent!==window){
    function receive(event){
      if(event.source!==parent||event.origin!==location.origin||event.data?.kind!=='scorecard-data')return
      window.removeEventListener('message',receive)
      try{restore(event.data)}catch{parent.postMessage({kind:'scorecard-restart'},location.origin)}
    }
    window.addEventListener('message',receive)
    parent.postMessage({kind:'scorecard-ready'},location.origin)
  }else if(location.hash==='#report'){
    const key='sequoia:open-scorecard:v1'
    try {
      const raw=sessionStorage.getItem(key)
      sessionStorage.removeItem(key)
      history.replaceState(null,'',location.pathname)
      if(raw)restore(JSON.parse(raw))
    } catch {
      window.scoreDesk.reset()
      $('scan-start').hidden=false
      $('site-results').hidden=true
      notify('Please enter your website again for a fresh check.',true)
    }
  }
})()
