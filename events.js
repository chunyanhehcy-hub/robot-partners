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
function eventsHome(){
 const chosen=eventById.get(params.get('id'))
 if(chosen){
  app.innerHTML='<a href="#events">← 全部伙伴大会</a><div class="page-title subhead"><h1>'+esc(chosen.title)+'</h1><p>'+esc(chosen.host)+'　·　'+esc(chosen.date)+'　·　'+esc(chosen.sector)+'</p></div><section class="tm-sheet ev-detail">'+box+'</section>'
  return
 }
 const view=eventView()
 const count=unique(eventByDate.map(e=>e.primary)).length,guests=unique(eventByDate.flatMap(e=>e.guests.map(x=>x.name))).length
 const refs=eventByDate.flatMap(e=>e.sources).length,extra=eventByDate.flatMap(e=>e.alternate||[]).length
 const tabs=eventTabs.map(([v,t])=>'<a href="'+eventHash(v)+'"'+(v===view?' aria-current="page"':'')+'>'+t+'</a>').join('')
 const options=k=>unique(eventByDate.map(e=>e[k])).sort((a,b)=>a.localeCompare(b,'zh-CN'))
 const participation=select('role','全部参与方式',unique(eventByDate.flatMap(e=>e.guests.map(g=>g.case.sector))))
 const industry=select('sector','全部领域',options('sector'))
 const year=select('year','全部年份',unique(eventByDate.map(e=>e.date.slice(0,4))))
 const topic=select('topic','全部环节',['伙伴招募','渠道政策','签约与授牌','工位演示','参访与培训','交付与维保','客户案例'].filter(t=>eventByDate.some(e=>e.topics.includes(t))))
 const controls='<div class="tm-pad"><div class="tm-tools"><label class="tm-search">'+searchIcon+search(view==='companies'?'搜参会企业、参与方式或大会':view==='sources'?'搜发布机构、报道或大会':'搜企业、城市或工位，如供包、焊接')+'</label>'+industry+(view==='companies'?participation:topic)+year+'</div></div>'
 app.innerHTML='<section class="tm-view ev-view"><div class="tm-heading"><div><h1>伙伴大会</h1><p class="meta">'+eventByDate.length+' 场活动　·　'+count+' 家主题企业　·　'+guests+' 家参会及合作企业　·　'+refs+' 条原文'+(extra?'，另补 '+extra+' 条来源':'')+'</p></div></div>'+
 '<div class="tm-sheet"><div class="tm-tabs ev-tabs"><div role="group" aria-label="大会资料">'+tabs+'</div></div>'+(view==='study'?'':controls)+box+'</div>'+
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
 return '<div class="tm-body ev-body"><p class="ev-place">'+esc(e.city)+'　·　'+esc(e.size)+'</p><div class="tm-columns"><section><h3>议程与现场</h3><p>'+esc(e.agenda)+'</p></section><section><h3>合作方式</h3><p>'+esc(e.cooperation)+'</p></section></div>'+
 (e.guests.length?'<section class="ev-block"><h3>参会及合作企业 <span class="count">'+e.guests.length+'</span></h3>'+guestRows(e)+'</section>':'')+
 '<section class="ev-block"><h3>原文与出处</h3><div class="ev-links">'+[...(e.alternate||[]).map(r=>({...r,label:'补充 · '+r.label})),...e.sources].map(s=>'<span>'+eventSource(s)+'</span>').join('')+'</div></section>'+
 (related?'<div class="ev-links ev-related"><b>相关企业的其他合作案例</b>'+related+'</div>':'')+
 (other?'<div class="ev-links ev-related"><b>同一企业的其他场次</b>'+other+'</div>':'')+
 (links?'<div class="ev-links ev-foot">'+links+'</div>':'')+'</div>'
}
function eventMethods(){
 return '<section class="ev-methods"><h2>从分组洽谈到进场勘查</h2><p>按一个工位组织讨论，逐步确认现场条件、合作分工和验收方法。</p>'+D.methods.map(m=>'<details class="tm-fold"><summary>'+esc(m.title)+caret+'</summary><div>'+m.steps.map(t=>'<p><b>'+esc(t.label)+'</b>'+esc(t.text)+'</p>').join('')+'</div></details>').join('')+'<div class="ev-links"><a href="#library?tab=parcel">快递工位与成本试算 →</a><a href="#library?tab=factory">工业工位与验证指标 →</a></div></section>'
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
 const head='<div class="news-stats stats ev-stats" aria-live="polite"><h2>'+(org?esc(org)+' · ':'')+n+' '+label+'</h2>'+(filtered?reset:'<small>'+(guests?'按活动归组':refs?'含补充来源':'按日期倒序，展开查看议程与分工')+'</small>')+'</div>'
 if(!rows.length)return head+'<div class="empty">没有符合条件的记录。</div>'
 return head+rows.map(({e,sub})=>{
  if(guests||refs)return '<article class="ev-group"><h3>'+evLink(e,e.host+' · '+e.title+' →')+'<small>'+esc(e.date)+'</small></h3>'+
  (guests?guestRows(e,sub):sub.map(r=>'<div class="ev-source"><small>'+esc(r.type)+'</small><span>'+eventSource(r)+'</span><small>'+esc(r.url.split('/')[2].replace(/^www\./,''))+'</small></div>').join(''))+'</article>'
  return '<article><details class="tm-fold ev-fold"><summary><span class="ev-date">'+esc(e.date).replace('（报道日）','<wbr>（报道日）')+'</span><strong>'+esc(e.host)+'</strong><span class="ev-title">'+esc(e.title)+'</span><span class="ev-sector">'+esc(e.sector)+'</span>'+caret+'</summary>'+eventDetail(e,false)+'</details></article>'
 }).join('')
}
