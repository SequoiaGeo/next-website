(() => {
  'use strict'
  // Only the public scanner runs here. Reuse its checks and action plan, never a client account.
  const $ = id => document.getElementById(id)
  const make = (tag, cls, text) => {
    const node = document.createElement(tag)
    if (cls) node.className = cls
    if (text) node.textContent = text
    return node
  }
  const inline = document.body.classList.contains('inline-report') && parent !== window
  const send = (kind, props={}) => {
    if (inline) parent.postMessage({kind,...props}, location.origin)
  }
  const menu = $('site-menu')
  if (!inline && menu) {
    const isOpen = () => menu.getAttribute('aria-expanded') === 'true'
    const close = () => menu.setAttribute('aria-expanded', 'false')
    menu.addEventListener('click', () => menu.setAttribute('aria-expanded', String(!isOpen())))
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && isOpen()) {
        close()
        menu.focus()
      }
    })
    document.addEventListener('click', event => {
      if (isOpen() && !menu.contains(event.target)) close()
    })
    document.addEventListener('focusin', event => {
      if (isOpen() && !event.target.closest('.site-header')) close()
    })
  }
  const root = $('site-results')
  const sidebar = make('nav','desk-side')
  sidebar.setAttribute('aria-label','Scorecard views')
  const label = make('div','desk-brand','Sequoia Scorecard')
  const main = make('div','desk-main')
  const heading = make('div','desk-heading')
  const text = make('div')
  const kicker = make('div','desk-label','Search overview')
  text.append(kicker,$('score'))
  const restart = make('button','desk-restart','New check')
  restart.type='button'
  restart.onclick=()=>inline?send('scorecard-restart'):$('again').click()
  heading.append(text,restart)
  main.append(heading,$('warning'),$('scan-note'),$('scan-recovery'))
  const overview = make('div','desk-overview')
  const diagnosis=make('div','desk-box')
  const list=make('ul','desk-list')
  const todo=make('div','desk-box')
  const tasks=make('div','desk-tasks')
  const fetched=make('p','desk-timing')
  const makeButton=(text,key)=>{
    const b=make('button','desk-link',text)
    b.type='button'
    b.onclick=()=>activate(key,true)
    return b
  }
  diagnosis.append(make('h2',null,'Homepage checks'),list)
  todo.append(make('h2',null,'Next actions'),tasks,makeButton('See my action plan →','plan'))
  overview.append(diagnosis,todo)
  const localCTA=make('div','desk-callout')
  const copy=make('div')
  copy.append(make('h2',null,'Who shows up in your city?'),make('p',null,'Choose a service and city to compare Google Maps listings and check an AI answer.'))
  localCTA.append(copy,makeButton('Check local visibility →','local'))
  const pages=[
    ['overview','Overview','M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',[$('grades'),overview,localCTA,fetched]],
    ['website','Website & calls','M2 4h20v13H2zM7 21h10M12 17v4M5 8h8M5 12h4',[$('business-view'),$('readiness'),$('booking-check'),$('mobile'),$('home-evidence')]],
    ['local','Local search','M12 22S4 15 4 10a8 8 0 1 1 16 0c0 5-8 12-8 12ZM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0',[$('maps'),$('local')]],
    ['peers','Competitors','M4 20v-7h4v7zM10 20V4h4v16zM16 20V9h4v11z',[$('compare')]],
    ['plan','Action plan','M3 5l2 2 4-4M12 5h9M3 12l2 2 4-4M12 12h9M3 19l2 2 4-4M12 19h9',[$('action-plan')]],
    ['history','History & PDF','M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5',[$('tools'),$('save').parentElement]],
    ['review','Expert review','M3 4h18v13H9l-6 4zM7 9h10M7 13h6',[$('review')]]
  ]
  const picker=make('select','desk-picker')
  picker.setAttribute('aria-label','Choose a Scorecard view')
  sidebar.append(picker)
  picker.onchange=()=>activate(picker.value,true)
  const views = new Map()
  sidebar.append(label)
  for (const [key,name,path,nodes] of pages){
    picker.append(new Option(name,key))
    const box=make('div','desk-panel')
    box.id='panel-'+key
    box.append(...nodes)
    const button=makeButton(name,key)
    button.className='desk-nav'
    button.setAttribute('aria-controls',box.id)
    const icon=document.createElementNS('http://www.w3.org/2000/svg','svg')
    icon.setAttribute('viewBox','0 0 24 24')
    icon.setAttribute('aria-hidden','true')
    const d=document.createElementNS(icon.namespaceURI,'path')
    d.setAttribute('d',path)
    icon.append(d)
    button.prepend(icon)
    sidebar.append(button)
    main.append(box)
    views.set(key,{box,button,name})
  }
  root.prepend(sidebar,main)
  function activate(key,scroll=false) {
    picker.value=key
    for (const [id,{box,button,name}] of views) {
      box.hidden=key!==id
      button.setAttribute('aria-pressed',String(key===id))
      if(key===id)kicker.textContent=id==='overview'?'Search overview':name
    }
    if(key==='peers')$('compare').open=true
    if(key==='plan')$('roadmap').open=true
    if(scroll){
      $('score').focus({preventScroll:true})
      if(inline)send('scorecard-top')
      else window.scrollTo(0,0)
    }
  }
  root.addEventListener('click',event=>{
    const link=event.target.closest('a[href^="#"]')
    if(!link)return
    const dest={'#action-plan':'plan','#review':'review','#tools':'history'}[link.hash]
    if(dest){event.preventDefault();activate(dest,true)}
  })
  function refresh(){
    list.replaceChildren()
    tasks.replaceChildren()
    for(const item of $('signals').children){
      const line=make('li')
      const result=item.querySelector('b')?.textContent||'Check manually'
      const found=result==='Found'
      line.append(make('span',null,item.firstChild.textContent),make('strong',found?'detected':'missing',result))
      list.append(line)
    }
    for(const li of [...$('plan-steps').children].slice(0,3)){
      const b=makeButton(li.querySelector('strong')?.textContent || 'Review this action','plan')
      b.className='desk-task'
      b.prepend(make('span',null,'0'+(tasks.children.length+1)))
      tasks.append(b)
    }
    localCTA.hidden=$('maps').hidden
    fetched.textContent=$('server-speed').textContent
  }
  const watch=new MutationObserver(refresh)
  for(const id of ['signals','plan-steps','server-speed'])watch.observe($(id),{childList:true,subtree:true})
  if(inline){
    $('schedule-link').target='_top'
    $('again').addEventListener('click',()=>send('scorecard-restart'))
    new ResizeObserver(()=>{
      if(!root.hidden)send('scorecard-height',{height:Math.ceil(document.body.getBoundingClientRect().height)+2})
    }).observe(document.body)
  }
  window.scoreDesk={
    show(){
      const valid=!$('grades').hidden
      root.classList.toggle('unavailable',!valid)
      sidebar.hidden=!valid
      document.body.classList.add('dashboard-open')
      activate(valid?'overview':'local')
      if(!valid)kicker.textContent='Homepage unavailable'
      refresh()
    },
    reset(){document.body.classList.remove('dashboard-open')}
  }
})()
