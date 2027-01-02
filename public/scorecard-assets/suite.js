(() => {
  'use strict'
  const $=id=>document.getElementById(id)
  const el=(tag,text='',cls='')=>{const n=document.createElement(tag);n.textContent=text;if(cls)n.className=cls;return n}
  const norm=s=>s.toLowerCase().replace(/^www\./,'')
  const date=d=>new Date(d).toLocaleString('en-US',{month:'short',day:'numeric',year:'numeric',hour:'numeric',minute:'2-digit'})
  const domainMatch=r=>r.host&&norm(r.host)===norm(data.scan.host)
  const rank=rows=>rows?.find(domainMatch)?.position
  const metric=(label,val)=>label+' · '+val
  let data,scope='',lifetime=new AbortController(),areaJob=new AbortController(),mobile,automatic,cells=[],peers=[],stamp,summary,grades,tasks
  const scores=[['Search basics',['heading','title','structured']],['Phone & contact',['call','contact']],['Mobile setup',['mobile']],['Service area',['area']]]
  const coverage=rows=>rows?.length?rank(rows)?'#'+rank(rows)+' of '+rows.length:'No match in '+rows.length:'Unchecked'
  const marketName=()=>data.market?data.market.service+' in '+data.market.city+', '+data.market.state:'Homepage only'
  const good=()=>cells.filter(c=>c.rows?.length)
  const group=()=>good().length?good():data.areas.filter(c=>c.rows?.length)
  const signalNames={call:'tap-to-call link',contact:'contact or booking path',area:'named service area',heading:'main heading',title:'page title',mobile:'mobile viewport',structured:'business markup'}
  async function post(payload,signal,peer=false){
    const response=await fetch('/api/scorecard',{method:'POST',credentials:'omit',mode:'same-origin',redirect:'error',signal,
      headers:{'Content-Type':'application/json',...(peer?{'X-Scorecard-Peer':'1'}:{})},body:JSON.stringify(payload)})
    if(!response.ok)throw Error()
    return await response.json()
  }
  // Only comparable evidence belongs in a denominator. A JS widget or
  // substituted phone number needs a human check, never an automatic failure.
  function pending(k,yes,e) {
    if ((k==='phone'||k==='call') && e?.phoneIssue) return 'Verify number'
    if (yes) return ''
    if ((k==='request'||k==='contact') && e?.candidate) return 'Possible widget'
    if ((k==='market'||k==='area') && e?.nationwide) return 'National coverage, verify locally'
    if ((k==='market'||k==='area') && e?.locator) return 'Check location finder'
    return ''
  }
  function assessment(values,e) {
    const keys=Object.keys(values)
    const waiting=keys.filter(k=>pending(k,values[k],e))
    const known=keys.filter(k=>!waiting.includes(k))
    const count=known.filter(k=>values[k]).length
    const total=known.length
    const label=(total?count+' / '+total:'')+(waiting.length?(total?' · ':'')+waiting.length+' to verify':'')
    return {count,total,waiting,label}
  }
  window.scoreProof={pending,assessment}
  const readinessLabel=scan=>scan.readiness?assessment(scan.readiness,scan.signals?.evidence).label:''
  function facts(){
    const {scan,cityRows}=data, checks=scan.checks
    grades=scores.map(([label,keys])=>[label,checks?assessment(Object.fromEntries(keys.map(k=>[k,checks[k]])),scan.signals?.evidence):null])
    const box=$('grades')
    box.replaceChildren()
    for(const [label,result] of grades){
      const {count,total}=result||{}
      const card=el('div')
      card.append(el('span',label),el('strong',result?.label||'Unavailable'))
      if(total){
        const meter=el('progress')
        meter.max=total;meter.value=count;if(count<total)meter.className='partial';meter.setAttribute('aria-label',label)
        card.append(meter)
      }
      box.append(card)
    }
    const local=group()
    summary=[...grades.map(([label,result])=>metric(label,result?.label||'Unavailable')),
      ...(checks?.indexBlock?['Homepage noindex detected']:[]),metric('Maps domain',coverage(cityRows))]
    if(scan.userSelected)summary.push(metric('Selected guidance',scan.signals.audience==='general'?'General':'Home service company'))
    if(scan.readiness){
      const missing=Object.entries(scan.readiness).filter(([,ok])=>!ok).map(([key])=>key)
      summary.push(metric('Conversion readiness',readinessLabel(scan)+(missing.length?' · Check '+missing.join(', '):' · Test delivery')))
    }
    if(local.length)summary.push(metric('ZIP matches',local.filter(r=>rank(r.rows)).length+' of '+local.length+' checked'))
    if(mobile)summary.push(metric('Mobile Lighthouse',mobile.score+'/100'))
    if(automatic)summary.push(metric(automatic.label,automatic.rows.some(domainMatch)?'Domain matched':'No domain match in '+automatic.rows.length+' choices'))
  }
  function roadmap(){
    const c=data.scan.checks,rows=data.cityRows,r=rank(rows)
    const first=data.steps[0]
    const missing=group().filter(s=>!rank(s.rows)).map(s=>s.zip)
    const peer=peers.find(p=>p.gaps?.length)
    const target=marketName()
    const checks=c?Object.keys(signalNames).filter(k=>!c[k]).map(k=>signalNames[k]):[]
    let lead=c?.indexBlock?'Homepage has a noindex instruction.':!c?'The homepage could not be read.':checks.length?'Homepage checks to verify include '+checks.join(', ')+'.':'Check the next step on a phone, from the first tap to the office response.'
    const priority=first?.querySelector('strong')?.textContent
    let detail=first?.querySelector('p')?.textContent
    const local=missing.length?'No domain match in '+missing.slice(0,5).join(', ')+(missing.length>5?' and '+(missing.length-5)+' other ZIP areas.':'.'):rows?.length?target+' returned '+coverage(rows)+'.':'We need a baseline search for the service you want to grow.'
    let why='A search visit is only useful when the customer can reach the right person.'
    let proof='Trace a labeled test from the website to your office and exclude it from real leads.'
    if(c?.indexBlock){
      why='A noindex directive can keep this page out of search.'
      proof='Inspect the correct canonical URL in Search Console and verify its indexing status after a recrawl.'
    }else if(priority==='Build a review request into job closeout'){
      const counts=rows.filter(r=>r.host&&!domainMatch(r)&&Number.isFinite(r.n)).map(r=>r.n).sort((a,b)=>a-b)
      const median=(counts[Math.floor((counts.length-1)/2)]+counts[Math.floor(counts.length/2)])/2
      lead='Your listing has '+rows.find(domainMatch).n+' reviews. Across '+counts.length+' other listings the median is '+median+' and the range is '+counts[0]+' to '+counts.at(-1)+'.'
      why='Recent feedback can help a customer choose. Review counts alone do not explain position.'
      detail='Ask every customer for honest feedback when work is complete. Send the correct profile link without incentives.'
      proof='Count completed jobs, requests sent and new reviews separately over the next 30 days.'
    }else if(/^Check coverage|^Check the listing|^Show where crews/.test(priority)){
      lead=priority.startsWith('Show')?'We couldn’t confirm the service area.':local
      why='A customer may see a different set of listings across town.'
      proof='Verify the public profile link and recheck the exact same searches. Record how often your domain appears.'
    }else if(priority==='Make the business and service clear'){
      why='Clear page titles, headings and business details help people identify the right shop.'
      proof='Check the published page and re-run the missing homepage checks.'
    }else if(priority==='Verify the phone number'){
      lead='One or more phone links need a routing check.'
      proof='Check the displayed number and dial target against the approved tracking numbers. Verify who answers.'
    }else if(priority==='Test the location finder'){
      lead='We detected a location selector. Local calls and requests may begin after a ZIP or branch selection.'
      proof='Test an in-area ZIP and a nearby ZIP outside your territory. Confirm the right team receives the in-area inquiry.'
    }else if(priority==='Try the possible booking control'){
      lead='The page contains a control that may require JavaScript.'
      proof='Verify the dialog opens, then confirm the office receives a labeled test.'
    }else if(priority==='Check what happens after a request'){
      lead='A contact path appeared in the HTML. Verify whether a customer can choose a time or request a callback.'
    }
    const aim=peer?peer.name+' shows a '+peer.gaps[0]+' that we couldn’t find on your homepage. Verify that gap and test the change on a phone.':
      mobile?.lcp>2500?'Review the largest mobile element, reduce the image or script delay and repeat the lab test.':
      'Check the service and area on your Google profile. Use a real completed job to answer one homeowner question about '+(data.market?target:'your highest-priority service')+'.'
    const ai=automatic?automatic.label+'. '+(automatic.rows.some(domainMatch)?'Your domain appears.':'Your domain does not appear.'):'AI recommendations can change with the question and the source.'
    tasks=[
      ['First 7 days',priority||'Verify the call path',lead,why,detail||'Test the main number and booking path on a phone.',proof],
      ['By day 30','Close one measurable gap',local,'A location mismatch or a missing contact option can take a shop out of consideration.',aim,'Repeat the same search, compare domains and check qualified calls against the previous 30 days.'],
      ['By day 90','Verify which inquiries booked',ai,'Visibility alone cannot tell you which work reached dispatch.','Use AI to compare cited sources for conflicting service details. Confirm corrections with your team and ask callers how they found you.','Match real inquiries to scheduled jobs. Report unmatched calls separately and repeat the same questions.']
    ]
    if(data.scan.signals?.audience==='general'){
      tasks=[
        ['First 7 days',priority,detail,'The right action depends on the site’s purpose.','Verify the finding in the browser and identify the intended visitor action.','Record how often that action is completed before changing the page.'],
        ['By day 30','Check visibility',data.market?local:'No service or city has been selected.','Search results vary by query and location.',data.market?'Verify the relevant listing and compare the pages customers see.':'Choose relevant search terms and verify the intended pages in Search Console.','Repeat the same searches and compare the same pages.'],
        ['By day 90','Review outcomes',ai,'Search visibility and completed actions are different measures.','Compare the same page and traffic source before and after each change.','Count verified outcomes separately from visits and exclude tests.']
      ]
    }
    const out=$('schedule');out.replaceChildren()
    for(const [day,title,...items] of tasks){
      const block=el('div')
      block.append(el('h3',day+' · '+title))
      items.forEach((text,i)=>{const p=el('p');p.append(el('strong',['Finding. ','Why it matters. ','Action. ','Verify. '][i]),text);block.append(p)})
      out.append(block)
    }
    const share=[data.scan.host,marketName(),date(stamp),...summary,...tasks.map(t=>t[0]+' · '+t[1].slice(0,160)),...(peer?[peer.host+' · '+peer.gaps.join(', ')]:[])].join('\n')
    if($('sharing').textContent!==share)$('share').checked=false
    $('sharing').textContent=share
  }
  // Shortlists assembled in a ChatGPT research session with public web search.
  // Keys are exact service/city/state combinations. Never substitute a neighboring market.
  const samples={
    'ac repair in fresno, ca':[['Art’s Air Conditioning','artsairconditioning.com'],['JC Melton Air','jcmeltonair.com'],['JUST AIR','justairfresno.com']],
    'hvac contractor in fresno, ca':[['Apex Air, Heating & Electric','apexgeneralinc.com'],['Art’s Air Conditioning','artsairconditioning.com'],['Purl’s Sheet Metal','purlsheetmetal.com']],
    'plumber in fresno, ca':[['Above All Plumbing Pros','aboveallplumbingpros.com'],['Nelson Plumbing','nelsonplumbing.com'],['Stedman’s Plumbing','stedmansplumbing.com']],
    'ac repair in sacramento, ca':[['Alpha Mechanical','alphamechanicals.com'],['Heald Mechanical','healdmechanical.com'],['Local Pros Air','localprosair.com']],
    'local seo in fresno, ca':[['AMÁRQUEZ','amarquez.agency'],['CS Designs','csdesigns.net'],['Reeves Media','reevesmediaagency.com'],['Sequoia GEO (publisher)','sequoiageo.com'],['Throttle Up Media','throttleupmedia.com']]
  }
  async function loadAI(){
    const {scan,market}=data,signal=areaJob.signal,out=$('ai-auto')
    const sample=samples[marketName().toLowerCase()]
    if(scan.liveAI){
      out.textContent='Checking OpenAI web search for '+marketName()+'…'
      try{
        const res=await post({mode:'ai',website:scan.host,token:scan.maps,...market},signal)
        if(signal.aborted)return
        automatic={label:'OpenAI web search · '+date(res.at),rows:res.rows}
      }catch{if(signal.aborted)return}
    }
    if(!automatic&&sample&&Date.now()<Date.parse('2027-02-01T00:00:00Z')){
      automatic={label:'ChatGPT research sample · Jan 1, 2027 · editor-selected',rows:sample.map(([name,host])=>({name,host}))}
    }
    out.replaceChildren()
    if(!automatic){out.textContent='No automatic AI result is available for this search. Use the ChatGPT comparison below to check a fresh answer.';return}
    out.append(el('h3',automatic.label),el('p',marketName()+' · '+(automatic.rows.some(domainMatch)?'Your domain appears in this sample.':'Your domain didn’t appear in this sample.')))
    const list=el('ul')
    for(const r of automatic.rows){
      const a=el('a',r.host);a.href='https://'+r.host+'/';a.rel='noreferrer';a.target='_blank'
      const li=el('li',r.name+' · ');li.append(a);list.append(li)
    }
    out.append(list,el('p',(automatic.label.startsWith('ChatGPT')?'Sequoia selected these examples from a ChatGPT web research session. ':'Only recommendations with a matching cited domain are shown. ')+'This is one unranked sample. Answers in the ChatGPT app may differ.','fine'))
    refresh()
  }
  $('rival-run').onclick=async()=>{
    const signal=areaJob.signal,out=$('peer-facts'),button=$('rival-run')
    const selected=new Set()
    const rows=data.cityRows.filter(r=>{
      if(!r.host||domainMatch(r)||selected.has(r.host))return false
      selected.add(r.host);return true
    }).slice(0,3)
    const own=data.cityRows.filter(domainMatch)
    peers=[];button.disabled=true;out.textContent='Reading public homepages…'
    for(const r of rows){
      const peer={name:r.name,host:r.host}
      try{
        const result=await post({website:r.host},signal,true)
        if(signal.aborted)return
        if(norm(result.host)!==norm(r.host)||!result.checks)throw Error()
        peer.gaps=Object.keys(signalNames).filter(k=>result.checks[k]&&!data.scan.checks[k]).map(k=>signalNames[k])
        const difference=own.length===1&&Number.isFinite(own[0].n)&&Number.isFinite(r.n)?r.n-own[0].n:null
        peer.line=(peer.gaps.length?'Detected on their homepage only · '+peer.gaps.join(', ')+'.':'No extra homepage signals detected.')+
          (difference!==null?' Maps shows '+Math.abs(difference)+(difference>=0?' more':' fewer')+' reviews than your listing.':'')
      }catch{if(signal.aborted)return;peer.line='Couldn’t verify this homepage. No comparison scored.'}
      peers.push(peer)
    }
    button.disabled=false;out.replaceChildren()
    for(const p of peers)out.append(el('h4',p.name+' · '+p.host),el('p',p.line))
    out.append(el('p','Compared the first three distinct competing domains available in Maps. These differences do not establish why a business ranks.','fine'))
    refresh()
  }

  function plot(){
    const out=$('grid-out'),list=el('div','','cells')
    const start=cells[0].point
    for(const cell of cells){
      const hit=rank(cell.rows)
      const part=el('div','',hit?'hit':cell.rows?.length?'miss':'unknown')
      const [lat,lng]=cell.point
      const direction=cell.zip===cells[0].zip?'Center':['E','NE','N','NW','W','SW','S','SE'][(Math.round(Math.atan2(lat-start[0],(lng-start[1])*Math.cos(start[0]*Math.PI/180))*4/Math.PI)+8)%8]
      part.append(el('b',cell.zip),el('strong',hit?'#'+hit:cell.rows?.length?'No match':'Unknown'),
        el('span',direction==='Center'?direction:cell.miles.toFixed(1)+' mi '+direction))
      list.append(part)
    }
    out.replaceChildren(el('h4','Nearest first · distance from the center ZIP'),list,
      el('p','Each tile represents a separate ZIP query. No match means your domain was absent in up to ten listings. Unknown results are excluded.','fine'))
    const svg=(name,attrs)=>{
      const n=document.createElementNS('http://www.w3.org/2000/svg',name)
      Object.entries(attrs).forEach(([k,v])=>n.setAttribute(k,v));return n
    }
    const map=svg('svg',{viewBox:'0 0 340 264',role:'img','aria-label':'ZIP locations, north up. Distances and results follow.'})
    const factor=112/Math.max(1,...cells.map(c=>c.miles))
    for(const r of [36,74,112])map.append(svg('circle',{cx:170,cy:132,r,stroke:'#becdc4',fill:'none'}))
    const north=svg('text',{x:15,y:25,fill:'#123d2d'});north.textContent='N ↑';map.append(north)
    for(const cell of cells.slice().reverse()){
      const x=170+factor*69*(cell.point[1]-start[1])*Math.cos(start[0]*Math.PI/180)
      const y=132-factor*69*(cell.point[0]-start[0])
      const dot=svg('circle',{cx:x,cy:y,r:6,stroke:'white',fill:rank(cell.rows)?'#136444':cell.rows?.length?'#995c00':'#686e71'})
      const t=svg('title',{});t.textContent=metric(cell.zip,coverage(cell.rows));dot.append(t);map.append(dot)
    }
    out.prepend(map)
  }
  $('grid-form').onsubmit=async e=>{
    e.preventDefault()
    const signal=areaJob.signal,zip=$('center').value
    const button=$('grid-go'),status=$('grid-status')
    if(button.disabled)return
    cells=[];button.disabled=$('center').disabled=true;$('grid-out').replaceChildren();refresh()
    try{
      for(let batch=0;batch<5;batch++){
        status.textContent='Checking areas near '+zip+' · '+cells.length+' checked…'
        const result=await post({website:data.scan.host,token:data.scan.maps,service:data.market.service,zip,mode:'grid',batch},signal)
        if(signal.aborted)return
        cells.push(...result.cells)
        if(!result.cells.length)break
        plot()
        if(cells.length>=result.total||!result.cells.some(c=>c.rows?.length))break
      }
    }catch{if(signal.aborted)return}
    if(signal.aborted)return
    button.disabled=$('center').disabled=false
    status.textContent=good().length?metric(zip,good().filter(c=>rank(c.rows)).length+' domain matches in '+good().length+' usable searches. '+(cells.length-good().length)+' unknown. '+date(good()[0].at||stamp)):'No usable results. Verify the center ZIP or try again later.'
    refresh()
  }
  $('center').oninput=()=>{cells=[];$('grid-out').replaceChildren();$('grid-status').textContent='';refresh()}
  $('mobile-test').onclick=async()=>{
    const signal=lifetime.signal,button=$('mobile-test'),state=$('mobile-state')
    if(!state.dataset.prior)state.dataset.prior=state.textContent
    button.disabled=true;state.textContent='Waiting for Google’s mobile lab test…'
    try{
      const r=await post({mode:'mobile',website:data.scan.host,token:data.scan.maps},signal)
      if(signal.aborted)return
      if(!Number.isFinite(r.score))throw Error()
      mobile=r
      state.textContent=['Lighthouse mobile '+r.score+'/100',r.lcp!=null?'Largest Contentful Paint '+(r.lcp/1000).toFixed(2)+' s':'',r.cls!=null?'Layout shift '+r.cls.toFixed(3):'',r.tbt!=null?'Blocking time '+Math.round(r.tbt)+' ms':'',date(r.at)].filter(Boolean).join(' · ')
      state.dataset.prior=state.textContent
      refresh()
    }catch{if(!signal.aborted)state.textContent=(state.dataset.prior||'')+' Mobile test unavailable. Use the Google link to run it directly.'}
    finally{if(!signal.aborted)button.disabled=false}
  }
  const storeKey=()=> 'sequoia.check.v1:'+norm(data.scan.host)
  const history=()=>{const list=JSON.parse(localStorage.getItem(storeKey())||'[]');return Array.isArray(list)?list:[]}
  function trend(){
    const out=$('trend')
    out.replaceChildren()
    try{
      const rows=history().filter(r=>r.scope===scope)
      if(!rows.length)return
      out.append(el('h3','Saved on this device · '+marketName()))
      const list=el('ul')
      for(const r of rows.slice(-6).reverse())list.append(el('li',date(r.stamp)+' · '+r.grade+(r.version!==4?' (earlier rules)':'')+(r.ready?' · Readiness '+r.ready:'')+' · Maps '+r.rank+(r.mobile!=null?' · Mobile '+r.mobile+'/100':'')))
      out.append(list)
      const prev=rows.filter(r=>r.version===4&&r.stamp!==stamp&&r.grade!=='Unavailable').at(-1)
      if(prev&&data.scan.checks){
        const before=new Set(prev.found)
        const changed=Object.keys(signalNames).filter(k=>!prev.pending?.includes(k)&&!pending(k,data.scan.checks[k],data.scan.signals?.evidence)&&before.has(k)!==data.scan.checks[k])
        out.append(el('p',changed.length?'Changed since the previous saved check · '+changed.map(k=>signalNames[k]+(data.scan.checks[k]?' now detected':' no longer detected')).join(', '):'No changes confirmed among comparable checks.'))
      }
    }catch{$('history-status').textContent='Device storage unavailable. Save a PDF instead.'}
  }
  $('record').onclick=()=>{
    try{
      const keys=Object.keys(signalNames)
      const result=assessment(Object.fromEntries(keys.map(k=>[k,data.scan.checks?.[k]])),data.scan.signals?.evidence)
      const found=keys.filter(k=>data.scan.checks?.[k]&&!result.waiting.includes(k))
      const grade=data.scan.checks?result.label+' signals':'Unavailable'
      const rows=history().filter(r=>r.scope!==scope||r.stamp!==stamp)
      rows.push({scope,stamp,grade,found,version:4,pending:result.waiting,ready:readinessLabel(data.scan),rank:coverage(data.cityRows),mobile:mobile?.score})
      localStorage.setItem(storeKey(),JSON.stringify(rows.slice(-50)))
      $('history-status').textContent='Saved on this device. We keep the last 50 checks per website.'
      trend()
    }catch{$('history-status').textContent='Could not save to this browser.'}
  }
  $('forget').onclick=()=>{
    try{localStorage.removeItem(storeKey());$('history-status').textContent='Cleared this website’s history on this device.';trend()}
    catch{$('history-status').textContent='Could not clear storage.'}
  }
  $('review-form').onsubmit=async e=>{
    e.preventDefault()
    const signal=lifetime.signal,button=$('send-report'),status=$('review-status')
    if(button.disabled||!$('share').checked)return
    button.disabled=true;status.textContent='Sending your request…'
    // Same-page requests only, after consent. Never transmit a full URL, unknown host or query.
    let referral
    try{
      const fromHome=window.sequoiaReportOrigin
      const h=fromHome&&fromHome.scanId===data.scan.scanId?fromHome.referral:new URL(document.referrer).hostname.toLowerCase().replace(/^www\./,'')
      const known=['google.com','chatgpt.com','chat.openai.com','gemini.google.com','perplexity.ai','claude.ai','copilot.microsoft.com','grok.com']
      if(known.includes(h))referral=h
    }catch{}
    const body={referral,name:$('owner').value.trim(),email:$('reply').value.trim(),website:$('trap').value,reviewConsent:true,
      businessWebsite:data.scan.host,scanId:data.scan.scanId,source:'scorecard_review',message:$('sharing').textContent,
      snapshotTrade:data.market?.service||'',snapshotServiceArea:data.market?data.market.city+', '+data.market.state:''}
    try{
      const res=await fetch('/api/contact',{method:'POST',mode:'same-origin',credentials:'omit',redirect:'error',signal,
        headers:{'Content-Type':'application/json'},body:JSON.stringify(body)})
      const result=await res.json()
      if(signal.aborted)return
      if(!res.ok||!result.success||!result.captured)throw Error()
      $('review-form').reset();$('review-form').hidden=true
      status.textContent='Request received. We’ll follow up by email. You can also choose a time now.'
      $('schedule-link').hidden=false
    }catch{if(!signal.aborted){button.disabled=false;status.textContent='We couldn’t confirm your request. Check your details or contact us directly.';$('schedule-link').hidden=false}}
  }
  function paper(){
    if(!data?.scan.checks)return
    const out=$('paper')
    out.replaceChildren()
    const page=title=>{
      const sheet=el('div','','sheet')
      sheet.append(el('div','SEQUOIA GEO     /     SEQUOIA SCORECARD','letterhead'),el('h2',title),
        el('p',[data.scan.host,marketName(),date(stamp)].join(' · ')))
      out.append(sheet)
      return sheet
    }
    const a=page('Visibility and customer access')
    if($('scan-note').textContent)a.append(el('p',$('scan-note').textContent))
    for(const s of summary)a.append(el('div',s,'line'))
    if(data.scan.checks){
      a.append(el('h3','What we checked'))
      for(const k of Object.keys(signalNames))a.append(el('div',metric(signalNames[k],data.scan.checks[k]?'Detected':'Review'),'line'))
    }
    a.append(el('p',$('server-speed').textContent),el('p',mobile||$('mobile-state').textContent.startsWith('Archived')?$('mobile-state').textContent:'Mobile lab score unavailable.'),
      el('p','Checks use the initial homepage HTML. Domain matches describe the returned listings. Neither proves that a customer called or booked.'))
    const b=page('Your action plan')
    b.append($('schedule').cloneNode(true))
    b.lastChild.removeAttribute('id')
    b.append(el('p','Review your findings with Aaron Husak · www.sequoiageo.com/contact#book'))
    if(data.cityRows?.length||peers.length||group().length||automatic){
      const c=page('Local search evidence')
      for(const r of data.cityRows||[])c.append(el('div','#'+r.position+' · '+r.name+' · '+(r.host||'No domain')+' · '+(r.n??'Unknown')+' reviews','line'))
      for(const p of peers)c.append(el('p',p.name+' · '+p.line))
      if(automatic)c.append(el('p',automatic.label+' · '+automatic.rows.map(r=>r.host).join(', ')+'. One unranked research sample. Editorial inclusion does not establish an independent recommendation.'))
      if(group().length)c.append(el('p','ZIP domain matches · '+group().map(x=>x.zip+' '+(rank(x.rows)?'#'+rank(x.rows):'no match')).join(', ')+'. Unavailable searches excluded.'))
    }
  }
  window.addEventListener('beforeprint',paper)
  window.addEventListener('afterprint',()=>$('paper').replaceChildren())
  function refresh(){if(data?.scan.checks){facts();roadmap();trend()}}
  function clearArea(){
    areaJob.abort();areaJob=new AbortController()
    cells=[];peers=[];automatic=null
    for(const id of ['grid-out','grid-status','peer-facts','ai-auto','history-status'])$(id).replaceChildren()
    $('rivals').hidden=true;$('grid-form').reset()
    $('rival-run').disabled=$('center').disabled=$('grid-go').disabled=false
  }
  function reset(){
    lifetime.abort();lifetime=new AbortController();clearArea()
    data=null;mobile=null;scope='';stamp=null
    $('review-form').reset();$('review-form').hidden=false;$('schedule-link').hidden=true
    $('review-status').textContent='';$('send-report').disabled=false
    $('mobile-state').textContent='';delete $('mobile-state').dataset.prior;$('mobile-test').disabled=false
    $('mobile').open=$('roadmap').open=false
    for(const id of ['trend','paper','grades','schedule','sharing','server-speed','mobile-hints'])$(id).replaceChildren()
  }
  window.suite={reset,update(next){
    data=next
    const key=marketName().toLowerCase()
    if(!stamp){
      stamp=data.scan.speed?.at||new Date().toISOString()
      const {host,speed,checks,maps}=data.scan
      $('psi').href='https://pagespeed.web.dev/analysis?url='+encodeURIComponent('https://'+host+(data.scan.localePath||'/'))
      $('mobile-test').hidden=!maps
      if(norm(host)==='sequoiageo.com'&&Date.now()<Date.parse('2027-01-08T00:00:00Z')){
        $('mobile-state').textContent='Archived Lighthouse mobile lab test, Jan 1, 2027 · 86/100 · Largest Contentful Paint 1.30 s · Layout shift 0 · Blocking time 560 ms. Run a new test to compare.'
      }
      $('server-speed').textContent=speed?'Our server fetched '+Math.round(speed.bytes/1024)+' KB of homepage HTML in '+speed.elapsedMs+' ms, including network time. Images, scripts and rendering are excluded.':'HTML timing unavailable.'
      $('mobile-hints').textContent=checks?'Mobile viewport '+(checks.mobile?'detected':'missing')+' · Tap to call '+(checks.call?'detected':'missing')+'. Check on a phone to verify usability.':'Mobile setup could not be verified.'
    }
    if(key!==scope){
      clearArea();scope=key
      if(data.market)loadAI()
    }
    $('rivals').hidden=!data.scan.checks||!data.cityRows?.some(r=>r.host&&!domainMatch(r))
    refresh()
  }}
})()
