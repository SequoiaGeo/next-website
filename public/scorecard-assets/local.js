(() => {
  'use strict'
  const byId = id => document.getElementById(id)
  const el = (tag, text='', css='') => {
    const node=document.createElement(tag)
    node.textContent=text
    if(css)node.className=css
    return node
  }
  const clean = s=>s.toLowerCase().replace(/^www\./,'')
  const number = v=>v.toLocaleString('en-US')
  const date = value=>new Date(value+'T00:00:00Z').toLocaleDateString('en-US',{year:'numeric',month:'short',day:'numeric',timeZone:'UTC'})
  const stars = row=>row?.n ? row.stars.toFixed(1)+' / 5 · '+number(row.n)+' reviews':'Unconfirmed'
  const markets = window.sequoiaMarkets || []
  const picker=byId('market'), body=byId('market-body')
  let current, checklist, controller
  const owner = (row)=>row.host===clean(current.host)
  const profile = row=>{
    if(!row.id) return el('span',row.name)
    const a=el('a',row.name)
    const url=new URL('https://www.google.com/maps/search/')
    url.search=new URLSearchParams({api:'1',query:row.name,query_place_id:row.id}).toString()
    a.href=url.href
    a.target='_blank'
    a.rel='noopener noreferrer'
    return a
  }
  function table(columns,rows,caption){
    const table=el('table')
    table.append(el('caption',caption))
    const head=table.createTHead().insertRow()
    for(const name of columns){
      const th=el('th',name)
      th.scope='col'
      head.append(th)
    }
    const section=table.createTBody()
    for(const cells of rows){
      const tr=section.insertRow()
      for(const [i,item] of cells.entries()){
        const cell=el(i?'td':'th')
        if(!i)cell.scope='row'
        cell.append(item)
        tr.append(cell)
      }
    }
    return table
  }
  const linkStatus=signals=>signals?.googleLink?'Google Maps or review link found':'No Google link detected in the initial HTML'
  const siteReview=signals=>signals?.rating ? signals.rating.stars+' / 5 ('+number(signals.rating.count)+' ratings or reviews)' : 'Not detected'
  function facts(entries){
    const list=el('dl','','facts')
    for(const [label,value] of entries){
      const box=el('div'),dd=el('dd')
      dd.append(value)
      box.append(el('dt',label),dd)
      list.append(box)
    }
    return list
  }
  function renderMarket(){
    const panel=markets.find(s=>s.term===picker.value)
    body.replaceChildren()
    if(!panel){
      if(!current.checks||current.maps){body.append(el('p','Choose a search above to view the three listings recorded on that date.','fine'));return}
      if(current.maps){
        body.append(el('p','Select a past search to see the three map listings we recorded on that date.','fine'))
        return
      }
      body.append(el('p','No automatic match for this domain in our dated local searches. Select a relevant search above or compare a competitor website below.'),
        facts([['Homepage links',linkStatus(current.signals)],['Website-reported rating',siteReview(current.signals)],['Google position','Unconfirmed']]),
        el('p','A website link or self-reported rating cannot verify a Google Business Profile. No ranking or Google review count has been assigned.','fine'))
      return
    }
    const rows=panel.rows, i=rows.findIndex(owner), mine=rows[i]
    const another=markets.flatMap(m=>m.rows).find(r=>owner(r)&&r.id)
    const competing=rows.filter(row=>!owner(row)&&row.n)
    const listing=mine?.id ? profile(mine) : mine?'Domain matched. Branch unconfirmed.':'No domain match'
    const rank=mine?'#'+(i+1)+' of '+rows.length:'Unconfirmed'
    const label=el('p','','market-caption')
    label.append(el('strong','“'+panel.term+'”'), ' · '+date(panel.day)+' UTC')
    body.append(label,facts([['Google Business Profile',listing],['Local pack position',rank],['Google reviews',stars(mine)]]))
    if(!mine){
      body.append(el('p','Your domain did not appear in these three listings. This does not establish a rank outside the sample or rule out another listing.'))
    }
    if(mine?.n && competing.length>=2){
      const mean=competing.reduce((n,row)=>n+row.n,0)/competing.length
      const diff=mine.n-mean
      body.append(el('p','Your listing has '+number(mine.n)+' reviews. The other '+competing.length+' listings average '+number(mean)+'. '+(diff===0?'Your count matches that average.':'That’s '+number(Math.abs(diff))+(diff<0?' fewer':' more')+' than their average.')+' Review count alone does not explain placement.'))
    }else if(mine?.n && competing.length===1){
      const peer=competing[0]
      body.append(el('p','Your listing has '+number(mine.n)+' reviews. '+peer.name+' has '+number(peer.n)+'. Only one other count was confirmed, so we left out the market average.'))
    }else if(mine){
      body.append(el('p','We could not confirm enough individual profiles to calculate a fair review comparison. Unconfirmed counts are excluded.'))
    }
    const lines=rows.map((r,index)=>{
      const identity=el('span')
      identity.append(profile(r))
      if(owner(r))identity.append(el('small','Your domain'))
      return [identity,'#'+(index+1),stars(r)]
    })
    const comparison=table(['Listing','Place','Google reviews'],lines,'Who appeared in the local results')
    if(i>=0) comparison.tBodies[0].rows[i].classList.add('own')
    body.append(comparison)
    if(another && !mine)body.append(el('p','Another available search matches your domain. Choose a search marked “Your domain” above to see it.','fine'))
    if(!current.checks||current.signals?.audience==='general')return
    const guidance=el('p','','guidance')
    guidance.append(el('strong','Aaron’s field check. '),mine?
      'Call the number on your Google listing from a mobile phone. Ask for the service in this search and check whether your team can book that job in that city.':
      'Check which location your Google listing links to, then confirm the page describes this service in this city before you spend more on ads.')
    body.append(guidance,el('p','Source: Ubersuggest US Google results for this exact search. Place is the order within the three map listings. Ratings and counts were checked separately on '+date(panel.profiles)+' UTC. Profile links open Google Maps. Results vary by searcher, time and location.','fine'))
  }

  let mapsTask
  const live=byId('maps-result'),status=byId('maps-status'),run=byId('maps-run')
  function clearMaps(){
    window.scorePlan.clearMarket()
    mapsTask?.abort()
    mapsTask=null
    run.disabled=false
    live.replaceChildren()
    status.textContent=''
  }
  function liveReviews(row){
    const score=row.stars===null?'Rating unavailable':row.stars.toFixed(1)+' / 5'
    return score+' · '+(row.n===null?'Count unavailable':number(row.n)+(row.n===1?' review':' reviews'))
  }
  function renderMaps({at,term,rows}){
    const matches=rows.filter(owner)
    status.textContent=term+' · '+new Date(at).toLocaleString('en-US',{timeZoneName:'short'})
    if(!rows.length){
      live.append(el('p','No usable listings returned. Check the spelling and service. We couldn’t determine your position.'))
      return
    }
    const lead=matches.length?'Your website matched '+matches.map(r=>'#'+r.position).join(', ')+'.':
      'No website match among the '+rows.length+' listings returned. A missing link or a different domain can hide a match.'
    live.append(el('h3',lead))
    if(matches.length>1)live.append(el('p','Several locations link to this domain. Check each listing before comparing branches.'))
    const peers=rows.filter(r=>!owner(r)&&r.host&&r.n!==null)
    if(matches.length===1 && matches[0].n!==null && peers.length>=2){
      const mean=peers.reduce((sum,r)=>sum+r.n,0)/peers.length
      live.append(el('p','Your review count is '+number(matches[0].n)+'. The '+peers.length+' other listings with a different website and a known count average '+number(Math.round(mean))+' reviews.'))
    }
    const comparison=table(['Google listing','Place','Reviews'],rows.map(r=>{
      const label=el('span')
      label.append(profile(r))
      if(owner(r))label.append(el('small','Your domain'))
      return [label,'#'+r.position,liveReviews(r)]
    }),'Google Maps results')
    rows.forEach((r,i)=>{if(owner(r))comparison.tBodies[0].rows[i].classList.add('own')})
    const advice=el('p','','guidance')
    advice.append(el('strong','Aaron’s field check. '),matches.length?
      'Open the listing on a phone. Can a homeowner reach the team that books this service in this city?':
      'Open your Google Business Profile. Check the website address and make sure the linked page names this service and the area you cover.')
    if(current.checks&&current.signals?.audience!=='general')live.append(advice)
    live.append(comparison,el('p','Source: Google Maps via Serper. Positions reflect this search only. Results vary by location and time. We match the website domain, which can be shared by several branches.','fine'))
  }
  byId('maps-form').oninput=clearMaps
  byId('maps-form').onsubmit=async e=>{
    e.preventDefault()
    if(!current?.maps||mapsTask)return
    clearMaps()
    const job=mapsTask=new AbortController()
    window.scorePlan.startMarket(byId('service').value,byId('city').value.trim(),byId('state').value)
    const timeout=setTimeout(()=>job.abort(),12000)
    run.disabled=true
    status.textContent='Checking Google Maps…'
    try{
      const response=await fetch('/api/scorecard',{method:'POST',mode:'same-origin',credentials:'omit',redirect:'error',
        headers:{'Content-Type':'application/json'}, signal:job.signal,
        body:JSON.stringify({website:current.host,token:current.maps,service:byId('service').value,city:byId('city').value,state:byId('state').value})})
      const data=await response.json()
      if(job!==mapsTask)return
      if(response.ok){renderMaps(data);window.scorePlan.cityResults(data.rows)}
      else status.textContent=({400:'Enter a city name without a street or ZIP code.',403:'This check expired. Run the website check again.',429:'Search limit reached. Try again later or use the archive below.'})[response.status]||'Live results unavailable. The dated searches below are still available.'
    }catch{if(job===mapsTask)status.textContent='We couldn’t check Maps. Try again later or use the archive below.'}
    finally{
      clearTimeout(timeout)
      if(job===mapsTask){mapsTask=null;run.disabled=false}
    }
  }
  function show(data,checks){
    reset()
    current=data
    window.scorePlan.show(data)
    byId('maps').hidden=!data.maps
    checklist=checks
    // Put relevant archives first, but let visitors choose a dated sample.
    const matches=markets.filter(m=>m.rows.some(owner)).sort((a,b)=>b.day.localeCompare(a.day))
    picker.replaceChildren(new Option('Select a search',''))
    for(const m of [...matches,...markets.filter(x=>!matches.includes(x))]){
      picker.add(new Option(m.term+(matches.includes(m)?' · Your domain':''),m.term))
    }
    picker.value=''
    renderMarket()
    byId('local').hidden=false
  }
  function reset(){
    window.scorePlan.reset()
    clearMaps()
    byId('maps-form').reset()
    byId('maps').hidden=true
    controller?.abort()
    controller=null
    current=null
    byId('local').hidden=true
    byId('compare').open=false
    byId('peer').value=''
    byId('peer-run').disabled=false
    byId('peer-result').replaceChildren()
    body.replaceChildren()
    picker.replaceChildren()
  }
  picker.onchange=renderMarket
  byId('peer-form').onsubmit=async e=>{
    e.preventDefault()
    if(!current || controller)return
    const output=byId('peer-result')
    const raw=byId('peer').value.trim()
    let host
    try{
      host=window.scoreInput.parseSite(raw).host
      if(clean(host)===clean(current.host))throw Error('Enter a different public website.')
    }catch(error){output.textContent=error.message;return}
    output.textContent='Checking the second homepage…'
    const job=controller=new AbortController()
    const timeout=setTimeout(()=>job.abort(),13500)
    byId('peer-run').disabled=true
    try{
      const r=await fetch('/api/scorecard',{method:'POST',mode:'same-origin',credentials:'omit',redirect:'error',
        headers:{'Content-Type':'application/json','X-Scorecard-Peer':'1'},body:JSON.stringify({website:host}),signal:job.signal})
      const peer=await r.json()
      if(job!==controller)return
      if(!r.ok){output.textContent=r.status===400?'Use the main domain or www.':r.status===429?'Check limit reached. Retry later.':window.scoreInput.explain(peer);return}
      if(clean(peer.host)===clean(current.host)){output.textContent='That domain redirects to your own website. Choose another site.';return}
      if(!checklist.every(([key])=>typeof peer.checks?.[key]==='boolean'))throw Error()
      const lines=checklist.map(([key,label])=>[label,...[current,peer].map(d=>d.checks[key]?'Found':'Not detected')])
      lines.push(['Google link',...[current,peer].map(d=>d.signals?.googleLink?'Found':'Not detected')])
      lines.push(['Website rating',...[current,peer].map(d=>siteReview(d.signals))])
      output.replaceChildren(table(['Check',clean(current.host),clean(peer.host)],lines,'Homepage comparison'),
        el('p','Website ratings come from each site’s own business markup. They may differ from Google reviews.','fine'))
    }catch{if(job===controller)output.textContent='We couldn’t read that site. Please check the domain or try again later.'}
    finally{
      clearTimeout(timeout)
      if(job===controller){controller=null;byId('peer-run').disabled=false}
    }
  }
  byId('coverage-list').replaceChildren(...markets.map(m=>el('li',m.term)))
  window.sequoiaLocal={show,reset}
})()
