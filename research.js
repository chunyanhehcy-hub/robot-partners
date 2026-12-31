// Collections represent perspectives on the same projects. Counts are records, not unique deployments.
const indexGroups={
 parcel:['快递分拣','从卸车到装笼，查设备、分工与现场进度。可对比人工、机器人翻面和底扫的每千件成本。',['jobs','process','hub','sf']],
 factory:['工厂与交付','从具体工位查看设备商与集成方，区分招标、试验、签约和已投用项目。',['stations','plants','regions','partners']],
 network:['生态伙伴','按企业角色查找集成商与设备商，结合自研和外采案例，判断各方承担的工作。',['companies','make','integrate','market','parts','amr']],
 source:['现场图源与报道','回看报告中的产品、工厂和大会图片出处，区分原文、转载和媒体引述。',['picture','press']]
}
const collectionNames={jobs:'六个作业环节',process:'分拣工位案例',hub:'八家运营商场站',sf:'顺丰与韵达跟踪',stations:'工业工位与指标',plants:'终端工厂与客户',regions:'两地项目分工',partners:'国内外合作项目',companies:'企业与业务角色',integrate:'工厂配套伙伴',market:'招采、展会与联盟',make:'自研与外采',parts:'产业链与产品',amr:'移动机器人',press:'公众号与转载',picture:'照片出处'}
const researchIndex=Object.entries(collectionNames).flatMap(([code,label])=>(D.research[code]||[]).map((d,n)=>({...d,code,label,id:code+'-'+n,text:[d.title,d.group,d.meta,d.body,...d.rows.map(r=>r[1]),d.org,...d.refs.map(s=>s.label)].join(' ')})))
const indexRoot=t=>'#library?tab='+t
const locateStudy=code=>Object.keys(indexGroups).find(k=>indexGroups[k][2].includes(code))
function researchLink(org){
 if(!org||!researchIndex.some(d=>d.text.toLowerCase().includes(org.toLowerCase())))return ''
 return '<a href="#library?tab=all&amp;q='+encodeURIComponent(org)+'">查专题资料 →</a>'
}
function researchHub(){
 return pageTitle('专题资料','按工位、项目和合作方查资料。项目进展保留原始披露时间。')+
 '<div class="tm-sheet rs-hub">'+Object.entries(indexGroups).map(([tab,[name,desc,codes]])=>
 '<section><h2><a href="'+indexRoot(tab)+'">'+name+' →</a></h2><p>'+desc+'</p><div class="ev-links">'+codes.slice(0,4).map(k=>'<a href="'+indexRoot(tab)+'&amp;catalog='+k+'">'+collectionNames[k]+' '+D.research[k].length+'</a>').join('')+'</div></section>').join('')+
 '</div><div class="rs-jumps ev-links"><a href="#library?tab=all">跨专题检索 →</a><a href="#events?view=study">伙伴大会与洽谈安排 →</a></div><div class="split"><h2>中文报告与手册</h2></div>'
}
function researchHome(){
 const keepCost=app.querySelector('.ec-box')
 const tab=params.get('tab')
 if(!Object.hasOwn(indexGroups,tab)&&tab!=='all')return false
 const [name,desc,keys]=tab==='all'?['跨专题检索','同一项目可能出现在不同专题中。可用企业名、工厂、区域或工位交叉查找。',Object.keys(collectionNames)]:indexGroups[tab]
 const code=params.get('catalog')
 const active=keys.includes(code)?code:''
 const groups=active?unique(D.research[active].map(d=>d.group)):[]
 const nav=Object.entries(indexGroups).map(([k,v])=>'<a href="'+indexRoot(k)+'"'+(tab===k?' aria-current="page"':'')+'>'+(k==='source'?'现场图源':v[0])+'</a>').join('')
 const options='<select aria-label="专题目录" id="catalog"><option value="">全部资料</option>'+keys.map(k=>'<option value="'+k+'" '+(active===k?'selected':'')+'>'+collectionNames[k]+' · '+D.research[k].length+'</option>').join('')+'</select>'
 const ref=tab==='parcel'?'<a href="#events?q=供包">供包相关大会 →</a>':tab==='factory'?'<a href="#models?type=工厂试点">工厂试点案例 →</a>':tab==='network'?'<a href="#events?view=companies">参会企业与项目 →</a>':'<a href="#events?view=sources">大会原文 →</a>'
 app.innerHTML='<section class="tm-view rs-view"><a href="#library">← 专题资料</a>'+pageTitle(name,desc)+(tab==='parcel'?parcelCost():'')+'<div class="tm-sheet"><div class="tm-tabs ev-tabs"><div role="group" aria-label="切换专题">'+nav+'</div>'+ref+'</div><div class="tm-pad"><div class="tm-tools"><label class="tm-search">'+searchIcon+search('搜企业、场地、工位或设备')+'</label>'+options+(groups.length>1?select('group','全部分类',groups):'')+'</div></div>'+box+'</div><div class="tm-foot"><span>按资料条目统计。不同报道中的设备数量、测试阶段和厂区范围以各自原文为准。</span>'+ref+'</div></section>'
 if(keepCost&&tab==='parcel')app.querySelector('.ec-box').replaceWith(keepCost)
 return true
}
function researchDetail(d){
 const org=d.org&&D.firms.some(x=>x.org===d.org)?d.org:''
 const cross=org?[linkedTalent(org,org+'人才地图'),meetingLink(org),...lib.studies.filter(x=>x.talent===org).map(x=>'<a href="#models?case='+x.id+'">'+esc(x.partner)+' →</a>')].join(''):''
 const refs=d.refs.map((s,i)=>'<span>'+eventSource({...s,label:(i?'补充':'出处')+' · '+s.label})+'</span>').join('')
 return '<div class="tm-body rs-detail">'+(d.body?'<p>'+esc(d.body)+'</p>':'')+
 (d.rows.length?'<dl>'+d.rows.map(([a,b])=>'<div><dt>'+esc(a)+'</dt><dd>'+esc(b)+'</dd></div>').join('')+'</dl>':'')+
 (refs?'<div class="ev-links">'+refs+'</div>':'')+(cross?'<div class="ev-foot ev-links">'+cross+'</div>':'')+'</div>'
}
function researchRows(){
 const tab=params.get('tab'), code=params.get('catalog')
 const keys=tab==='all'?Object.keys(collectionNames):indexGroups[tab][2]
 const chosen=keys.includes(code)?[code]:keys
 const rows=researchIndex.filter(x=>chosen.includes(x.code)&&has('group',x.group)&&matches(x.text+' '+x.label))
 const reset=!!(params.get('group')||params.get('q')||code)
 const head='<div class="news-stats stats ev-stats" aria-live="polite"><h2>'+rows.length+' 条资料</h2>'+(reset?'<a href="'+indexRoot(tab)+'">清除筛选</a>':'<small>展开查看项目分工与出处</small>')+'</div>'
 if(!rows.length)return head+'<div class="empty">没有符合条件的资料。</div>'
 const expanded=new Set(Array.from(document.querySelectorAll('.rs-fold[open]'),el=>el.dataset.id))
 let prev=''
 return head+rows.slice(0,limit).map(d=>{
  const line=chosen.length>1&&prev!==d.code?'<div class="rs-line"><strong>'+esc(d.label)+'</strong><a href="'+indexRoot(locateStudy(d.code))+'&amp;catalog='+d.code+'">查看本组 '+D.research[d.code].length+' 条 →</a></div>':''
  prev=d.code
  if(d.code==='picture')return line+'<article class="rs-pic"><small>'+esc(d.group)+'</small><div>'+eventSource({...d.refs[0],label:d.title})+'</div><small>'+esc(d.meta)+'</small></article>'
  return line+'<article><details class="tm-fold rs-fold" data-id="'+d.id+'"'+(expanded.has(d.id)?' open':'')+'><summary><strong>'+esc(d.title)+'</strong><span>'+esc(d.meta)+'</span><small>'+esc(d.group)+'</small>'+caret+'</summary>'+researchDetail(d)+'</details></article>'
 }).join('')+more(rows)
}
