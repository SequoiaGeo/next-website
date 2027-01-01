(() => {
  'use strict'
  const $ = id => document.getElementById(id)
  const make = (tag, text) => { const el = document.createElement(tag); el.textContent = text; return el }
  const checks = [
    ['call','Tap-to-call link','Make the phone number tappable','Add a phone link near the top of the mobile homepage. Tap it on a phone and confirm it reaches dispatch.'],
    ['contact','Contact or booking path','Give visitors a way to request service','Link to contact or booking from the first screen. Test a request from a phone and verify the confirmation.'],
    ['area','Service area wording or data','Tell homeowners where you work','Name your main city near the service you provide. Link to a list of the communities you actually serve.'],
    ['heading','Main heading (H1)','State your main service in a heading','Use a descriptive H1 so visitors can tell what you fix before they scroll.'],
    ['mobile','Mobile viewport setting','Check the mobile layout','Set the viewport to device width. Confirm the phone number and service button fit on a narrow screen.'],
    ['title','Page title','Give the page a clear title','Include your primary service, city and business name in the homepage title.'],
    ['structured','Business data (JSON-LD)','Describe your business to search engines','Add business markup matching the name, website and phone number on your public profiles.']
  ]
  function render({host, checks: flags, signals, maps,liveAI,speed}) {
    if (!host || !checks.every(([key]) => typeof flags?.[key] === 'boolean')) throw Error()
    const missing = checks.filter(([key]) => !flags[key])
    $('site-name').textContent = host
    $('score').textContent = (checks.length - missing.length) + ' of 7 homepage signals found'
    $('warning').hidden = !flags.indexBlock
    $('signals').replaceChildren(...checks.map(([key,label]) => {
      const li = make('li',label), status = make('b', flags[key] ? 'Found' : 'Check')
      if (!flags[key]) status.className='review'
      li.append(status)
      return li
    }))
    $('next-title').textContent = missing.length ? 'What to check first' : 'Now test the customer experience'
    const next = missing.length ? missing.slice(0,3).map(row => row.slice(2)) : [
      ['Test your phone number','Tap the number on a phone. Confirm who answers and whether they can schedule a job.'],
      ['Follow a booking request','Send a labeled test and confirm it reaches the person who schedules work. Exclude it from lead counts.'],
      ['Check your service area','Ask someone outside your team to name your service and city after five seconds on the homepage.']
    ]
    $('fixes').replaceChildren(...next.map(([title,detail]) => {
      const li = make('li','')
      li.append(make('strong',title),make('p',detail))
      return li
    }))
    $('home-evidence').hidden=false
    $('compare').hidden=false
    window.sequoiaLocal?.show({host,checks:flags,signals,maps,liveAI,speed},checks)
    display()
  }
  function display(){
    $('scan-start').hidden = true
    $('site-results').hidden = false
    $('score').focus({preventScroll:true})
    window.scrollTo(0,0)
  }
  const invalid = 'Enter a public business domain like yourcompany.com or www.yourcompany.com.'
  const failed = 'We couldn’t read that homepage. Check the address or use the eight questions below. No score was assigned.'
  $('scan').onsubmit = async event => {
    event.preventDefault()
    if ($('run').disabled) return
    const raw = $('site').value.trim()
    let website
    try {
      if (!raw || /[\s\\]/.test(raw)) throw Error()
      const url = new URL(/^https?:\/\//i.test(raw) ? raw : 'https://' + raw)
      if (url.port || url.password || url.username || !url.hostname.includes('.')) throw Error()
      website = url.hostname
    } catch { $('scan-status').textContent = invalid; return }
    $('run').disabled = $('manual').disabled = $('site').disabled = true
    $('scan-status').textContent = 'Checking your public homepage…'
    const controller = new AbortController()
    const timer = setTimeout(() => controller.abort(), 13500)
    try {
      const response = await fetch('/api/scorecard',{method:'POST',mode:'same-origin',credentials:'omit',redirect:'error',
        headers:{'Content-Type':'application/json'}, body:JSON.stringify({website}),signal:controller.signal})
      if (!response.ok) {
        const maps=response.status===422?(await response.json()).maps:null
        if (response.status===422 && window.sequoiaLocal && (maps||window.sequoiaMarkets.some(m=>m.rows.some(r=>r.host===website.replace(/^www\./,''))))) {
          $('site-name').textContent=website
          $('score').textContent='Local results only'
          $('warning').textContent='We couldn’t read your homepage. No website score was assigned.'
          $('warning').hidden=false
          $('home-evidence').hidden=$('compare').hidden=true
          window.sequoiaLocal.show({host:website,maps},checks)
          $('scan-status').textContent=''
          display()
          return
        }
        $('scan-status').textContent = response.status===400 ? invalid : response.status===429 ?
          'Too many checks. Please wait a minute and try again.' : failed
        return
      }
      render(await response.json())
      $('scan-status').textContent = ''
    } catch { $('scan-status').textContent = failed }
    finally {
      clearTimeout(timer)
      $('run').disabled = $('manual').disabled = $('site').disabled = false
    }
  }
  $('save').onclick = () => window.print()
  $('again').onclick = () => {
    window.sequoiaLocal?.reset()
    $('warning').textContent='We found a noindex instruction. Check whether this homepage should appear in search before you remove it.'
    $('site-results').hidden = true
    $('scan-start').hidden = false
    $('site-name').textContent = $('score').textContent = $('site').value = ''
    $('signals').replaceChildren()
    $('fixes').replaceChildren()
    $('site').focus()
    window.scrollTo(0,0)
  }
})()
