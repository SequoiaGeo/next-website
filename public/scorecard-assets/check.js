(() => {
  'use strict'
  // An evidence check, not a prediction. Resolve conversion blockers before expanding reach.
  const checks = [
    ['Offer', 'Can a stranger tell what you fix and where you work in five seconds?',
     'Open your homepage on a phone. Let someone else read just the first screen. Can they name the service and city?',
     'Put your most important service and service area in the first headline. Test it again with someone outside your team.', 3],
    ['Contact', 'Can a homeowner reach the right person from a phone?',
     'Try your call button and a test booking. Check the number, confirmation and who actually gets the request.',
     'Trace one test call and one clearly labeled form request through to dispatch. Fix the first place either one stalls.', 1],
    ['Search access', 'Has Google indexed your main service page?',
     'In Search Console, inspect the exact address of your service page. Look for confirmation that it is on Google.',
     'Inspect the address in Search Console. Check the chosen canonical page, indexing permissions and internal links before requesting a fresh crawl.', 4],
    ['Service pages', 'Does that page answer the questions a caller asks before booking?',
     'Look for what the visit covers, how pricing works, when you can come out and how to book.',
     'Ask dispatch for the three questions they hear most. Answer them in plain language beside the booking button.', 5],
    ['Field experience', 'Can a homeowner see a recent job like theirs?',
     'Look for a local project with permission to share, a photo, the diagnosis and a clear explanation of the repair.',
     'Document one real job. Show the symptom, what the technician found and how the fix was checked. Get permission and leave out personal details.', 6],
    ['Local listings', 'Do your website and business profiles agree on how to reach you?',
     'Compare Google Maps, your website and your main directory listing. Test any tracking numbers and check hours and service areas.',
     'Call each listed number. Correct routing, hours and coverage wherever a homeowner could get conflicting information.', 2],
    ['Reputation', 'Can buyers find recent reviews about that specific service?',
     'Check your most recent public reviews. Look for a customer who describes the type of job, the experience and the outcome.',
     'Ask customers for honest feedback after completed work. Respond to recent reviews without disclosing private job details.', 7],
    ['Distribution', 'Can a local buyer discover your work away from your website?',
     'Check a supplier directory, neighborhood publication or trade group for a current example or listing that points back to your business.',
     'Share a useful local repair example with one relevant partner and ask them to link to the service page where homeowners can get help.', 8]
  ]
  const labels = ['Yes, I checked', 'No', 'Unsure']
  const $ = id => document.getElementById(id)
  const make = (tag,text) => {const el=document.createElement(tag);el.textContent=text;return el}
  const responses = new Array(checks.length).fill(null)
  let at=0
  function show(focus=true) {
    $('quiz').hidden=false
    $('results').hidden=true
    $('controls').hidden=false
    $('area').textContent=checks[at][0]
    $('counter').textContent='Question '+(at+1)+' of '+checks.length
    document.querySelector('progress').value=at+1
    const group=document.createElement('fieldset'), legend=make('legend',checks[at][1]), tip=make('p',checks[at][2])
    legend.tabIndex=-1
    tip.id='hint'
    group.setAttribute('aria-describedby','hint')
    group.append(legend,tip)
    labels.forEach((answer,i)=>{
      const label=make('label',''),input=document.createElement('input')
      input.type='radio';input.name='choice';input.checked=responses[at]===i
      input.addEventListener('change',()=>{responses[at]=i;$('next').disabled=false})
      label.append(input,make('span',answer));group.append(label)
    })
    $('step').replaceChildren(group)
    $('next').disabled=responses[at]===null
    $('next').textContent=at===7?'See my results ↗':'Next question →'
    $('back').disabled=at===0
    if(focus){legend.focus({preventScroll:true});$('step').scrollIntoView({block:'nearest'})}
  }
  function results(){
    if(responses.includes(null))return
    const count=n=>responses.filter(x=>x===n).length
    $('quiz').hidden=true;$('results').hidden=false
    $('summary').textContent=count(0)+' of 8 checks confirmed'
    $('breakdown').textContent=count(1)+' gaps identified · '+count(2)+' still to verify'
    const ranked=checks.map((x,i)=>({x,status:responses[i]})).filter(o=>o.status!==0)
       .sort((a,b)=>a.status-b.status||a.x[4]-b.x[4])
    $('priorityTitle').textContent=ranked.length?'Where to start':'Your next check'
    $('priorities').replaceChildren()
    if(!ranked.length)$('priorities').append(make('li','Trace a recent inquiry from first contact to the booked job. Repeat this assessment for another service or city.'))
    for(const {x,status} of ranked.slice(0,3)){
      const li=make('li','');li.append(make('strong',(status===1?'Fix ':'Verify ')+x[0].toLowerCase()),make('p',status===1?x[3]:x[2]));$('priorities').append(li)
    }
    $('answers').replaceChildren(...checks.map((x,i)=>{
      const li=make('li',x[0]);li.append(make('b',['Confirmed','Gap','Check'][responses[i]]));return li
    }))
    $('summary').focus({preventScroll:true});window.scrollTo(0,0)
  }
  $('next').onclick=()=>{if(responses[at]!==null){if(at===7)results();else{at++;show()}}}
  $('back').onclick=()=>{if(at){at--;show()}}
  $('edit').onclick=()=>{at=0;show()}
  $('clear').onclick=()=>{responses.fill(null);at=0;$('priorities').replaceChildren();$('answers').replaceChildren();$('summary').textContent=$('breakdown').textContent='';show()}
  $('print').onclick=()=>window.print()
  $('manual').onclick=()=>{
    $('scanner').hidden=true
    $('to-scan').hidden=false
    show()
    window.scrollTo(0,0)
  }
  $('to-scan').onclick=()=>{
    $('quiz').hidden=$('results').hidden=$('to-scan').hidden=true
    $('scanner').hidden=false
    $('site-results').hidden ? $('site').focus() : $('score').focus()
    window.scrollTo(0,0)
  }
})()
