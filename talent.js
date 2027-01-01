const lanes={A:'快递经营合作',B:'物流设备与集成合作',C:'制造应用合作'}
const tguide={
 A:'核实谁负责现场运营、谁批准改线、谁承担设备投入，以及能否安排第二个场站。',
 B:'核实谁能推荐新设备、修改整线报价、组织联调，并在下一站独立交付。',
 C:'核实谁提供样件、批准试产、定义验收指标，以及能否在另一条线复用。'
}
const chains={
 '中通':['区域项目团队','转运中心','操作与设备','对照北方总部项目和惠州、武汉等场站，核实新增设备选型与操作班组如何配合。'],
 '申通':['区域转运管理','转运中心','操作主管与供件班组','沿华北、内江、长春等场站，区分谁管产能、谁排班、谁实际操作供件台。'],
 '圆通':['省区或基地','集运中心','设备管理与出港操作','从上海无人供件、武汉扩建和廊坊设备管理了解整线改造及验收分工。'],
 '韵达':['转运中心','分拨运营','设备维保','对照上海、沈阳和新疆的作业经验，核实设备升级与旺季运维窗口。'],
 '极兔':['区域运营','转运中心或云仓','供包与设备','郑州看自动供包，昆明看转运现场，河南云仓看流水线，巴西看跨境履约。'],
 '顺丰':['科技与中转规划','区域枢纽','现场工程和运营','核对科技、区域和外包团队各自能批准的设备改造范围。'],
 '中国邮政':['寄递处理','邮区中心','运维与邮件处理','从广州现场追问人工供件与机器人协作，以及设备、外包和维护的分工。'],
 '京东物流':['国际客户及区域业务','亚洲一号与海外仓','分拣和仓储运营','国内仓看单件分离与六面读码，海外仓看客户、运营与本地实施如何协同。'],
 '希音':['区域物流','海外仓配','退货与当地承运商','波兰仓核实拣选和补货，巴西追问退货流程与第三方物流考核。'],
 '极智嘉':['行业与区域销售','渠道伙伴','方案及服务团队','从极智嘉与 SSI SCHÄFER 的同一项目交叉了解总体报价、接口联调与跨仓复制。'],
 '海柔创新':['区域业务','本地集成商','仓库实施','核实经销、整仓总包、软件和项目售后的责任分配。'],
 '海康机器人':['区域销售','视觉与移动机器人','软件集成与交付','核实如何由读码、视觉或移动机器人项目接触客户原有产线。'],
 'ABB':['区域销售','授权伙伴','客户工厂或邮政','芬兰 Posti 案例可对照原厂和 Roboco 的选型、虚拟测试及联调分工。'],
 'KUKA':['区域销售','系统伙伴','作业服务商','对照北欧系统伙伴协议、按作业服务和设备销售的不同商业路径。'],
 'Roboco':['芬兰邮政','Roboco','原厂与软件团队','从项目统筹方核实包裹分拣接口、虚拟测试和现场分工。'],
 'SSI SCHÄFER':['客户方案','项目交付','机器人伙伴','关注配套设施、机器人和仓内软件之间的实施边界。']
}

Object.assign(chains,{"神州数码":["区域渠道","行业方案","集成与售后","对照与极智嘉的合作公告，核实商机登记、联合报价、售后支持及区域伙伴的分工。"],"Dematic":["仓库运营方","整仓方案","分流与包装工位","跟踪马士基为运动品牌运营的配送中心，核实总包如何确定分流规则，哪一方承接包装站改造。"],"JOT Automation":["工厂客户","自动化集成","原厂应用团队","参考与 ABB 的分阶段交付，核实如何划分单站验证、现场验收与后续同类工位复制的责任。"],"Mission Design & Automation":["消费品工厂","项目集成","原厂认证服务","以发那科的服务认证为切入点，核实谁签维护合同、哪些故障由集成商处理、哪些由原厂接手。"],"Transsystem":["制造客户","厂内物流方案","输送线项目","沿汽车客户的输送系统项目查找区域大客户和交付岗位，核实设备供应商能否参与相邻工位改造。"],"Invar Systems":["装配工厂","仓储物流设计","输送与升降集成","从英国多楼层装配厂案例了解输送与升降设备接口，确认总包、现场操作和售后服务边界。"],"山东信捷智能装备有限公司":["包装客户","码垛项目","整线交付","沿袋装物料的输送、码垛与装车环节，查找能引入新设备的方案负责人及现场验收人员。"],"帕斯科（山东）机器人科技有限公司":["码垛设备商","安装与维保","生产现场","以存量设备的维护和配件供应为切入点，核实现场团队能否识别改造需求并引荐设备负责人。"],"上海伟晟自动化焊接技术有限公司":["焊接设备销售","工装与工艺","生产现场","从自动焊接和电池框清理装置查找工艺负责人，核实技术署名团队是否参与客户现场交付。"],"临工智能信息科技有限公司":["国际营销","行业项目","远程运维","沿数字孪生与远程运维方案，了解原厂和海外团队如何分担现场安装、联调和停机响应。"],"上海台明机电设备有限公司":["机电产品","区域经销","设备客户","从电机销售和历史代理招募记录回查渠道，确认哪些经销商仍服务自动化设备客户。"],"徽硕实业（上海）有限公司":["原厂产品线","华东经销","客户设备部","从东佑达经销名录核实当前区域授权，再查上海团队能否直接参与设备商选型与报价。"],"万里疆":["区域办事处","机电选型","本地设备商","区分虎门和珠海网点的客户覆盖范围，了解当地设备商导入新部件时谁决定选型和试样。"],"瑞松科技／飞数软件":["工艺仿真","柔性焊装","海外交付","沿墨西哥柔性焊接线项目，区分国内工艺设计和海外实施，核实机器人选型与调试的分工。"],"特鲁门（北京）科技有限公司":["工位方案","定制工作站","现场调试","从铝模板分拣和车门打磨技术线索核实是否有客户应用，再找负责试样、调试和验收的人。"],"中科微至":["快递分拣","邮政仓项目","现场联调","从华东邮政仓的大小件分流切入，核实自动矩阵与交叉带之间由谁负责供包接口和异常件回流。"],"A.G. Stacker":["瓦楞纸设备","输送系统","协作组垛","从与安川共研的自动组垛设备入手，请区域销售引荐负责输送衔接、换型和现场调试的工程团队。"],"SOMIC":["包装设备","纸板补料","控制集成","围绕安川协作臂接入包装机原有控制系统的展会方案，核实首批客户是否已试用及售后由谁负责。"],"基恩士":["区域销售","读码与视觉","现场测试","请读码器销售引荐做过快递输送线测试的应用工程师，核实高速读码、漏扫复核和集成商分工。"],"未来机器人":["海外伙伴","物料搬运","本地服务","区分当地搬运服务商与自动化集成商两类伙伴，核实无人叉车选型、现场交车和售后分别由谁承担。"],"劢微机器人":["区域代理","无人叉车","工厂接驳","对照单品代理与区域代理的服务范围，确认谁做过窄巷道搬运和装卸车衔接，谁负责到厂调试。"],"德马科技":["仓储集成","箱式输送","交叉带分拣","从得物仓的箱式输送线和环形交叉带切入，核实供包工位由谁设计、可否接入第三方抓取设备。"],"迦智科技":["工业物流","海外集成商","线边配送","结合日本集成商签约线索，核实伙伴是否实施过线边动态配送，谁负责生产指令和车辆调度对接。"],"欧姆龙":["包装自动化","设备伙伴","识别追溯","从与昆山博一机械的合作协议切入，确认包装、识别和码垛是否已有联合项目及现场验收分工。"],"智元机器人":["伙伴拓展","应用开发","物流数采","对照伙伴报备和部署支持政策，核实物流数采合作后是否形成可供伙伴试用的分拣方案。"],"华沿机器人（原大族机器人）":["机床伙伴","协作臂应用","上下料联调","围绕与新代科技的签约，核实是否已有机床上下料试点，以及夹具、机床信号和机器人由谁联调。"],"埃斯顿":["区域渠道","焊装集成商","售后服务","以汽车焊装试产案例为线索，确认哪些工艺由原厂支持，哪些由集成商调试，试产后谁驻场维保。"],"迅得机械":["电路板设备","整厂物流","多机通信","从存量产线的多品牌设备通信入手，核实与海康机器人合作中视觉识别、搬运和关节机器人如何分工。"],"京信通信":["工业物联网","仓储集成","移动机器人","从早年加入仙知机器人伙伴计划的记录入手，先确认集成业务是否延续，再找负责仓储搬运的人员。"],"海豚之星 AiTEN":["搬运渠道","窄通道方案","车辆调度","依据富士康园区交流时展示的窄通道搬运方案，核实哪些伙伴能共同完成车型选择与调度系统接入。"],"派迅智能":["汽车电子","智能料仓","线边配送","从汽车电子料仓项目追溯贴标、物料配送和余料回收流程，确认谁对接工厂生产和库存系统。"],"步科股份":["经销网络","物流与包装","运动控制","请区域经销商引荐服务过包装设备厂的应用团队，核实机器人运动控制方案由谁选型、调试和维护。"],"雷赛智能":["华北渠道","物流自动化","分拣控制","由华北经销网络追溯分拣系统开发团队，核实经销商负责供货还是参与输送节拍和控制接口联调。"],"广州数控":["数控机床","机器人应用","多臂协同","从机床上下料和多机械臂协同展示切入，核实哪些工艺已有客户现场，以及谁负责上下游设备联调。"],"优艾智合":["半导体业务","晶圆厂物流","移动操作","从晶圆厂洁净搬运要求入手，核实移动操作机器人由谁做洁净验证、设备接驳及客户现场支持。"],"云深处科技":["生态伙伴","水务巡检","现场运维","先核实水务巡检合作已推进到哪一步，再对照新加坡电缆隧道案例，了解伙伴承担的运维范围。"],"博银合创":["场景合作","荻捷工业","供包试点","从双方分拣合作签约追问首个试点场地、包裹类型和试验窗口，确认谁能协调真实包裹和现场人员。"],"荻捷工业":["物流分拣","博银合创","工位集成","围绕联合供包方案核实谁负责既有分拣线接口、抓取测试和异常件处理，是否已有可跟进的现场验证。"],"运来智能装备（无锡）":["园区物流","室内外联运","渠道合作","从无锡展示的封闭园区联运方案切入，核实与晓悟智能讨论的渠道合作是否已形成联合客户或试点。"],"杭州晓悟智能":["工厂转运","电驱车间","海外伙伴","先了解台州电驱车间转运的设备和调度分工，再核实与运来智能讨论的海外渠道能否承接同类项目。"],"南通振康焊接机电有限公司":["区域代理","焊接与切割","工艺服务","从首届经销商会议授牌的区域代理入手，确认哪些伙伴能提供焊接试样、上下料集成及售后支持。"],"木牛流马":["全国渠道","重载搬运","非标交付","结合化纤丝车搬运案例，核实渠道商如何获取客户需求、谁设计非标载具，以及方案能否跨厂复制。"],"百工汇智":["钢铁行业","云幕智造","钢卷拆包","从钢卷拆包机器人共研签约切入，核实模块开发分工、钢厂试验条件和当前验证进度。"],"艾吉威机器人":["华东渠道","无人叉车","厂商服务","从华东渠道签约伙伴中核实仍在合作的经销商，了解无人叉车交付时谁负责勘场、调度配置和维保。"],"安徽实贝自动化科技有限公司":["分拣研发","交叉带设备","现场实施","从交叉带分拣机专利和研发团队线索入手，另核实谁负责供包台改造、控制接口及现场验收。"],"华南新海（深圳）科技股份有限公司":["快递输送","模组带分拣","系统集成","从与西门子的分拣案例核实高峰包裹处理能力由谁测试，再确认模组带输送和供包设备的衔接分工。"],"深圳市中舟智能科技有限公司":["搬运定制","线边仓","夹取定位","结合夹取定位与防跌落专利，核实是否已用于发货仓或线边仓，确认定制夹具和车辆集成负责人。"],"三一机器人":["区域营销","省级经销商","工业车辆","从东莞省级经销商签约和深圳门店切入，核实哪些伙伴可对接工厂叉车项目及承担现场交付。"],"上汽":["临港基地","总装项目导入","工艺与设备","从临港基地新车型导入切入，核实哪个工段仍需人工上下料，谁能安排混线节拍验证。"],"极氪":["整车工厂","总装工艺","视觉与装配","沿混线轮胎装配追问，核实视觉团队和装配集成商如何分工，谁负责车型切换后的精度验收。"],"中创新航":["成都基地","设备导入","电池包装配","从成都基地设备配套企业了解供货范围，再确认焊接追溯或气密检测工位能否引入机器人。"],"湖北宜化":["化肥生产基地","仓储物流","包装与装车","从智慧仓库包装、码垛到装车逐段核实，找出化肥专列集中发运时仍需人工接力的工位。"],"宁福新能源":["电芯制造基地","大圆柱产线","设备维护","围绕大圆柱电芯产线，向设备维护人员核实换型、卡料和异常恢复频率，再确认改造审批人。"],"比亚迪":["汽车制造","车身焊装","工装与集成","先核实第十一事业部原焊装项目目前由谁负责，再追问柔性工装改造时集成商如何参与选型。"],"兰州石化":["储运作业区","罐区巡检","仪表与检修","围绕巡检机器人识表和阀门异常报警，核实谁负责现场复核、改造评审和检修窗口安排。"],"吉利":["整车基地","物流规划","线边配送","沿入厂到线边的物流路线核实，哪些交接点需适应多车型混线，规划和运营团队分别如何验收。"],"宁德时代":["电芯生产基地","产线改造","上料与焊接","从电芯上料和焊接线改造记录入手，核实设备故障由谁处理、哪些工位具备跨线复制条件。"],"Inland Packaging":["包装工厂","后道生产","包装与码垛","以集成商 DEVELOP 的包装码垛单元为例，核实减员后保留的人工任务及追加工位的节拍要求。"],"Atmus Filtration":["过滤产品工厂","制造工程","装配与检测","围绕装配、检测和单件追溯共用的机器人单元，核实向其他产品复制时谁负责工装改造与验收。"],"国能新疆化工":["聚烯烃生产基地","成品仓储","码垛与装车","从已自动化的装袋、码垛向后追踪，分别核实立库与装车系统投用进度及实际用工变化。"],"万邑通":["海外仓运营","洛杉矶仓","料箱系统集成","以洛杉矶仓采用海柔料箱系统为切入点，核实扩容时谁确定工位数量、谁承担现场联调。"],"谷仓海外仓":["欧洲仓运营","德国仓","出库与尾程","从德国仓出库和尾程交接追问，先确认当地是否参与机械臂试用，再找负责设备评估的团队。"],"理想汽车":["整车工厂","焊装车间","设备与调度","从发那科机器人焊装应用切入，核实焊接、送料及视觉监测的接口由谁维护，谁评估新增设备。"],"赛力斯":["整车制造","总装质量","底盘视觉检测","从底盘卡扣在线检测入手，核实异常复检和质量追溯由谁负责，再询问检测设备伙伴如何进入。"],"长城汽车":["泰州工厂","车身车间","焊装工艺","以泰州二期结构件焊接提速为线索，确认现任工艺负责人，追问哪些上下料工位仍受节拍限制。"],"东风汽车":["总装车间","线边物流","送料与主线联调","沿底盘和内饰送料机器人与主线的交接过程，核实调度接口由谁开放，谁组织停线及恢复测试。"],"奇瑞":["芜湖基地","零部件物流","承运与现场交接","从与东风物流复盘的芜湖项目切入，核实运输、卸货和入厂交接的分工，确认场内设备由谁采购。"]})
const offline=!!document.querySelector('#tmDataset')
let named=offline?JSON.parse(document.querySelector('#tmDataset').textContent):null
let mapMode=named?'people':'firms'
function chainOf(org,lane,segment){
 if(chains[org])return chains[org];
 if(org==='FANUC')return ['区域原厂','授权集成商','工厂与服务商','沿 MMCI 等伙伴的工厂案例，核实谁做方案选型、设备质保与现场维修。']
 if(org==='优傲')return ['应用拓展','UR+ 生态伙伴','终端客户','区分配件兼容认证和应用落地，核实谁负责夹具选型与工位调试。']
 if(org==='安川')return ['机器人团队','包装设备商','工厂生产线','从安川与装箱或组垛设备商的联合开发，核实本体与原设备控制系统如何协作。']
 if(org==='海康机器人')return chains[org]
 if(org==='中科微至')return ['行业方案','集成设计','现场实施','沿自动分拣、视觉读码和供包工位，查谁负责接口与项目验收。']
 if(org==='基恩士')return ['读码方案','视觉团队','客户设备部门','找能影响整线选型的技术销售，与工厂及集成商交叉核实客户归属。']
 if(org==='星动纪元')return ['生态合作','商业化团队','仓储与中转客户','区分合作签约和现场导入经验，核实能否协调第一站与后续推广。']
 if(segment==='化工')return ['生产技术','包装与仓储','码垛及装卸','沿包装、仓储、发运三道工序找操作负责人和设备选型团队，确认适用工况。']
 if(segment==='动力电池')return ['制造工程','电芯或电池包车间','工位与设备','从自动装配、转运、下线检测找设备负责人，确认试产、良率与验收门槛。']
 if(segment==='汽车工厂')return ['制造工程','焊装或总装车间','工艺与设备','区分工厂掌握的工艺需求和集成商的交付权限，核实对外合作及试产窗口。']
 return [...({A:['区域经营','站点运营','作业团队'],B:['业务拓展','方案选型','项目交付'],C:['客户工艺','设备方案','生产验证']}[lane]),tguide[lane]]
}
const publicHome='https://chunyanhehcy-hub.github.io/robot-partners/'
function road(c){return '<div class="routeflow">'+c.slice(0,3).map(esc).join('<i>›</i>')+'</div>'}
const dimensionPairs=[['lanes','lane'],['markets','market'],['areas','area'],['segments','segment'],['tiers','tier'],['families','family'],['batches','batch']]
const directionNames={A:'快递经营',B:'物流设备与集成',C:'制造应用'}
const filterIcon='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="1.8" aria-hidden="true"><path d="M3 7h4m4 0h10M3 17h10m4 0h4"/><circle cx="9" cy="7" r="2.3"/><circle cx="15" cy="17" r="2.3"/></svg>'
const searchIcon='<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="1.8" aria-hidden="true"><circle cx="10.5" cy="10.5" r="7"/><path d="m16 16 5 5"/></svg>'
const caret='<svg class="tm-caret" width="17" height="17" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><path d="m6.5 4 5 5-5 5"/></svg>'
const hasProfile=r=>r.channel==='公开职业主页'||[r.profile,r.contact?.li].some(x=>/linkedin\.com/i.test(x||''))
const originalBatches=new Set(['原始 54 人','顺丰专题 14 人','早期补充 10 人','上批区域 47 人'])

// Public views use enterprise totals and the parties named in project notices.
const projectMode=()=>route==='talent'&&params.get('view')==='projects'
const orgPage=o=>'#talent?org='+encodeURIComponent(o)
const trackPage=o=>'#talent?view=projects'+(o?'&amp;org='+encodeURIComponent(o):'')
const publicNames={
 '中国邮政':/中国邮政|(?:^|[·×、\s])[\u4e00-\u9fff]{2,5}邮政(?:集团|分公司|[·×、\s]|$)|邮区中心/,
 '京东物流':/京东物流|JD Logistics|JINGDONG Logistics/i,
 '顺丰':/顺丰|SF Express/i,'极兔':/极兔|J&T Express/i,'希音':/希音|SHEIN/i,
 '海柔创新':/海柔创新|HAI Robotics/i,'极智嘉':/极智嘉|Geekplus|Geek\+/i,
 '海康机器人':/海康机器人|Hikrobot/i,'FANUC':/发那科|FANUC/i,
 'ABB':/\bABB\b/i,'KUKA':/库卡|KUKA/i,'安川':/安川|Yaskawa/i,
 '优傲':/优傲|Universal Robots/i,'Dematic':/德马泰克|Dematic/i,
 'Mission Design & Automation':/Mission Design (?:&|and) Automation/i,
 '华沿机器人（原大族机器人）':/华沿机器人|大族机器人/,
 '中通':/中通快递|中通速递|中通集团|(?:^|\s)中通(?:$|\s)/
}
const byProject=new WeakMap()
function projectOrgs(r){
 if(byProject.has(r))return byProject.get(r)
 const names=D.firms.map(f=>f.org).filter(o=>publicNames[o]?publicNames[o].test(r.parties):r.parties.toLowerCase().includes(o.toLowerCase()))
 byProject.set(r,names)
 return names
}
let indexedNews,orgProjects
function projectsFor(org){
 if(indexedNews!==news.items){
  orgProjects=new Map()
  for(const item of [...news.items].sort((a,b)=>b.date.localeCompare(a.date))){
   for(const o of projectOrgs(item)){
    if(!orgProjects.has(o))orgProjects.set(o,[])
    orgProjects.get(o).push(item)
   }
  }
  indexedNews=news.items
 }
 return orgProjects.get(org)||[]
}
// Thin, locally drawn symbols for navigation and industry labels.
const directorySymbols={
 firms:'M3 21h18M5 21V4h10v17m0-12h4v12M8 8h1m2 0h1m-4 4h1m2 0h1m-4 4h1m2 0h1',
 projects:'M3 6a2 2 0 0 1 2-2h5l2 3h7a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM7 15l3-3 3 2 4-4',
 regions:'M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
 contacts:'M6 3h13a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1M3 8h4m-4 8h4m8-7a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0M9 17c.6-4 6.4-4 7 0',
 parcel:'m12 2 9 5v10l-9 5-9-5V7zM3 7l9 5 9-5m-9 5v10M7.5 4.5l9 5V13',
 storage:'M2 21V8l10-5 10 5v13M6 21V10h12v11M6 14h12M6 18h12',
 conveyor:'M5 14h14a3 3 0 0 1 0 6H5a3 3 0 1 1 0-6M7 14V4h10v10m-5-10v4M6 17h.1m5.9 0h.1m5.9 0h.1',
 network:'M9 3h6v6H9zM3 15h6v6H3zm12 0h6v6h-6zm-3-6v3m-6 3v-3h12v3',
 arm:'M3 21h12M6 21l2-7m4 7-1-7M7 12a2.5 2.5 0 1 0 5 0 2.5 2.5 0 1 0-5 0m1-2L14 4a2.5 2.5 0 1 1 3 3l-5 6m5-7 3 4-2 2m2-2 2 2',
 vehicle:'M3 17v-5l3-7h12l3 7v5H3Zm1-6h16M6 14h1m10 0h1M5 17v2m14-2v2',
 factory:'M3 21V10l6 3V8l6 3V3h4l2 18H3Zm4-4h1m3 0h1m3 0h1',
 battery:'M4 6h15v12H4zM22 10v4M12 9l-2 3h3l-2 3',
 chemistry:'M9 3h6m-5 0v7l-6 9a1.4 1.4 0 0 0 1.3 2h13.4a1.4 1.4 0 0 0 1.3-2l-6-9V3m-6 12h8',
 check:'M4 12l5 5L20 6'
}
const directoryIcon=key=>'<svg class="dir-icon" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linejoin="round" stroke-linecap="round" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="'+directorySymbols[key]+'"/></svg>'
function industryMark(x){
 const key=({'快递分拣':'parcel','电商与仓储':'storage','物流设备':'conveyor','集成商与渠道':'network','机器人与装备':'arm','汽车工厂':'vehicle','动力电池':'battery','化工':'chemistry'})[Object.keys(x.segments)[0]]||'factory'
 return '<span class="dir-industry" data-symbol="'+key+'">'+directoryIcon(key)+'</span>'
}
function directoryFilters(firms,extra,options,open,tabs){
 const active=extra.filter(([k])=>params.get(k)&&!(k==='markets'&&params.get(k)==='国内及跨区'))
 if(directionNames[params.get('lanes')])active.unshift(['lanes','合作方向'])
 const tokens=active.map(([k,label])=>'<button class="tm-token" data-key="'+k+'" data-v="" aria-label="移除'+label+'筛选">'+esc(k==='lanes'?directionNames[params.get(k)]:params.get(k))+' <span>×</span></button>').join('')
 const count=firms.reduce((sum,x)=>sum+x.amount,0)
 const note='<span id="dir-matches">'+firms.length+' 家企业 · '+count+' 条线索</span>'
 app.innerHTML='<section class="tm-view dir-view">'+publicHeading(note,'firms')+
 '<div class="tm-sheet"><div class="tm-pad"><div class="tm-tools"><label class="tm-search">'+searchIcon+search('搜企业、项目或电话')+'</label>'+
 select('segments','全部行业',options(3))+select('areas','全部区域',options(2))+
 '<button id="tmToggle" aria-label="更多筛选" aria-controls="extraFilters" aria-expanded="'+open+'">'+filterIcon+'<span>更多筛选</span>'+(active.length?'<b>'+active.length+'</b>':'')+'</button></div>'+
 '<div id="extraFilters"'+(open?'':' hidden')+'><div class="tm-tabs"><div role="group" aria-label="合作方向">'+tabs+'</div></div><div class="tm-extra">'+extra.map(([k,l,values])=>'<label>'+l+select(k,'全部'+l,values)+'</label>').join('')+'</div></div>'+
 '<div class="dir-bar">'+marketButtons()+'<div class="tm-active" id="tmActive"'+(params.toString()?'':' hidden')+'><button class="tm-reset" data-clear>清空筛选</button></div></div>'+
 (tokens?'<div class="tm-active dir-tokens">'+tokens+'</div>':'')+'</div>'+box+'</div></section>'
}

function mapNavigation(active){
 const links=[['firms','#talent','企业与组织',D.firms.length],['projects',trackPage(''),'项目跟踪',news.items.length],['regions','#regions','区域岗位',teams.length]]
 return '<div class="map-nav" role="group" aria-label="人才地图视图">'+links.map(([id,href,label,n])=>'<a href="'+href+'" '+(id===active?'aria-current="page"':'')+'>'+directoryIcon(id)+label+(id==='firms'?'':' <span data-total="'+id+'">'+n+'</span>')+'</a>').join('')+'</div>'
}
function publicHeading(note,tab){
 return '<div class="tm-heading dir-heading"><div><h1>人才地图</h1><p class="meta">'+note+'</p></div><div class="tm-actions"><a class="roster-access" href="https://partner-directory.experttoad257.chatgpt.site/" rel="noreferrer noopener" referrerpolicy="no-referrer">实名联系方式<span>内部</span></a><a class="biz-action" href="business.html">'+directoryIcon('contacts')+'企业联系方式</a></div></div>'+mapNavigation(tab)
}
const domesticTotal=f=>f.markets['国内及跨区']||0
const foreignTotal=f=>f.amount-domesticTotal(f)
const orgCountShown=f=>params.get('markets')?f.markets[params.get('markets')]||0:params.get('scope')==='abroad'?foreignTotal(f):f.amount
function marketButtons(){
 const active=params.get('scope')==='abroad'||['中国企业出海','海外本地企业'].includes(params.get('markets'))?'abroad':params.get('markets')==='国内及跨区'?'cn':''
 return '<div class="tm-coverage market-pick"><div role="group" aria-label="市场范围">'+[['','全部'],['cn','国内及跨区'],['abroad','海外']].map(([k,t])=>'<button type="button" data-key="coverage" data-v="'+k+'" aria-pressed="'+(active===k)+'">'+t+'</button>').join('')+'</div><button type="button" class="dir-biz" data-key="withBiz" aria-pressed="'+!!params.get('withBiz')+'" data-v="'+(params.get('withBiz')?'':'yes')+'">'+directoryIcon('check')+'有联系方式</button></div>'
}
function projectSummary(org){
 const rows=projectsFor(org)
 if(!rows.length)return ''
 return '<div class="map-related"><div><h3>企业项目进展</h3><a href="'+trackPage(org)+'">查看全部 '+rows.length+' 条 →</a></div>'+rows.slice(0,3).map(r=>'<div><time>'+esc(r.date)+'</time><span class="stage" data-stage="'+esc(r.stage)+'">'+esc(r.stage)+'</span>'+external(r.url,r.title+' ↗')+'</div>').join('')+'</div>'
}
function trackQuestion(r){
 const t=[r.title,r.summary].join(' ')
 if(/外包|承包商|承包方/.test(t))return ['生产外包采购、场站运营','谁承担设备投入，按人时还是按件结算，谁负责故障停机？']
 if(/供包|供件|分拣|分拨|邮区/.test(t))return ['中转场运营、工业工程、自动化设备','谁决定供包台改造，谁对节拍、异常件处理和验收负责？']
 if(/装车|卸车|装卸|码垛|拆垛/.test(t))return ['仓储运营、设备工程、项目交付','装卸或码垛涉及哪些物料，设备由谁集成和维护？']
 if(/质检|焊接|焊装|装配|上下料|上料|质控/.test(t))return ['制造工艺、设备工程、集成项目管理','谁负责试样、产线联调及验收，工厂能否在其他工位复用？']
 if(r.category==='渠道合作'||/海外仓|仓储|集成商/.test(t))return ['区域渠道、方案集成、现场交付','谁向客户报价，谁做系统对接和当地售后？']
 return ['项目管理、设备选型与现场实施','谁决定方案，公开进展之后还需要哪些交付与验证工作？']
}
function projectHome(){
 const orgs=D.firms.map(f=>f.org).filter(o=>projectsFor(o).length||o===params.get('org')).sort((a,b)=>a.localeCompare(b,'zh-CN'))
 const stages=['招标','中标','签约','订单','试点','交付','验收','投产','扩建','发布']
 app.innerHTML='<section class="tm-view dir-tracking">'+publicHeading('按公开项目查找企业与岗位','projects')+
 '<div class="tm-sheet"><div class="tm-pad"><div class="tm-tools"><label class="tm-search">'+searchIcon+search('搜企业、项目、地点或岗位')+'</label>'+select('org','全部企业',orgs)+select('stage','全部阶段',stages)+clearBtn+'</div></div>'+
 '<div class="tm-coverage market-pick">'+['全部项目','国内项目','海外项目'].map((t,i)=>'<button data-key="where" data-v="'+(i?t:'')+'" aria-pressed="'+((params.get('where')||'')===(i?t:''))+'">'+t+'</button>').join('')+'<span id="status">上次检索　'+stamp()+'（北京时间）</span></div>'+box+'</div><div class="tm-foot">按参与方名称关联企业，岗位方向为寻访建议。项目进展以原文为准。<a href="#updates">行业动态 →</a></div></section>'
}
function projectRows(){
 const org=params.get('org')
 const found=(org?projectsFor(org):news.items).filter(r=>has('stage',r.stage)&&has('where',flag('海外项目',r)?'海外项目':'国内项目')&&matches([r.title,r.summary,r.parties,r.source,r.date,...projectOrgs(r),...trackQuestion(r)].join(' ')))
 found.sort((a,b)=>Number(flag('海外项目',a))-Number(flag('海外项目',b))||b.date.localeCompare(a.date))
 return '<div class="news-stats stats"><h2>项目进展 <span class="count">'+found.length+'</span></h2><small>国内优先 · 按发布日期排序</small></div>'+(found.length?found.slice(0,limit).map(r=>{
  const [roles,ask]=trackQuestion(r),names=projectOrgs(r)
  return '<article class="map-project"><div class="mp-fact"><div class="dispatch-meta"><time>'+esc(r.date)+'</time><span class="stage" data-stage="'+esc(r.stage)+'">'+esc(r.stage)+'</span><span>'+esc(r.parties)+'</span></div><h3>'+external(r.url,r.title)+'</h3><p>'+esc(r.summary)+'</p>'+newsVerification(r)+external(r.url,r.source+' · 阅读原文 ↗')+'</div><div class="mp-roles"><small>建议关注的岗位</small><strong>'+esc(roles)+'</strong><p>'+esc(ask)+'</p><div>'+(names.length?names.map(o=>'<a href="'+orgPage(o)+'">'+esc(o)+' · 查团队 →</a>').join(''):'<small>暂未匹配到地图企业</small>')+'</div></div></article>'
 }).join('')+more(found):empty)
}

function talent(){
 if(projectMode())return projectHome()
 const firms=fullRoster(),orgCount=firms.length,peopleCount=firms.reduce((n,x)=>n+x.amount,0)
 const isP=mapMode==='people', list=isP?named:firms
 const open=$('#tmToggle')?.getAttribute('aria-expanded')==='true'
 const keys=dimensionPairs.map(x=>x[+isP])
 const orgs=firms.map(r=>r.org).sort((a,b)=>a.localeCompare(b,'zh-CN'))
 const options=i=>unique(list.flatMap(r=>isP?[r[keys[i]]]:Object.keys(r[keys[i]]))).sort((a,b)=>a.localeCompare(b,'zh-CN'))
 const extra=[['org','企业',orgs],[keys[1],'市场',options(1)],[keys[4],'岗位层级',options(4)],[keys[5],'团队职能',options(5)],[keys[6],'来源批次',['原有名单','新增名单',...options(6)]]]
 if(isP)extra.push(['intent','沟通顺序',unique(named.map(x=>x.intent))],['channel','联络入口',unique(named.map(x=>x.channel))],['proof','核验情况',unique(named.map(x=>x.verify?.strength||'待核实'))])
 else extra.push(['min','线索覆盖',['已达 3 人','不足 3 人']])
 const active=extra.filter(([k])=>params.get(k))
 const tabs=[['','全部方向'],...Object.entries(directionNames)].map(([k,n])=>'<button type="button" data-key="'+keys[0]+'" data-v="'+k+'" aria-pressed="'+((params.get(keys[0])||'')===k)+'">'+n+'</button>').join('')
 if(!named)return directoryFilters(firms,extra,options,open,tabs)
 const modeButton=(isP?'<button id="firms">企业与组织</button>':named?'<button id="names">人员联系方式</button>':'')+'<a class="biz-action" href="business.html">企业联系方式 →</a>'
 const file=named?'':mapNavigation('firms'),help=''
 const area=named?'<a href="#regions">区域项目索引 →</a>':''
 const selected=active.map(([k,label])=>'<button class="tm-token" data-key="'+k+'" data-v="" aria-label="移除'+label+'筛选">'+esc(params.get(k))+' <span>×</span></button>').join('')
 app.innerHTML='<section class="tm-view"><div class="tm-heading"><div><h1>'+(isP?'人员联系方式':'人才地图')+'</h1><p class="meta">'+orgCount+' 家企业及业务主体　·　'+peopleCount+' 条人才线索</p></div><div class="tm-actions">'+modeButton+(offline?'<span class="local-only">仅本地</span>':named?'<button id="clearPrivate">关闭实名版</button>':'')+'</div></div>'+file+
 '<div class="tm-sheet"><div class="tm-tabs"><div role="group" aria-label="合作方向">'+tabs+'</div>'+area+'</div>'+
 '<div class="tm-pad"><div class="tm-tools"><label class="tm-search">'+searchIcon+search(isP?'搜姓名、项目、城市、企业、电话或邮箱':'搜企业、项目、区域、职能或商务电话')+'</label>'+select(keys[3],'全部行业',options(3))+select(keys[2],'全部区域',options(2))+
 '<button id="tmToggle" aria-controls="extraFilters" aria-expanded="'+open+'">'+filterIcon+'更多筛选'+(active.length?' ('+active.length+')':'')+'</button></div>'+
 '<div class="tm-extra" id="extraFilters"'+(open?'':' hidden')+'>'+extra.map(([k,l,a])=>'<label>'+l+select(k,'全部'+l,a)+'</label>').join('')+'</div>'+
 '<div class="tm-active" id="tmActive"'+(params.toString()?'':' hidden')+'>'+selected+'<button class="tm-reset" data-clear>清空筛选</button></div></div>'+(isP?'<div class="tm-coverage"><button data-key="dial" data-v="'+(params.get('dial')?'':'yes')+'" aria-pressed="'+!!params.get('dial')+'">有电话 · '+named.filter(x=>x.contact?.phone).length+'</button><button data-key="profile" data-v="'+(params.get('profile')?'':'yes')+'" aria-pressed="'+!!params.get('profile')+'">职业主页 · '+named.filter(hasProfile).length+'</button><button data-key="proof" data-v="'+(params.get('proof')==='双源核对'?'':'双源核对')+'" aria-pressed="'+(params.get('proof')==='双源核对')+'">双源核对 · '+named.filter(x=>x.verify?.strength==='双源核对').length+'</button><span>展开可见出处、核验依据和追问。</span></div>':marketButtons())+box+'</div>'+
 '<div class="tm-foot">'+(isP?'号码未拨测。职业主页及来源供核对身份，未核实的微信不展示。':'企业按集团和曾用名归并。各筛选维度按企业统计，线索数按所选市场汇总。展开查看职能、项目来源和合作路径。')+help+area+'</div></section>'
}
function tmStats(list,label){
 const unit=mapMode==='people'?'条':'家'
 return '<div class="stats tm-stats" aria-live="polite"><h2>'+label+' <span class="count">'+list.length+'</span></h2><span>匹配 '+list.length+' '+unit+'</span></div>'
}
function tmGrid(kind,head,content){
 return '<div class="tm-directory '+kind+'"><div class="tm-rail" aria-hidden="true">'+head.map(t=>'<span>'+t+'</span>').join('')+'</div>'+content+'</div>'
}
function tmMetric(key,values){
 return '<div><dt>'+key+'</dt><dd>'+Object.entries(values).map(([k,v])=>esc(k)+' '+v).join('　')+'</dd></div>'
}
function tmNames(values,cap=2){
 let a=Object.keys(values).sort((k,l)=>values[l]-values[k])
 if(a.length>1)a=a.filter(x=>x!=='待核实')
 return esc(a.slice(0,cap).join('、'))
}
function memberList(org){
 if(!named)return ''
 let aa=named.filter(r=>r.org===org), tags=unique(aa.map(r=>r.family))
 return '<details class="orgTree"><summary>查看组织与人员分工 · '+aa.length+' 人</summary><small>按公开职能分组，跨时间记录不表示同时任职或直接汇报。</small>'+tags.map(k=>'<div class="branch"><b>'+esc(k)+'</b>'+aa.filter(x=>x.family===k).map(x=>'<p>'+esc(x.name)+'　'+esc(x.role)+(x.date?' · '+esc(x.date):'')+'</p>').join('')+'</div>').join('')+'</details>'
}
const businessOf=org=>(D.business||[]).filter(c=>c.org===org)
function directBiz(org){
 const a=businessOf(org)
 return a.map(c=>'<span class="comm-item" data-kind="'+esc(c.kind)+'"><small>'+esc(c.kind)+'</small>'+(c.type==='官网'?external(c.url,c.value+' ↗'):'<span class="comm-pair"><span>'+esc(c.value)+'</span><button type="button" class="comm-copy" data-value="'+esc(c.value)+'" aria-label="复制'+esc(c.org+c.type)+'">复制</button></span>')+'</span>').join('')||'<small aria-label="联系方式待补充">—</small>'
}
function firmPanels(){
 const term=(params.get('q')||'').trim().toLocaleLowerCase()
 const exact=D.firms.find(x=>x.org.toLocaleLowerCase()===term)
 let f=fullRoster().filter(x=>(!exact||x.org===exact.org)&&(params.get('scope')!=='abroad'||foreignTotal(x)>0)&&(!params.get('withBiz')||businessOf(x.org).length)&&has('org',x.org)&&matches([x.org,...projectsFor(x.org).map(r=>r.title+' '+r.parties),...businessOf(x.org).flatMap(r=>[r.value,r.value.replace(/[^0-9]/g,''),r.purpose,r.channel,r.kind]),...['areas','segments','families','markets','tiers'].flatMap(k=>Object.keys(x[k])),...chainOf(x.org,Object.keys(x.lanes)[0],Object.keys(x.segments)[0])].join(' '))&&(!params.get('min')||(params.get('min')==='已达 3 人')===(orgCountShown(x)>=3))&&['lanes','markets','areas','segments','tiers','families','batches'].every(k=>!params.get(k)||(k==='batches'&&['原有名单','新增名单'].includes(params.get(k))?Object.keys(x.batches).some(s=>originalBatches.has(s)===(params.get(k)==='原有名单')):x[k][params.get(k)])))
 const foreignOnly=params.get('scope')==='abroad'||['中国企业出海','海外本地企业'].includes(params.get('markets'))
 f.sort((a,b)=>(foreignOnly?0:Number(!domesticTotal(a))-Number(!domesticTotal(b)))||orgCountShown(b)-orgCountShown(a)||a.org.localeCompare(b.org,'zh-CN'))
 const counter=$('#dir-matches')
 if(counter)counter.textContent=f.length+' 家企业'+(Array.from(params.keys()).every(k=>['markets','scope','withBiz','org','min'].includes(k))?' · '+f.reduce((n,x)=>n+orgCountShown(x),0)+' 条线索':'')
 const expanded=new Set(Array.from(document.querySelectorAll('.tm-firm[open]'),d=>d.dataset.org))
 const table=tmGrid('tm-companies',['企业','主要职能与区域','最新项目','公开联系方式','线索',''],f.map(x=>{
  const c=chainOf(x.org,Object.keys(x.lanes)[0],Object.keys(x.segments)[0])
  const cases=companyCases(x.org)+(typeof meetingLink==='function'?meetingLink(x.org):'')+(typeof researchLink==='function'?researchLink(x.org):'')
  const areas=Object.keys(x.areas).sort((a,b)=>x.areas[b]-x.areas[a]).filter(a=>a!=='待核实')
  const area=esc(areas.slice(0,2).join('、')||'待核实')
  const jobs=projectsFor(x.org),recent=jobs[0]
  const project=recent?'<span class="org-project"><span class="dir-milestone"><span class="stage" data-stage="'+esc(recent.stage)+'">'+esc(recent.stage)+'</span><time>'+esc(recent.date)+'</time></span><a href="'+trackPage(x.org)+'">'+esc(recent.title)+'</a></span>':'<span class="org-project dir-none"><small aria-label="暂无关联动态">—</small></span>'
  const links=(named?'<button data-showorg="'+esc(x.org)+'">查看该企业人选</button>':'')+cases
  return '<article><details class="tm-fold tm-firm" data-org="'+esc(x.org)+'"'+(expanded.has(x.org)||params.get('org')===x.org?' open':'')+'><summary class="tm-rail"><span class="org-label">'+industryMark(x)+'<span><strong>'+esc(x.org)+'</strong><small>'+tmNames(x.segments)+'</small></span></span><span class="org-role">'+tmNames(x.families,1)+'<small>'+area+'</small></span>'+project+'<span class="org-comm'+(businessOf(x.org).length?'':' dir-none')+'">'+directBiz(x.org)+'</span><b class="dir-count" aria-label="'+orgCountShown(x)+' 条线索">'+orgCountShown(x)+'</b>'+caret+'</summary>'+
  '<div class="tm-body"><div class="tm-columns"><section><h3>建议走访顺序</h3>'+road(c)+'<p>'+esc(c[3])+'</p></section><section><h3>企业全部线索</h3><dl>'+tmMetric('团队职能',x.families)+tmMetric('岗位层级',x.tiers)+tmMetric('区域分布',x.areas)+tmMetric('行业分布',x.segments)+tmMetric('合作方向',Object.fromEntries(Object.entries(x.lanes).map(([k,v])=>[lanes[k],v])))+tmMetric('来源批次',x.batches)+'</dl></section></div>'+projectSummary(x.org)+(businessOf(x.org).length?'<a class="deep" href="business.html#'+encodeURIComponent(x.org)+'">该企业的公开商务入口 →</a>':'<small>企业商务入口待核实</small>')+memberList(x.org)+(links?'<div class="row">'+links+'</div>':'')+'</div></details></article>'
 }).join(''))
 return tmStats(f,'企业与组织')+(f.length?table:empty)
}
function companyCases(org){
 let studies=lib.studies.filter(x=>x.talent===org||x.partner.includes(org))
 return studies.map(study=>'<a href="'+(offline&&!D.research?publicHome:'')+'#models?case='+encodeURIComponent(study.id)+'">'+esc(studies.length>1?study.partner:'合作案例')+'</a>').join('')
}
function fullRoster(){
 if(!named)return D.firms
 const out=new Map()
 for(const r of named){
  if(!out.has(r.org))out.set(r.org,{org:r.org,amount:0,...Object.fromEntries(dimensionPairs.map(([k])=>[k,Object.create(null)]))})
  const f=out.get(r.org);f.amount++
  for(const [k,col] of dimensionPairs){let v=r[col]||'待核实';f[k][v]=(f[k][v]||0)+1}
 }
 return [...out.values()]
}
function recordLinks(r){
 const c=r.contact||{},refs=new Map()
 function link(url,title){
  if(!/^https:\/\//.test(url)||refs.has(url))return
  refs.set(url,external(url,title+' ↗'))
 }
 for (const l of r.verify?.links||[])link(l.url,l.title)
 link(c.link,'业务电话出处')
 link(r.profile,r.profile?.includes('linkedin.com')?'职业主页 · 待核':'业务资料')
 link(c.li,'职业主页 · 待核')
 for(const l of r.refs||[])link(l.url,l.title)
 link(r.source,'原始报道');link(r.source2,'补充资料');link(r.source3,'第三出处')
 for(const [i,u] of (r.originLinks||[]).entries()){
  if(/^http:\/\//.test(u))refs.set(u,'<a href="'+esc(u)+'" target="_blank" rel="noopener noreferrer">历史链接（HTTP，待核实）↗</a>')
  else link(u,'原表来源 '+(i+1))
 }
 for(const [i,u] of (r.extraSources||[]).entries())link(u,'关联资料 '+(i+1))
 return [...refs.values()].join('')||'<small>原文待补，暂不能独立确认。</small>'
}
function phoneCell(r){
 const c=r.contact||{}, fields=[]
 if(c.phone){
  const nums=String(c.phone).split('、').map(value=>{
   const phone=value.trim(), ext=phone.match(/^(0[0-9]{2,3}-[0-9]{7,8})-([0-9]{1,6})$/)
   const dial=(ext?ext[1]:phone).replace(/[^0-9+]/g,'')+(ext?';ext='+ext[2]:'')
   return r.channel==='项目限定'?esc(phone):'<a href="tel:'+dial+'" aria-label="拨打 '+esc(phone)+'">'+esc(phone)+'</a>'
  })
  fields.push('<span class="tm-number">'+nums.join('<br>')+'</span><small>'+esc(r.channel==='项目限定'?'仅限原项目':r.phoneNote?.startsWith('原资料')?'原号码待复核':'署名业务电话')+'</small>')
 }
 if(c.email)fields.push('<a class="personmail" href="mailto:'+esc(encodeURI(c.email))+'">'+esc(c.email)+'</a>')
 if(c.wx)fields.push('<small>工作微信　'+esc(c.wx)+'</small>')
 const profile=c.li||r.profile||(r.channel==='公开职业主页'?[r.source,r.source2,r.source3].find(x=>/linkedin\.com\/in\//.test(x||'')):null)
 if(profile&&/^https:/.test(profile))fields.push(external(profile,profile.includes('linkedin.com')?'领英主页 ↗':'业务资料 ↗'))
 return fields.length?fields.join(''):'<span class="tm-dash">待核实</span>'
}
function recordDetail(r){
 const c=r.contact||{}, v=r.verify||{}
 const pieces=[
  ['披露日期',r.date||r.auditDate||'待核实'],['个人与职务',v.identity||r.co+' · '+r.role],
  ['项目情况',r.project],['交付分工',v.delivery||r.directory?.person||r.participation||'个人交付范围待核实'],
  ['核验说明',v.check||'按原文确认任职时间及项目职责。'],
  ['合作单位',r.partners||r.cooperation],['工厂或现场',r.site],['企业项目',r.orgCase],
  ['电话核对',r.phoneNote],['公开工作邮箱',c.email],['公开业务微信',c.wx],['建议追问',r.topic]
 ]
 const cases=(r.cases||[]).map(z=>'<li><b>'+esc(z[0])+'</b>　'+esc(z[1])+'<p>'+esc([z[5],z[6],z[3]].filter(Boolean).join(' · '))+'</p><div class="row">'+external(z[4],z[2]||'项目来源')+external(z[8],z[7]||'补充出处')+'</div></li>').join('')
 const org=(r.orgReferences||[]).map(z=>'<li>'+esc(z[1])+' '+external(z[2],z[0])+'</li>').join('')
 return '<div class="tm-body person-body"><div class="tm-columns"><section><h3>'+esc(r.name)+' · '+esc(r.co)+'</h3><p>'+esc([r.role,r.date||r.auditDate,r.place||r.area,r.batch].filter(Boolean).join('　'))+'</p><dl>'+pieces.filter(x=>x[1]).map(([k,t])=>'<div><dt>'+esc(k)+'</dt><dd>'+esc(t)+'</dd></div>').join('')+'</dl></section><section><h3>来源与交叉核验</h3><div class="tm-refs">'+recordLinks(r)+companyCases(r.org)+'</div>'+(cases?'<h3>项目记录</h3><ol>'+cases+'</ol>':'')+(org?'<h3>企业资料</h3><ol>'+org+'</ol>':'')+'</section></div></div>'
}
function personPanels(){
 const checkKey=r=>r.verify?.strength||'待核实'
 const rows=named.filter(r=>['org','market','tier','family','segment','area','intent','lane','channel'].every(k=>has(k,r[k]))&&has('proof',checkKey(r))&&(!params.get('profile')||hasProfile(r))&&(!params.get('dial')||r.contact?.phone)&&(!params.get('batch')||(params.get('batch')==='原有名单'?!r.new:params.get('batch')==='新增名单'?!!r.new:params.get('batch')===r.batch))&&matches([r.name,r.co,r.org,r.otherOrg,r.focus,r.place,r.zone,r.site,r.partners,r.cooperation,r.participation,r.role,r.project,r.topic,r.date,r.segment,r.market,r.area,r.family,r.verify?.delivery,r.orgCase,r.contact?.phone,r.contact?.email,r.contact?.wx,r.profile,(r.cases||[]).map(c=>[c[0],c[1],c[3],c[5],c[6]].join(' ')).join(' ')].join(' ')))
 const order=r=>r.channel==='项目限定'? -1:r.channel==='署名业务电话'?(r.org==='中科微至'||r.org==='三一机器人'||r.org==='安徽实贝自动化科技有限公司'?0:r.area==='海外'?2:1):r.contact?.email?4:(r.profile||r.contact?.li)?5:6
 rows.sort((a,b)=>order(a)-order(b))
 const expanded=new Set(Array.from(document.querySelectorAll('.tm-person[open]'),d=>d.dataset.person))
 const heading=['姓名 / 区域','企业与岗位','联系方式','项目与交付','交叉核验','']
 const table=tmGrid('tm-people',heading,rows.map(r=>{
  const v=r.verify||{},label=checkKey(r),position=r.place||r.area
  const scope=r.project||r.orgCase||v.delivery||r.directory?.person||'待核实'
  const delivery=v.delivery&&v.delivery!==scope?v.delivery:r.participation&&r.participation!==scope&&v.stage!==r.participation?r.participation:v.delivery===scope?'':'个人交付范围待核实'
  return '<article class="person"><details class="tm-fold tm-person" data-person="'+esc([r.name,r.co,r.role,r.project].join('|'))+'"'+(expanded.has([r.name,r.co,r.role,r.project].join('|'))?' open':'')+'><summary class="tm-rail"><span><strong>'+esc(r.name)+'</strong><small>'+esc(r.area)+'</small></span><span class="tm-position">'+esc(r.co)+'<small>'+esc(r.role)+'</small></span><span class="tm-phone">'+phoneCell(r)+'</span><span class="tm-work">'+(v.stage?'<b>'+esc(v.stage)+'</b>':'')+esc(scope)+(delivery?'<small class="tm-handover">交付分工　'+esc(delivery)+'</small>':'')+'</span><span class="tm-proof" data-mark="'+esc(label)+'">'+esc(label)+'<small>查看依据</small></span>'+caret+'</summary>'+recordDetail(r)+'</details></article>'
 }).join(''))
 return tmStats(rows,'人才总表')+(rows.length?table:empty)
}
function talentResults(){
 if(projectMode())return projectRows()
 const active=$('#tmActive');if(active)active.hidden=!params.toString()
 return mapMode==='people'?personPanels():firmPanels()
}
function mapReset(mode,org,keep=true){
 const next=new URLSearchParams()
 if(keep){
  const isP=mode==='people'
  for(const [plural,singular] of dimensionPairs){
   const value=params.get(isP?plural:singular)
   if(value)next.set(isP?singular:plural,value)
  }
  if(isP&&params.get('q'))next.set('q',params.get('q'))
 }
 if(org)next.set('org',org)
 mapMode=mode;params=next;limit=18;render();window.scrollTo(0,0)
}
function toggleExtra(b){
 const open=b.getAttribute('aria-expanded')!=='true'
 b.setAttribute('aria-expanded',String(open))
 $('#extraFilters').hidden=!open
}
app.addEventListener('click',event=>{
 const b=event.target.closest('button');if(!b)return
 if(b.id==='names'&&named)mapReset('people',params.get('org'))
 if(b.id==='firms')mapReset('firms',params.get('org'))
 if(b.dataset.showorg)mapReset('people',b.dataset.showorg,false)
 if(b.id==='clearPrivate'){named=null;mapReset('firms',null,false);if(!offline)history.replaceState(null,'','#talent')}
 if(b.id==='tmToggle')toggleExtra(b)
})

document.addEventListener('click',async ev=>{
 const b=ev.target.closest('button[data-value]');if(!b)return
 ev.preventDefault()
 const v=b.dataset.value,orig=b.textContent
 try{
  try{await navigator.clipboard.writeText(v)}
  catch{const a=document.createElement('textarea');a.value=v;a.style.cssText='position:fixed;left:-9999px;top:0';document.body.appendChild(a);a.select();let ok=false;try{ok=document.execCommand('copy')}finally{a.remove();b.focus()}if(!ok)throw Error()}
  b.textContent='已复制'
 }catch{b.textContent='请选中复制'}
 setTimeout(()=>{b.textContent=orig},1400)
})
