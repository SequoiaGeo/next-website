import json,re,sys,urllib.request,urllib.error
from html.parser import HTMLParser
base=sys.argv[1].rstrip('/')
slugs=['fractional-cmo','services','geo-agency','websites','lsa-management','ai-automation','about-sequoia-geo','proof-system']
def get(path):
 try:
  with urllib.request.urlopen(base+path,timeout=40) as r: return r.status,dict(r.headers),r.read().decode()
 except urllib.error.HTTPError as e: return e.code,{},''
def norm(s): return ' '.join(re.findall(r'[a-z0-9]+',s.lower()))
class Text(HTMLParser):
 def __init__(self): super().__init__();self.main=False;self.current=None;self.parts=[];self.links=[];self.alts=[]
 def handle_starttag(self,t,a):
  if t=='main': self.main=True
  attrs=dict(a)
  if self.main and t=='a' and attrs.get('href'):self.links.append(attrs['href'])
  if self.main and t=='img' and attrs.get('alt'):self.alts.append(attrs['alt'])
  if self.main and t in ['p','h1','h2','h3','td','th']: self.current=[]
 def handle_data(self,s):
  if self.current is not None:self.current.append(s)
 def handle_endtag(self,t):
  if t in ['p','h1','h2','h3','td','th'] and self.current is not None:self.parts.append(''.join(self.current));self.current=None
  if t=='main':self.main=False
results=[]
for slug in slugs:
 status,_,html=get('/'+slug);assert status==200
 assert 'type="text/markdown"' in html and '/content/pages/'+slug+'.md' in html
 status,headers,md=get('/content/pages/'+slug+'.md');assert status==200
 headers={k.lower():v for k,v in headers.items()}
 assert 'text/markdown' in headers['content-type'] and 'rel="canonical"' in headers['link']
 assert '<script' not in md and 'undefined' not in md
 p=Text();p.feed(html);assert len(p.parts)>5
 clean=norm(re.sub(r'!?\[([^\]]*)\]\([^)]*\)',r'\1',md))
 missing=[s for s in p.parts if len(norm(s))>15 and norm(s) not in clean]
 assert not missing,(slug,missing[:3])
 from urllib.parse import urljoin
 for link in p.links: assert urljoin('https://www.sequoiageo.com/'+slug,link) in md,(slug,'missing link',link)
 for alt in p.alts: assert alt in md,(slug,'missing image alt',alt)
 results.append({'page':slug,'text_blocks_matched':len(p.parts)})
for slug in ['not-a-page','api/contact','social-and-outreach-drafts','__proto__']:
 assert get('/content/pages/'+slug+'.md')[0]==404,slug
print(json.dumps({'base':base,'checks':results,'unknown_paths':'404'},indent=2))
