"""Generate the public reader. No login, private source or key is needed."""
from pathlib import Path
import os, json, datetime, shutil, re, sys, urllib.request, urllib.parse, time
from collections import Counter
ROOT=Path(__file__).resolve().parent
os.chdir(ROOT)
origin='https://industrial-ecosystem.experttoad257.chatgpt.site/api/news'
mirror='https://chunyanhehcy-hub.github.io/robot-partners/news.json'
def read(name):
    return json.loads(Path(name).read_text('utf-8'))
def pack(obj):
    return json.dumps(obj,ensure_ascii=False,separators=(',',':')).replace('<','\\u003c').replace('>','\\u003e')
def validate(raw):
    assert type(raw['items']) is list and 0<len(raw['items'])<=1500
    assert raw['checkedAt'] and datetime.datetime.fromisoformat(raw['checkedAt'].replace('Z','+00:00'))
    fields='title parties category stage date summary source url'.split()
    rows=[]
    for row in raw['items']:
        rec={k:row[k] for k in fields}
        assert all(isinstance(s,str) and 0<len(s)<=1400 for s in rec.values())
        assert rec['category'] in ('快递物流','工业制造','渠道合作')
        assert rec['stage'] in '签约 试点 订单 交付 投产 发布 扩建 验收 招标 中标'.split()
        assert datetime.date.fromisoformat(rec['date'])
        u=urllib.parse.urlsplit(rec['url'])
        assert u.scheme=='https' and u.hostname and not u.username and not u.password
        assert not re.search(r'(?<!\d)1[3-9]\d{9}(?!\d)|\S+@\w+\.',rec['summary']+rec['title'])
        rows.append(rec)
    return {'items':rows,'checkedAt':raw['checkedAt']}
class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self,*args):return None
def fetch(url):
    req=urllib.request.Request(url,headers={'Accept':'application/json','Cache-Control':'no-cache','User-Agent':'RobotPartners-Reader/1.0 (+https://github.com/chunyanhehcy-hub/robot-partners)'})
    with urllib.request.build_opener(NoRedirect).open(req,timeout=18) as res:
        assert res.headers.get_content_type()=='application/json'
        return validate(json.loads(res.read(5000001)))
def emit(flag):
    if 'GITHUB_OUTPUT' in os.environ:
        with open(os.environ['GITHUB_OUTPUT'],'a') as f: print('updated='+flag,file=f)
news=validate(read('data/news.json'))
live='--live' in sys.argv
periodic=os.environ.get('GITHUB_EVENT_NAME')=='schedule'
last=None
if live:
    try: last=fetch(mirror)
    except Exception as e: print('Prior edition unavailable:',type(e).__name__)
    fresh=None
    for delay in (0,3,6):
        time.sleep(delay)
        try:
            fresh=fetch(origin)
            print('Fetched',len(fresh['items']),'public records',fresh['checkedAt'])
            break
        except Exception as e:print('Source check:',type(e).__name__,getattr(e,'code',''))
    if not fresh and periodic: raise SystemExit('Source unavailable, published edition preserved')
    editions=sorted([d for d in (news,last,fresh) if d],key=lambda d:d['checkedAt'],reverse=True)
    titles=set()
    urls=set()
    merged=[]
    for edition in editions:
        for x in edition['items']:
            if x['url'] in urls or x['title'] in titles:continue
            urls.add(x['url']); titles.add(x['title']);merged.append(x)
    news={'items':sorted(merged,key=lambda r:r['date'],reverse=True)[:1500],'checkedAt':editions[0]['checkedAt']}
    if periodic and last==news:
        print('No change to latest edition.')
        emit('no')
        raise SystemExit(0)
lib=read('data/library.json')
for group in read('data/talent.json'):
    assert set(group)=={'org','amount','batches','markets','segments','families','areas','tiers','lanes'}
    assert isinstance(group['org'],str) and group['amount']>0
    assert all(sum(group[k].values())==group['amount'] for k in set(group)-{'org','amount'})
    assert not re.search(r'(?<!\d)1[3-9]\d{9}(?!\d)|https?://|@',pack(group))

assert set(lib)=={'studies','sourceLinks'}
print('News by year',Counter(r['date'][:4] for r in news['items']))
sectors=read('data/sectors.json')
assert all(u.startswith('https://') and label in ('快递分拣','仓储物流','工业制造','渠道与集成') for u,label in sectors.items())
events=read('data/events.json')
event_studies=read('data/event-studies.json')
event_ids={e['id'] for e in events}
firms=read('data/talent.json')
orgs={x['org'] for x in firms}
assert len(event_ids)==len(events) and len(events)>=63
assert len({r['url'] for e in events for r in e['sources']})>=107
assert len({g['name'] for e in events for g in e['guests']})>=56
for e in events:
    assert set(e)<={'host','primary','org','date','sector','agenda','cooperation','guests','id','title','topics','city','size','sources','alternate'}
    assert e['sources'] and e['agenda'] and e['cooperation']
    assert 'org' not in e or e['org'] in orgs
    for r in e['sources']+e.get('alternate',[]):
        assert set(r)<={'url','label','note','type'}
        u=urllib.parse.urlsplit(r['url'])
        assert u.scheme=='https' and u.hostname and not u.username and not u.password
    for g in e['guests']:
        assert set(g)<={'name','role','url','org','detail','case'}
        assert g['url'] in {r['url'] for r in e['sources']}
        assert 'org' not in g or g['org'] in orgs
for study in event_studies:
    assert len(study['examples'])>=2 and all(x['id'] in event_ids for x in study['examples'])
research=read('data/research.json')
methods=read('data/event-methods.json')
for rows in research.values():
    for row in rows:
        assert set(row)<={'org','title','group','meta','body','rows','refs'}
        assert row['title'] and (row['refs'] or any(k=='存档题名' for k,_ in row['rows']))
sources=[s for rows in research.values() for row in rows for s in row['refs']]
sources.extend(s for e in events for g in e['guests'] for s in g['case']['refs'])
for r in sources:
    assert set(r)<={'label','note','url'}
    u=urllib.parse.urlsplit(r['url'])
    assert u.scheme=='https' and u.hostname and not u.username and not u.password
assert not re.search(r'(?<!\d)1[3-9]\d{9}(?!\d)|[\w.+-]+@[\w.-]+\.|/Users/|mailto:|tel:|微信号',pack([events,event_studies,research,methods]))
business=read('data/business.json')
for item in business:
    assert set(item)==set('org value channel kind purpose url source date type'.split())
    assert item['org'] in orgs and item['url'].startswith('https://')
    assert item['type'] in ('电话','邮箱','官网')
    assert not re.search(r'(?<!\d)1[3-9]\d{9}(?!\d)',re.sub(r'[ ()-]','',item['value']))
page=Path('reader.html').read_text('utf-8').replace('/*DATA*/',pack({'business':business,'sourceNotes':read('data/source-notes.json'),'news':news,'lib':lib,'firms':firms,'sectors':sectors,'events':events,'eventStudies':event_studies,'methods':methods,'research':research})).replace('/*DESIGN*/',Path('design.css').read_text('utf-8')).replace('/*TALENT*/',Path('talent.js').read_text('utf-8')).replace('/*EVENTS*/',Path('events.js').read_text('utf-8'))
page=page.replace('/*RESEARCH*/',Path('research.js').read_text('utf-8')).replace('/*CALC*/',Path('calculator.js').read_text('utf-8'))
out=ROOT/'dist'
out.mkdir(exist_ok=True)
(out/'index.html').write_text(page,'utf-8')
(out/'news.json').write_text(pack(news),'utf-8')
for name in ['contacts.html','business.html','industry.pdf','reader.pdf','guide.pdf','favicon.svg','ubtech.svg','hero.mp4','hero.jpg']:
    shutil.copyfile('assets/'+name,out/name)
emit('yes')
