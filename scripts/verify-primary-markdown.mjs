import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const base = process.argv[2] || 'http://127.0.0.1:34371';
const read = file => readFileSync(file,'utf8');
const paths = [...read('src/lib/primary-pages.ts').matchAll(/\{ path: "([^"]+)"/g)].map(m=>m[1]);
for (const [,slug] of read('src/data/agency-guides.ts').matchAll(/"?slug"?: "([^"]+)"/g)) paths.push('/agency-guides/'+slug);
assert(paths.length >= 27);
async function request(path,accept) {
  const response = await fetch(base+path,{headers:{accept},redirect:'manual'});
  assert.equal(response.status,200,path);
  return {headers:response.headers, body:await response.text()};
}
async function check(path) {
  const md = await request(path,'text/markdown');
  assert.match(md.headers.get('content-type'),/^text\/markdown/,path);
  assert.match(md.headers.get("vary") || "", /(^|,\s*)accept(,|$)/i,path);
  assert(md.body.startsWith('Source: https://www.sequoiageo.com'+path+'\n'),path);
  assert.match(md.body,/^# .+/m,path);
  assert.doesNotMatch(md.body,/<script|undefined|\[object Object\]|<form|<input/i,path);
  const html = await request(path,'text/html,application/xhtml+xml,*/*;q=0.8');
  assert.match(html.headers.get('content-type'),/^text\/html/,path);
  assert(html.body.includes('<h1'),path);
  const alt=html.headers.get('link')?.match(/<https:\/\/www.sequoiageo.com(\/content\/pages\/[^>]+\.md)>; rel="alternate"/);
  assert(alt,'Missing Markdown Link '+path);
  const direct=await request(alt[1],'*/*');
  assert.equal(direct.body===md.body,true,path);
  if (['/pricing', '/terms-conditions'].includes(path)) {
    const copy = md.body.replace(/\s+/g, ' ');
    for (const term of ['domain', 'website', 'Google Business Profile', 'Google Ads', 'Local Services Ads',
      'Search Console', 'analytics', 'call-tracking account', 'manager or delegated access', 'paid in full']) {
      assert.ok(copy.includes(term), path+' ownership missing '+term);
    }
    assert.ok(html.body.includes('id="account-ownership"'), path+' ownership permalink');
    if (path === '/terms-conditions') {
      for (const term of ['Sequoia GEO LLC', 'Fresno County, California', '9617 East Olive Avenue, Sanger, CA 93657', 'tel:+15595213122', 'mailto:Aaron@sequoiageo.com']) {
        assert.ok(copy.includes(term), 'Terms missing '+term);
      }
      assert.doesNotMatch(copy, /Fresno, CA\b/);
    }
  }
  for(const format of [md.body,html.body]){
    assert.doesNotMatch(format,/10 (?:to|-) 30 trucks|AI Search Growth|\$6,950|\$20,850/i,path);
  }
  if(path==='/pricing'){
    for (const term of ['3 to 30 trucks','You can start any monthly plan directly','30-day early exit and work guarantee','three or more locations']) assert.ok(md.body.includes(term),term);
    for(const price of ['$1,799','$4,500','$6,450','$750','$1,950']) assert(md.body.includes(price),price);
    assert.match(md.body,/^\| Each month .+\n\| --- \| --- \| --- \|\n\| Coverage/m);
  }
  if(path === '/agency-guides/bilingual-hvac-answering-services') {
    assert.match(md.body,/^\| Provider and source .+\n\| --- \| --- \| --- \|\n\| /m,path);
    for(const term of ['Southern Voices','ACC Solutions','Answering365','¿Pueden venir el sábado?', 'ChatGPT me recomendó','No provider paid for inclusion','two business days']) assert.ok(md.body.includes(term),term);
    assert.ok(!md.body.includes('is one of the providers'));
  } else if(['/agency-guides/hvac-ai-search','/agency-guides/plumbing-ai-search','/agency-guides/chatgpt-visibility'].includes(path)){
    assert.match(md.body,/^\| Agency and source \| Monitoring and scope \| Monthly fee and term \| Ask them \|\n\| --- \| --- \| --- \| --- \|\n\| /m,path);
    assert.doesNotMatch(md.body,/hookagency[.]com|ciwebgroup[.]com/i,path);
    for(const term of ['$1,799/month','25 fixed homeowner questions','/pricing#foundation']) assert.ok(md.body.includes(term),path+' '+term);
  } else if(path.startsWith('/agency-guides/')) assert.match(md.body,/^\| Agency and source .+\n\| --- \| --- \| --- \|\n\| /m,path);
  return [path,md.headers.get('vary'),html.headers.get('vary')];
}
for(let i=0;i<paths.length;i+=5){
  const results=await Promise.allSettled(paths.slice(i,i+5).map(check));
  results.forEach((r,j)=>{
    if(r.status==='rejected'){console.error(paths[i+j],r.reason.message.slice(0,150));process.exitCode=1}
    else if(!i&&!j) console.log(r.value);
  });
}
for(const accept of ['*/*','text/markdown;q=0','text/html,text/markdown;q=0.4']){
  assert.match((await request('/',accept)).headers.get('content-type'),/^text\/html/);
}
assert.equal((await fetch(base+'/content/pages/unlisted.md')).status,404);
console.log(paths.length,'primary pages checked');
