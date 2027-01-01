// Conference records are a separate research collection, independent of the news feed.
const eventByDate=(D.events||[]).slice().sort((a,b)=>eventDate(b)-eventDate(a))
function eventDate(e){return +(e.date.match(/^\d{4}\.\d{2}\.\d{2}/)?.[0].replaceAll('.','')||e.date.slice(0,4)+'0000')}
const eventById=new Map(eventByDate.map(e=>[e.id,e]))
const eventTabs=[['','大会记录'],['study','办会参考'],['companies','参会企业'],['sources','原文索引']]
const eventView=()=>eventTabs.find(([k])=>params.get('view')===k)?.[0]||''
const eventHash=view=>'#events'+(view?'?view='+view:'')
const eventOrgs=e=>unique([e.org,...e.guests.map(x=>x.org)])
const eventMembers=e=>unique([...eventOrgs(e),e.host,e.primary,...e.guests.map(x=>x.name)])
function meetingLink(org){
 const rows=eventByDate.filter(e=>eventOrgs(e).includes(org))
 return rows.length?'<a href="#events?org='+encodeURIComponent(org)+'">相关大会 · '+rows.length+' 场</a>':''
}
function eventCases(e){
 const names=eventMembers(e)
 return lib.studies.filter(s=>names.includes(s.talent)||s.partner.split(' × ').some(x=>names.includes(x)))
}
function caseMeetings(study){
 let a=eventByDate.filter(e=>eventCases(e).includes(study))
 if(!a.length)return ''
 const org=unique([study.talent,...study.partner.split(' × ')]).find(o=>a.every(e=>eventMembers(e).includes(o)))
 return org?'<a href="#events?org='+encodeURIComponent(org)+'">'+esc(org)+' · 相关大会</a>':''
}
const linkedTalent=(org,text='人才地图')=>org?'<a class="ev-talent" href="#talent?org='+encodeURIComponent(org)+'">'+esc(text)+' →</a>':''
const evLink=(e,text)=>'<a href="#events?id='+e.id+'">'+esc(text)+'</a>'
const eventSymbols={
 calendar:'M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2ZM3 10h18M8 3v4m8-4v4M8 14h1m3 0h1m3 0h1m-9 3h1m3 0h1',
 book:'M12 6C9 3.9 5 3.7 2 5v15c3-1.3 7-1.1 10 1 3-2.1 7-2.3 10-1V5c-3-1.3-7-1.1-10 1zm0 0v15',
 paper:'M6 2.5h8l5 5v13a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-17a1 1 0 0 1 1-1ZM14 3v5h5M9 12h6m-6 4h5',
 people:'M12.5 8a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0ZM2.5 20v-1a5 5 0 0 1 5-5h3a5 5 0 0 1 5 5v1M16 5a3.5 3.5 0 0 1 0 6.5M18 14a5 5 0 0 1 3.5 5v1'
}
const eventIcon=k=>'<svg class="dir-icon" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><path d="'+eventSymbols[k]+'"/></svg>'
const eventSector=e=>'<span class="ev-sector" data-field="'+esc(e.sector)+'">'+esc(e.sector)+'</span>'
function eventSummary(e){
 // Only split full calendar dates. Keep publication-only and year-only entries explicit.
 const date=e.date.match(/^(\d{4}\.\d{2})\.(\d{2}(?:–\d{2})?)(（报道日）)?$/)
 const tile=date?'<span class="ev-date" title="'+esc(e.date)+'"><span>'+date[1]+'</span> <b'+(date[2].length>2?' class="ev-range"':'')+'>'+date[2]+'</b></span>':'<span class="ev-date ev-partial">'+esc(e.date)+'</span>'
 const location=esc(e.city.split(/[·，]/)[0].trim())
 const refs=e.sources.length+(e.alternate||[]).length
 return '<summary>'+tile+'<span class="ev-info"><strong class="ev-title">'+esc(e.title)+'</strong>'+
  '<span class="ev-meta"><b>'+esc(e.host)+'</b><span class="ev-loc">'+directoryIcon('regions')+location+'</span>'+
  (date?.[3]?'<span class="ev-report">报道日</span>':'')+'</span></span>'+
  eventSector(e)+'<span class="ev-refs">'+eventIcon('paper')+refs+' 条来源</span>'+caret+'</summary>'
}
function eventsHome(){
 const chosen=eventById.get(params.get('id'))
 if(chosen){
  app.innerHTML='<a href="#events">← 全部伙伴大会</a><div class="page-title subhead"><h1>'+esc(chosen.title)+'</h1><p>'+esc(chosen.host)+'　·　'+esc(chosen.date)+'　·　'+esc(chosen.sector)+'</p></div><section class="tm-sheet ev-detail">'+box+'</section>'
  return
 }
 const view=eventView()
 const count=unique(eventByDate.map(e=>e.primary)).length,guests=unique(eventByDate.flatMap(e=>e.guests.map(x=>x.name))).length
 const refs=eventByDate.flatMap(e=>e.sources).length,extra=eventByDate.flatMap(e=>e.alternate||[]).length
 const icons=[eventIcon('calendar'),eventIcon('book'),directoryIcon('firms'),eventIcon('paper')]
 const totals=[eventByDate.length,D.eventStudies.length,guests,refs+extra]
 const tabs=eventTabs.map(([v,t],i)=>'<a href="'+eventHash(v)+'"'+(v===view?' aria-current="page"':'')+'>'+icons[i]+t+' <span>'+totals[i]+'</span></a>').join('')
 const options=k=>unique(eventByDate.map(e=>e[k])).sort((a,b)=>a.localeCompare(b,'zh-CN'))
 const participation=select('role','全部参与方式',unique(eventByDate.flatMap(e=>e.guests.map(g=>g.case.sector))))
 const industry=select('sector','全部领域',options('sector'))
 const years=unique(eventByDate.map(e=>e.date.slice(0,4)))
 const year=select('year','全部年份',years)
 const topic=select('topic','全部环节',['伙伴招募','渠道政策','签约与授牌','工位演示','参访与培训','交付与维保','客户案例'].filter(t=>eventByDate.some(e=>e.topics.includes(t))))
 const hint=view==='companies'?'搜企业、参与方式或大会':view==='sources'?'搜发布机构、报道或大会':'搜企业、大会、城市或工位'
 const controls='<div class="tm-pad"><div class="tm-tools"><label class="tm-search">'+searchIcon+search(hint)+'</label>'+industry+(view==='companies'?participation:topic)+year+'</div></div>'
 app.innerHTML='<section class="tm-view ev-view"><div class="ev-heading"><h1>伙伴大会</h1><p><span class="ev-years">'+esc(years.slice().reverse().join('–'))+' 年</span><span class="ev-total">'+eventByDate.length+' 场活动</span><span>·</span>'+count+' 家主题企业</p></div>'+
 '<div class="map-nav ev-nav" role="group" aria-label="大会资料">'+tabs+'</div>'+
 '<div class="tm-sheet">'+(view==='study'?'':controls)+box+'</div>'+
 '<div class="tm-foot"><span>据 2025–2026 年公开会议资料整理。参会、获奖与签约分别记录，项目交付进度以项目披露为准。</span></div></section>'
}
function eventSource(r){
 return external(r.url,r.label+' ↗')+(r.note?'<small class="ev-note">'+esc(r.note)+'</small>':'')
}
function guestCase(g){
 const c=g.case
 if(c.refs.every(r=>r.url===g.url)&&['会议交流','渠道合作'].includes(c.sector))return '<small>'+esc(c.sector)+' · '+esc(c.status)+'</small>'
 return '<details class="ev-evidence"><summary>'+esc(c.sector+' · '+c.status)+'　查看依据</summary><strong>'+esc(c.title)+'</strong><p>'+esc(c.detail)+'</p><div class="ev-links">'+c.refs.map(r=>'<span>'+eventSource(r)+'</span>').join('')+'</div></details>'
}
function guestRows(e,group=e.guests){
 return group.map(g=>{
  const ref=e.sources.find(s=>s.url===g.url)
  return '<div class="ev-guest"><div><strong>'+esc(g.name)+'</strong><small>'+esc(g.role)+'</small></div><div class="ev-line"><p>'+esc(g.detail)+'</p>'+guestCase(g)+'</div><div class="ev-links">'+linkedTalent(g.org)+external(g.url,'出处 ↗')+(ref?.note?'<small class="ev-note">'+esc(ref.note)+'</small>':'')+'</div></div>'
 }).join('')
}
function eventDetail(e,single){
 const studies=eventCases(e)
 const lessons=D.eventStudies.filter(s=>s.examples.some(x=>x.id===e.id))
 const related=studies.map(s=>'<a href="#models?case='+encodeURIComponent(s.id)+'">'+esc(s.partner)+' →</a>').join('')
 const peers=eventByDate.filter(a=>a.primary&&a.primary===e.primary&&a.id!==e.id)
 const other=peers.map(a=>evLink(a,a.date+' · '+a.title)).join('')
 const points=lessons.map(s=>'<a href="#events?view=study&amp;pair='+s.examples[0].id+'">'+esc(s.label)+'对照 →</a>').join('')
 const newsKey=e.org==='KUKA'?'KUKA':e.primary
 const relatedNews=newsKey&&news.items.some(x=>(x.title+' '+x.parties+' '+x.summary).includes(newsKey))
 const links=[!single?evLink(e,'单场详情 →'):'',linkedTalent(e.org,e.org+'人才地图'),researchLink(e.org||e.primary),points,relatedNews?'<a href="#updates?q='+encodeURIComponent(newsKey)+'">相关动态 →</a>':''].join('')
 const place='<p class="ev-place"><span>'+directoryIcon('regions')+esc(e.city)+'</span><span>'+eventIcon('people')+esc(e.size)+'</span></p>'
 const topics=e.topics.map(t=>'<a href="#events?topic='+encodeURIComponent(t)+'">'+esc(t)+'</a>').join('')
 return '<div class="tm-body ev-body">'+place+'<div class="tm-columns"><section><h3>议程与现场</h3><p>'+esc(e.agenda)+'</p></section><section><h3>合作方式</h3><p>'+esc(e.cooperation)+'</p></section></div>'+
 (topics?'<div class="ev-links ev-topics"><b>相关环节</b>'+topics+'</div>':'')+
 (e.guests.length?'<section class="ev-block"><h3>参会及合作企业 <span class="count">'+e.guests.length+'</span></h3>'+guestRows(e)+'</section>':'')+
 '<section class="ev-block ev-citations"><h3>原文与出处</h3><div class="ev-links">'+[...(e.alternate||[]).map(r=>({...r,label:'补充 · '+r.label})),...e.sources].map(s=>'<span>'+eventSource(s)+'</span>').join('')+'</div></section>'+
 (related?'<div class="ev-links ev-related"><b>相关合作案例</b>'+related+'</div>':'')+
 (other?'<div class="ev-links ev-related"><b>同企业其他场次</b>'+other+'</div>':'')+
 (links?'<div class="ev-links ev-foot">'+links+'</div>':'')+'</div>'
}
function eventMethods(){
 return '<section class="ev-methods"><h2>从分组洽谈到进场勘查</h2><p>按一个工位组织讨论，逐步确认现场条件、合作分工和验收方法。</p>'+D.methods.map((m,i)=>'<details class="tm-fold"><summary><span class="ev-step">'+String(i+1).padStart(2,'0')+'</span>'+esc(m.title)+caret+'</summary><div>'+m.steps.map(t=>'<p><b>'+esc(t.label)+'</b>'+esc(t.text)+'</p>').join('')+'</div></details>').join('')+'<div class="ev-links"><a href="#library?tab=parcel">快递工位与成本试算 →</a><a href="#library?tab=factory">工业工位与验证指标 →</a></div></section>'
}
function eventStudies(){
 const pair=D.eventStudies.find(s=>s.examples[0].id===params.get('pair'))
 return (pair?'<div class="ev-back"><a href="#events?view=study">← 查看全部办会参考</a></div>':eventMethods())+
 (pair?[pair]:D.eventStudies).map(s=>'<article class="ev-study"><div class="ev-brow">'+esc(s.label)+'</div><h2>'+esc(s.question)+'</h2><div class="tm-columns">'+s.examples.map(ex=>{
  const e=eventById.get(ex.id)
  return '<section><h3>'+evLink(e,e.host+' →')+'<small>'+esc(e.date)+'</small></h3><p>'+esc(ex.text)+'</p></section>'
 }).join('')+'</div><div class="ev-take"><b>办会建议</b><p>'+esc(s.takeaway)+'</p></div></article>').join('')
}
function eventRows(){
 const single=eventById.get(params.get('id'))
 if(single)return eventDetail(single,true)
 const view=eventView()
 if(view==='study')return eventStudies()
 const guests=view==='companies',refs=view==='sources',org=params.get('org')
 const filter=e=>has('sector',e.sector)&&has('year',e.date.slice(0,4))&&(!params.get('topic')||e.topics.includes(params.get('topic')))&&(!org||eventMembers(e).includes(org))
 const rows=[]
 for(const e of eventByDate.filter(filter)){
  const key=[e.host,e.primary,e.org,e.title,e.city,e.date,e.sector,...e.topics].join(' ')
  const who=g=>[g.name,g.org,g.role,g.detail,g.case.title,g.case.status,g.case.detail,g.case.sector].join(' ')
  const sources=[...e.sources,...(e.alternate||[]).map(s=>({...s,type:'补充来源'}))]
  const what=r=>[r.label,r.type,r.url.split('/')[2]].join(' ')
  let sub=[]
  if(guests)sub=e.guests.filter(g=>has('role',g.case.sector)&&matches(key+' '+who(g)))
  else if(refs)sub=sources.filter(r=>matches(key+' '+what(r)))
  else if(!matches([key,e.size,e.agenda,e.cooperation,...e.guests.map(who),...sources.map(what)].join(' ')))continue
  if((guests||refs)&&!sub.length)continue
  rows.push({e,sub})
 }
 const n=guests||refs?rows.reduce((n,x)=>n+x.sub.length,0):rows.length
 const reset='<a href="'+eventHash(view)+'">清除筛选</a>'
 const filtered=['org','topic','sector','year','q','role'].some(k=>params.get(k))
 const label=guests?'家企业 · '+rows.length+' 场活动':refs?'条出处 · '+rows.length+' 场活动':'场活动'
 const head='<div class="ev-status" role="status">'+(filtered?'<span>'+(org?esc(org)+' · ':'')+n+' '+label+'</span>'+reset:
  guests||refs?'<span>'+n+' '+label+'</span><span>'+(refs?'含补充来源':'按活动归组')+'</span>':'')+'</div>'
 if(!rows.length)return head+'<div class="empty">没有符合条件的记录。</div>'
 return head+rows.map(({e,sub})=>{
  if(guests||refs)return '<article class="ev-group"><h3>'+evLink(e,e.host+' · '+e.title+'\u00a0→')+'<small>'+esc(e.date)+'</small></h3>'+
  (guests?guestRows(e,sub):sub.map(r=>'<div class="ev-source"><small>'+esc(r.type)+'</small><span>'+eventSource(r)+'</span><small>'+esc(r.url.split('/')[2].replace(/^www\./,''))+'</small></div>').join(''))+'</article>'
  return '<article><details class="tm-fold ev-fold">'+eventSummary(e)+eventDetail(e,false)+'</details></article>'
 }).join('')
}
