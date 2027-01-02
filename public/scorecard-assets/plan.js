(() => {
  'use strict'
  const $=id=>document.getElementById(id)
  const el=(tag,text='',cls='')=>{
    const n=document.createElement(tag)
    n.textContent=text
    if(cls)n.className=cls
    return n
  }
  const clean=s=>s.toLowerCase().replace(/^www\./,'')
  const num=n=>n.toLocaleString('en-US')
  let scan,market,cityRows,answers,areas=[],job
  const own=r=>!!r.host&&r.host===clean(scan.host)
  const usable=()=>areas.filter(a=>a.rows?.length)
  const places=rows=>rows.filter(own).map(r=>'#'+r.position).join(', ')
  const focus=()=>market?market.service+' in '+market.city+', '+market.state:'your main service and city'

  function plan(){
    if(!scan)return
    const c=scan.checks, b=scan.signals?.booking, e=scan.signals?.evidence
    if(!c){
      $('action-plan').hidden=true
      $('plan-steps').replaceChildren()
      window.suite?.update({scan,market,cityRows,answers,areas,steps:[]})
      return
    }
    const work=[]
    const add=(title,detail)=>{const li=el('li');li.append(el('strong',title),el('p',detail));work.push(li)}
    if(scan.signals?.audience==='general'){
      const absent=[!c.heading&&'a main heading',!c.title&&'a page title',!c.mobile&&'a mobile viewport'].filter(Boolean)
      if(c.indexBlock)add('Verify indexing preferences','The homepage has a noindex instruction. Confirm whether this page should appear in public search.')
      if(absent.length)add('Verify the homepage structure','We couldn’t detect '+absent.join(', ')+'. Check the rendered page before making changes.')
      if(cityRows?.length)add('Confirm the local search result',focus()+' · '+(places(cityRows)||'No domain match in '+cityRows.length+' listings')+'. Verify the listing and its website link before comparing results.')
      if(!work.length)add(c.contact?'Test a request from your phone':'Check how visitors can reach you',c.contact?'Send a labeled test through your contact or scheduling option. Confirm it reaches the right person and stays out of lead totals.':'We couldn’t detect a contact or scheduling path. Confirm whether visitors are meant to contact this business online.')
      add('Track what happens after the click','Pick the action that matters most, such as a qualified inquiry. Count it before and after a change using equal time periods.')
    }else{
    if(c?.indexBlock)add('Check the search restriction first','We found a noindex instruction. We’d confirm the page should be public, correct the instruction if needed and check indexing in Search Console.')
    if(e?.phoneIssue)add('Verify the phone number',(e.phoneIssue==='mismatch'?'A displayed number differs from its dial link. This can be intentional call tracking. ':'A dial link looks like a placeholder. ')+'Compare the rendered number and dial target on a phone. Confirm where the call goes.')
    else if(c&&!c.call)add('Give mobile visitors a direct line','No tap-to-call link was detected. We’d add a call button beside the main service, then place a test call and verify it reaches dispatch.')
    if(e?.candidate&&!e.direct)add('Try the possible booking control','A request or scheduling control may need JavaScript. Test it on a phone before adding another form. Confirm who receives the request.')
    else if(!c.contact&&e?.locator)add('Test the location finder','Choose a branch or enter a ZIP code. Check whether the right local office offers a request form or scheduling.')
    else if(c&&!c.contact)add('Give after-hours visitors a way to request service','We didn’t detect a request path in the initial page. Check for a widget on a phone first. If none appears, add a short form and confirm who receives it.')
    else if(c&&b&&!b.schedule)add('Check what happens after a request','We found a contact option. Check whether a scheduler loads later, explain the callback window and follow a test request to the office.')
    else if(b?.schedule)add('Verify the scheduling option','We found a scheduling '+({button:'button',link:'link',form:'form',widget:'widget'}[scan.signals.evidence?.scheduler]||'option')+'. Open it on a phone. Check that it loads, then verify whether it confirms a time or requests a callback.')
    const gaps=usable().filter(a=>!places(a.rows))
    const found=cityRows?.filter(own)
    if(gaps.length)add('Check coverage in '+gaps.map(a=>a.zip).join(', '),'We couldn’t match this domain in those ZIP searches. We’d verify the profile link, add a real local job with photos to the relevant service page and repeat the same ZIP searches.')
    else if(cityRows?.length&&!found.length)add('Check the listing for '+focus(),'No website match in the city sample. We’d confirm the profile category and website link, then compare the linked page with '+cityRows[0].name+' for service details and local proof.')
    else if(e?.nationwide&&!e.market)add('Check national coverage','Confirm which services are available nationwide and where any location restrictions apply.')
    else if(e?.locator&&!e.market){
      if(c.contact||e.candidate)add('Test the location finder','Try a ZIP code inside your service area and one outside it. Confirm visitors can select the right branch and reach its team.')
    }
    else if(c&&(!c.area||scan.readiness?.market===false))add('Show where crews actually work',(scan.signals?.evidence?.schemaMarket?'We found a place in business markup only. ':scan.signals?.evidence?.locator?'A location or service area link appeared. ':'')+'We couldn’t confirm a named service area in the page copy. Check the page before adding a city or county and a relevant local job.')
    const lead=answers?.find(own)
    if(found?.length===1 && found[0].n!==null){
      const peers=cityRows.filter(r=>r.host&&!own(r)&&r.n!==null)
      if(peers.length>=2){
        const avg=Math.round(peers.reduce((sum,r)=>sum+r.n,0)/peers.length)
        if(found[0].n<avg)add('Build a review request into job closeout','We found '+num(found[0].n)+' reviews versus '+num(avg)+' on average for other known websites in this search. We’d ask all completed-job customers for honest feedback and track new reviews monthly.')
      }
    }
    if(c&&(!c.heading||!c.title||!c.structured))add('Make the business and service clear','We’d check the '+[!c.heading&&'main heading',!c.title&&'page title',!c.structured&&'business markup'].filter(Boolean).join(' and ')+' we couldn’t detect, then align the page with the verified business profile and retest.')
    if(!work.length)add('Test the path from search to appointment','The basic checks didn’t flag a priority gap. We’d start on a phone, follow the booking path and verify the request and appointment in dispatch.')
    if(work.length<2)add('Check what homeowners see in search','We’d compare the page title, phone number and service area for '+focus()+' against your Google profile. Then we’d retest the same search after any corrections.')
    if(answers?.length&&!lead)add('Check why '+answers[0].name+' appeared','The pasted list didn’t match your domain. We’d check the sources behind the answer, use AI to draft a missing service answer from a real job, verify it with your technician and repeat the question.')
    else if(lead)add('Verify the details behind your AI mention','The pasted list includes your website. We’d verify the services, city and contact details in the sources, use AI to identify conflicting descriptions and repeat the question in fresh chats.')
    else add('Use AI to turn fieldwork into local evidence','For '+focus()+', we’d use AI to draft a service answer from a completed job. Your technician verifies the facts before we publish it with approved photos. Then we repeat the search and measure qualified calls and booked jobs separately.')
    }
    const steps=work.length<=3?work:[work[0],work[1],work.at(-1)]
    $('plan-context').textContent=scan.host+(market?' · '+focus():'')+(market?'':' · Choose Local search to add a market.')
    $('plan-steps').replaceChildren(...steps)
    $('action-plan').hidden=false
    window.suite?.update({scan,market,cityRows,answers,areas,steps})
  }

  function jump(){
    if(!scan?.checks)return document.createTextNode('')
    const link=el('a','See the updated priorities ↑','plan-link')
    link.href='#action-plan'
    return link
  }

  function booking(){
    const c=scan.checks,b=scan.signals?.booking
    $('booking-check').hidden=!c
    if(!c)return
    const e=scan.signals?.evidence
    const rows=[['Tap to call',c.call],['Contact or booking',c.contact],['Scheduling (extra)',b?.schedule],['Text link (extra)',b?.callback]]
    $('booking-facts').replaceChildren(...rows.map(([name,yes])=>{
      const card=el('div')
      const warning=name==='Tap to call'&&e?.phoneIssue?'Verify number':
        !yes&&((name==='Scheduling (extra)'&&e?.candidate==='schedule')||(name==='Contact or booking'&&e?.candidate))?'Possible widget':''
      card.append(el('span',name),el('strong',warning||(yes?'Found':yes===false?'Not detected':'Unchecked'),yes&&!warning?'found':'verify'))
      return card
    }))
    $('booking-test').textContent=scan.signals?.audience==='general'?'Only use these checks if the site is designed to accept calls or online inquiries.':
      e?.phoneIssue?'Confirm the number shown and the dial target both route to the right team.':
      e?.candidate&&!e.direct?'Try the possible widget after the page loads. Can you submit a request and verify receipt?':
      !c.contact&&e?.locator?'Select a local office and check its booking options.':!c.call?'Try calling from the first screen on a phone. Can you reach dispatch without copying a number?':
      !c.contact?'Try requesting service when the office is closed. Can you leave the job details and a callback number?':
      b?.schedule?'Open the scheduling option on a phone. Does it confirm an appointment or leave a request waiting for a callback?':
      'Check whether the request path explains when someone will call back and who confirms the visit.'
  }

  // Keep the transcript local. Only compare explicitly listed company/domain pairs.
  function readAnswer(text){
    const rows=new Map()
    for(const line of text.split(/\r?\n/)){
      const parts=line.replace(/^\s*(?:[-•*]|\d+[.)])\s*/,'').replaceAll('**','').split('|').map(s=>s.trim()).filter(Boolean)
      if(parts.length!==2||!parts[0]||parts[0].length>100)continue
      const value=parts[1].replace(/^\[[^\]]+\]\((https?:\/\/[^)]+)\)$/,'$1').replace(/\.$/,'')
      if(!/^(?:https?:\/\/)?(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z]{2,63}(?:\/[^\s]*)?$/i.test(value))continue
      try{
        const host=clean(new URL(/^https?:/i.test(value)?value:'https://'+value).hostname)
        if(!rows.has(host))rows.set(host,{host,name:parts[0]})
      }catch{ /* Unreadable line, no inferred match. */ }
    }
    return [...rows.values()]
  }
  function compareAI(){
    if(!answers)return
    const out=$('ai-output')
    out.replaceChildren()
    if(!answers.length){
      out.append(el('p','No company and website pairs found. Paste one per line, for example “Example Heating | example.com”. No conclusion was drawn.'))
      return
    }
    const list=el('ul')
    for(const r of answers){
      const li=el('li')
      const match=cityRows?.filter(x=>x.host===r.host)
      const label=match?.length?'Maps '+match.map(m=>'#'+m.position).join(', '):cityRows?.length?'No city match':'City results unavailable'
      li.append(el('strong',r.name+(own(r)?' · Your domain':'')),el('div',r.host+' · '+label))
      list.append(li)
    }
    out.append(el('h3',answers.some(own)?'Your domain appears in the pasted list.':'No exact match for your domain in the parsed list.'),list,
      el('p','Compared '+answers.length+' distinct websites in your pasted answer. Only lines with a company and website count. Verify the pairings above. A single answer can vary and doesn’t establish an AI ranking.','fine'),jump())
  }
  $('ai-form').onsubmit=e=>{
    e.preventDefault()
    answers=readAnswer($('ai-answer').value)
    compareAI()
    plan()
  }
  $('ai-answer').oninput=()=>{answers=null;$('ai-output').replaceChildren();plan()}
  $('copy-prompt').onclick=async()=>{
    const prompt=$('ai-prompt').textContent
    try{
      await navigator.clipboard.writeText(prompt)
      if(market&&prompt===$('ai-prompt').textContent)$('copy-status').textContent='Question copied. Paste it into ChatGPT.'
    }catch{$('copy-status').textContent='Select and copy the question above.'}
  }

  function diagram(rows){
    const svg=(type,attributes,text)=>{
      const n=document.createElementNS('http://www.w3.org/2000/svg',type)
      for(const [k,v] of Object.entries(attributes))n.setAttribute(k,v)
      if(text)n.textContent=text
      return n
    }
    const canvas=svg('svg',{viewBox:'0 0 340 264',role:'img','aria-label':'Approximate ZIP locations, north up. All positions are in the list below.'})
    const lat=rows.reduce((s,r)=>s+r.point[0],0)/rows.length
    const xs=rows.map(r=>r.point[1]*Math.cos(lat*Math.PI/180)),ys=rows.map(r=>-r.point[0])
    const scale=Math.min(244/(Math.max(...xs)-Math.min(...xs)||0.0001),174/(Math.max(...ys)-Math.min(...ys)||0.0001))
    const mid=a=>(Math.min(...a)+Math.max(...a))/2
    canvas.append(svg('text',{x:10,y:20,'font-size':15,fill:'#174931'},'↑ N'))
    const used=[]
    rows.forEach((r,i)=>{
      const x=170+(xs[i]-mid(xs))*scale,y=140+(ys[i]-mid(ys))*scale
      const hits=r.rows.filter(own)
      const color=hits.length?'#15543a':'#835004'
      let tx=x,ty=y
      for(let k=1;k<160&&used.some(([a,b])=>Math.abs(tx-a)<84&&Math.abs(ty-b)<54);k++){
        tx=Math.max(44,Math.min(296,x+Math.cos(k*2.4)*Math.sqrt(k)*20))
        ty=Math.max(51,Math.min(235,y+Math.sin(k*2.4)*Math.sqrt(k)*20))
      }
      used.push([tx,ty])
      canvas.append(svg('line',{x1:x,y1:y,x2:tx,y2:ty,stroke:color,'stroke-width':2}),svg('circle',{cx:x,cy:y,r:3,fill:color}),
        svg('rect',{x:tx-39,y:ty-24,width:78,height:48,rx:9,fill:color}),
        svg('text',{x:tx,y:ty-5,'text-anchor':'middle','font-weight':600,'font-size':16,fill:'white'},r.zip),
        svg('text',{x:tx,y:ty+15,'text-anchor':'middle','font-weight':700,'font-size':16,fill:'white'},hits.length?'#'+hits[0].position:'No hit'))
    })
    return canvas
  }
  function draw(){
    const good=usable(),out=$('zip-output')
    out.replaceChildren()
    if(!good.length)return
    const list=el('ol')
    for(const a of good){
      const li=el('li'),rank=places(a.rows)
      const top=a.rows[0]
      li.append(el('strong',a.zip+' · '+(rank||'No domain match')),el('p','Top returned listing at #'+top.position+' was '+top.name+'.'),
        el('span',a.rows.length+' listings · '+new Date(a.at).toLocaleString('en-US',{timeZoneName:'short'}),'fine'))
      list.append(li)
    }
    const box=el('div','','zip-plot')
    box.append(diagram(good),list)
    out.append(el('h3',market.service+' · Domain matched in '+good.filter(a=>places(a.rows)).length+' of '+good.length+' usable ZIP searches'),box,
      el('p','Green shows the first position matching your domain. Amber means no match in the returned listings. Map labels use approximate 2026 U.S. Census ZIP area points. Google Maps searches via Serper include the ZIP in the query. They do not simulate a phone at that address.','fine'))
  }
  function clearZip(){
    job?.abort()
    job=null
    $('zip-run').disabled=false
    areas=[]
    $('zip-output').replaceChildren()
    $('zip-status').textContent=''
  }
  $('zips').oninput=()=>{clearZip();plan()}
  $('zip-form').onsubmit=async e=>{
    e.preventDefault()
    if(job||!market||!scan?.maps)return
    const zips=[...new Set($('zips').value.trim().split(/[,\s]+/).filter(Boolean))]
    const status=$('zip-status')
    clearZip()
    plan()
    if(!zips.length||zips.length>5||zips.some(z=>!/^\d{5}$/.test(z))){
      status.textContent='Enter one to five 5-digit ZIP codes separated by commas.'
      return
    }
    const controller=job=new AbortController()
    $('zip-run').disabled=true
    const errors=[]
    for(const zip of zips){
      status.textContent='Checking '+zip+'…'
      try{
        const res=await fetch('/api/scorecard',{method:'POST',mode:'same-origin',credentials:'omit',redirect:'error',
          headers:{'Content-Type':'application/json'},signal:controller.signal,
          body:JSON.stringify({website:scan.host,token:scan.maps,service:market.service,zip})})
        const data=await res.json()
        if(controller!==job)return
        if(res.ok && data.zip===zip && data.point?.length===2 && data.rows?.length)areas.push(data)
        else if(res.status===429||res.status===403||res.status===503){
          errors.push(res.status===429?'Limit reached. Try remaining ZIPs later.':res.status===403?'Check expired. Run the website scan again.':'Live searches unavailable. Try remaining ZIPs later.')
          break
        }else errors.push(zip+(res.status===400?' has no matching Census ZIP area.':' returned no usable listings.'))
      }catch{if(controller!==job)return;errors.push(zip+' could not be checked.')}
      draw()
    }
    status.textContent=errors.join(' ')||'ZIP searches complete.'
    $('zip-run').disabled=false
    job=null
    plan()
    if(usable().length)$('zip-output').append(jump())
  }

  function clearMarket(){
    clearZip()
    cityRows=answers=market=null
    $('deep-checks').hidden=true
    $('zip-form').reset()
    $('ai-form').reset()
    for(const id of ['zip-check','ai-check'])$(id).open=false
    for(const id of ['ai-output','ai-prompt','copy-status'])$(id).replaceChildren()
    plan()
  }
  function startMarket(service,city,state){
    if(!service||!city||!state)return
    market={service,city,state}
    $('ai-prompt').textContent='Which local companies would you recommend for '+focus()+'? Check current public sources. Give up to five verified choices, one per line in the format Company name | officialdomain.com. Skip any business whose website you cannot confirm.'
    $('deep-checks').hidden=false
    plan()
  }
  function reset(){
    window.suite?.reset()
    scan=null
    clearMarket()
    $('action-plan').hidden=$('booking-check').hidden=true
    for(const id of ['plan-context','plan-steps','booking-facts','booking-test'])$(id).replaceChildren()
  }
  window.scorePlan={reset,clearMarket,startMarket,show(data){scan=data;booking();plan()},cityResults(rows){cityRows=rows;compareAI();plan()}}
})()
