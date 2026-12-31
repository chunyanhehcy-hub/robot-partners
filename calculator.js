function parcelCost(){
  const groups=[
    ['供件与人工',[
      ['flow','来件量','件/时',1,100000,1],['hours','每日作业','小时',0.1,24,0.1],
      ['days','年作业天数','天',1,366,1],['wage','用工成本','元/人时',0.01,5000,0.01],
      ['speed','人工供件','件/人时',1,50000,1]]],
    ['机器人翻面',[
      ['flip','翻面供件','件/时',0,50000,1],['up','设备可用率','%',0,100,0.1],
      ['assist','人工值守占比','%',0,100,0.1],['life','设备分摊年限','年',1,30,1],
      ['cost','整机投入','万元',0,5000,0.01],['fee','运维及能耗','万元/年',0,5000,0.01]]],
    ['加装底扫（选填）',[
      ['scan','底扫供件','件/时',0,50000,1],['add','底扫追加投入','万元',0,5000,0.01],
      ['extra','新增运维及能耗','万元/年',0,5000,0.01]]]
  ];
  return `<details class="ec-box"><summary>每千件供包成本试算</summary>
  <div class="ec-body"><div class="ec-top"><small>按单个工位填写，结果随输入更新。数据仅在本页计算。</small><button type="button" class="ec-reset">清空</button></div>
  ${groups.map(([title,fields])=>`<fieldset class="ec-group"><legend>${title}</legend><div class="ec-grid">${fields.map(([k,name,unit,min,max,step])=>`<label>${name}（${unit}）<input type="number" inputmode="${step===1?'numeric':'decimal'}" autocomplete="off" data-ec="${k}" min="${min}" max="${max}" step="${step}"></label>`).join('')}</div></fieldset>`).join('')}
  <div class="ec-results" aria-live="polite">${['人工供件','机器人翻面','机器人底扫'].map(name=>`<div><span>${name}</span><strong>—</strong><small>元/千件</small></div>`).join('')}</div>
  <small class="ec-status" role="status">先填供件与人工，再补充设备参数对比。</small>
  <small class="ec-note">每千件成本 =（年人工费 + 年运维费 + 设备投入 ÷ 分摊年限）÷ 年来件量 × 1,000，费用统一换算为元。设备投入含安装集成，按零残值分摊。</small>
  <small class="ec-note">两种设备共用可用率和值守占比。设备速度按运行时的合格件数填写，乘可用率后不足的部分由人工补齐。值守另按一名员工的工时占比计费。</small></div></details>`;
}
function ecRefresh(box){
  const p={},status=box.querySelector('.ec-status');
  let warning='';
  for(const el of box.querySelectorAll('input[data-ec]')){
    const invalid=el.validity&&!el.validity.valid;
    if(invalid&&!warning)warning=el.parentElement.textContent+'请填 '+el.min+' 至 '+el.max+'，步长 '+el.step+'。';
    p[el.dataset.ec]=invalid||!el.value?NaN:Number(el.value);
    if(invalid)el.setAttribute('aria-invalid','true');else el.removeAttribute('aria-invalid');
  }
  const hours=p.hours*p.days,volume=p.flow*hours;
  const costs=[0,p.flip,p.scan].map((rate,i)=>{
    const effective=i?Math.min(rate*p.up/100,p.flow):0;
    const labor=((p.flow-effective)/p.speed+(i?p.assist/100:0))*hours*p.wage;
    const equipment=i?((p.cost+(i===2?p.add:0))/p.life+p.fee+(i===2?p.extra:0))*10000:0;
    return (labor+equipment)*1000/volume;
  });
  box.querySelectorAll('.ec-results strong').forEach((out,i)=>{
    out.textContent=Number.isFinite(costs[i])?costs[i].toLocaleString('zh-CN',{minimumFractionDigits:2,maximumFractionDigits:2}):'—';
  });
  status.textContent=warning||(!Number.isFinite(costs[0])?'先填供件与人工，再补充设备参数对比。':!Number.isFinite(costs[1])?'补全机器人参数即可比较成本。':!Number.isFinite(costs[2])?'如需比较底扫，请补全底扫参数。':'三种方案按相同年处理量比较，工时减少不一定等于实际支出下降。');
}
app.addEventListener('input',e=>{
  if(e.target.matches('.ec-box input[data-ec]'))ecRefresh(e.target.closest('.ec-box'));
});
app.addEventListener('click',e=>{
  if(!e.target.closest('.ec-reset'))return;
  const box=e.target.closest('.ec-box');
  box.querySelectorAll('input[data-ec]').forEach(el=>{el.value=''});
  ecRefresh(box);box.querySelector('input').focus();
});
