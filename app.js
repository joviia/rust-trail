import {projects,byId,levels,scenes,sceneIcon,tracks,resources} from './projects.js'
import {icon,mark} from './icons.js'
import {key,fresh,count,sum,total,tags,filterProjects,makeRoute,stages,validate} from './core.js'
const $=s=>document.querySelector(s)
const main=$('#main'),modal=$('#dialog')
const esc=s=>String(s).replace(/[&<>"']/g,t=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[t]))
const link=(url,body,cls='')=>`<a class="${cls}" href="${url}" target="_blank" rel="noopener noreferrer">${body}</a>`
const action=(name,body,cls='',attr='')=>`<button type="button" data-action="${name}" class="${cls}" ${attr}>${body}</button>`
const ib=(a,i,label,cls='',sz=19,attr='')=>action(a,icon(i,sz),'ib '+cls,`aria-label="${label}" title="${label}" ${attr}`)
const pressed=v=>'aria-pressed="'+v+'"'
const resetFilters=()=>({query:'',level:[],scene:[],tag:[],order:0})
const nav=[['explore','compass','探索项目'],['route','route','我的路线'],['progress','chart','学习进度'],['resources','book','学习资源'],['favorites','bookmark','我的收藏']]
let data=fresh(),page='',filters=resetFilters(),draft,activeId,restorePending,toastTimer,progressTab=0
try{const raw=localStorage.getItem(key);if(raw)data=validate(JSON.parse(raw))}catch{$('#warning').hidden=false}
function save(){
 try{localStorage.setItem(key,JSON.stringify(data));$('#warning').hidden=true}catch{$('#warning').hidden=false}
}
function toast(msg){
 const el=$('#toast');el.textContent=msg;el.classList.add('on')
 clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('on'),2200)
}
const isFav=p=>data.favorites.includes(p.id)
const isOnRoute=p=>data.route?.ids.includes(p.id)
const done=p=>count(data,p.id)
const finished=p=>done(p)===3
const progress=(n,m)=>Math.round(n*100/(m||1))
const bar=(n,m)=>`<div class="bar"><div style="width:${progress(n,m)}%"></div></div>`
const hrs=p=>icon('clock',16)+'约 '+p.hours+' 小时'
const level=p=>`<span class="level l${p.level}">${levels[p.level]}</span>`
const tagsHTML=p=>`<div class="tags">${p.tags.map(t=>`<span>${t}</span>`).join('')}</div>`
const github=p=>link(p.url,icon('github',15)+p.repo,'github')
const bookmark=p=>ib('fav:'+p.id,'bookmark',(isFav(p)?'取消收藏 ':'收藏 ')+p.name,'bookmark'+(isFav(p)?' filled':''),21,pressed(isFav(p)))
function renderHeader(){
 document.documentElement.dataset.theme=data.theme
 const navItem=([id,i,label])=>`<a href="#${id}" ${page===id?'aria-current="page"':''} class="navitem nav-${id}">${icon(i,19)}<span>${label}</span></a>`
 $('#header').innerHTML=`<a class="logo" href="#explore" aria-label="RustTrail 首页"><img width="42" src="crab.svg" alt="">RustTrail</a><nav aria-label="主导航">${nav.slice(0,4).map(navItem).join('')}</nav><div class="right">${navItem(nav[4])}<i></i>${ib('theme',data.theme==='dark'?'sun':'moon',data.theme==='dark'?'切换浅色模式':'切换深色模式','',21)}</div>`
}
const hero=()=>`<section class="hero"><div class="art"></div><div class="hero-text">
<h1><span>Rust</span> 实战学习路线</h1><p>从真实开源项目出发，循序渐进掌握 Rust。</p>
${action('generate',icon('route',20)+'生成学习路线','primary')}</div></section>`
const heading=(title,sub,buttons='')=>`<div class="page-heading"><div><h1>${title}</h1><p>${sub}</p></div><div class="actions">${buttons}</div></div>`
const fields={level:['难度等级','bars',levels],scene:['应用场景','layers',scenes],tag:['核心技术','code',tags],order:['排序','sort',['推荐排序','难度从低到高','用时从短到长','完成度优先','项目名称']]}
function selectText(k){
 const [name,ic,opts]=fields[k],v=filters[k]
 const title=k==='order'?opts[v]:!v.length?name:v.length>1?name+' ('+v.length+')':opts[v[0]]
 return icon(ic,18)+'<span>'+title+'</span>'+icon('down',16)
}
function options(k){
 const [name,ic,opts]=fields[k],v=filters[k],sort=k==='order'
 const option=(i,title,active)=>action('filter:'+k+':'+i,`<span>${title}</span>${active?icon('check',16):''}`,active?'picked':'',pressed(active))
 return (sort?'':option(-1,'全部'+name,!v.length))+opts.map((x,i)=>option(i,x,sort?i===v:v.includes(i))).join('')
}
const selectHTML=k=>`<div class="select filter-${k}">${action('menu:'+k,selectText(k),'trigger','aria-expanded="false" aria-controls="opts-'+k+'"')}<div id="opts-${k}" class="options" hidden>${options(k)}</div></div>`
function layoutSwitch(){
 return ['grid','list'].map((v,i)=>ib('layout:'+v,v,['网格视图','列表视图'][i],data.layout===v?'chosen':'',19,pressed(data.layout===v))).join('')
}
function catalog(){
 const fav=page==='favorites'
 main.innerHTML=(fav?heading('我的收藏','把想学的项目放在一起，随时安排到学习路线中。',data.favorites.length?action('fromFav',icon('route')+'用收藏生成路线','primary'):''):hero())+`
 <section class="tools" aria-label="项目筛选">
 <label class="search">${icon('search',21)}<input type="search" value="${esc(filters.query)}" id="query" placeholder="搜索项目、技术或依赖库..." aria-label="搜索项目、技术或依赖库" autocomplete="off"><kbd>/</kbd></label>
 ${['level','scene','tag'].map(selectHTML).join('')}
 <div id="layout">${layoutSwitch()}</div></section>
 <div id="selected"></div>
 <div class="section-title"><h2 id="results" aria-live="polite"></h2>${selectHTML('order')}</div>
 <section id="cards" aria-label="项目列表"></section>`
 renderCards()
}
function renderCards(){
 const fav=page==='favorites'
 const list=filterProjects(fav?projects.filter(isFav):projects,filters,data)
 const chips=['level','scene','tag'].flatMap(k=>filters[k].map(i=>action('filter:'+k+':'+i,fields[k][2][i]+icon('close',15),'chip')))
 const filtered=filters.query.trim()||chips.length
 $('#selected').innerHTML=filtered?chips.join('')+action('clear','重置筛选','textbtn'):''
 $('#results').innerHTML=(filtered?'筛选结果':fav?'收藏项目':'全部项目')+'<span class="count">'+list.length+'</span>'
 const grid=$('#cards');grid.className='cards '+data.layout
 grid.innerHTML=list.length?list.map(card).join(''):filtered?empty('search','没有匹配的项目','试试更短的关键词，或减少筛选条件。',action('clear','清空筛选','outline')):empty('bookmark','还没有收藏项目','点击项目卡片上的书签，就能在这里找到它。','<a href="#explore" class="primary">探索项目</a>')
 for(const k of Object.keys(fields)){
  const t=$('.filter-'+k+' .trigger')
  t.innerHTML=selectText(k)
  t.classList.toggle('picked',k!=='order'&&!!filters[k].length)
 }
}
const empty=(ic,title,text,btn)=>`<div class="empty panel">${icon(ic,36)}<h2>${title}</h2><p>${text}</p>${btn}</div>`
function card(p){
 return `<article class="card">
 <div class="identity">${mark(p)}<div class="id-text">
 <h3>${action('detail:'+p.id,p.name,'open-card')}${level(p)}</h3>${github(p)}</div></div>
 ${bookmark(p)}
 <p>${p.summary}</p>${tagsHTML(p)}
 <div class="card-meta"><span>${icon(sceneIcon[p.scene],16)}${scenes[p.scene]}</span><span>${hrs(p)}</span>
 ${done(p)?`<b class="status ${finished(p)?'complete':''}">${finished(p)?'已完成':done(p)+'/3 已完成'}</b>`:''}</div></article>`
}
function closeMenus(){
 document.querySelectorAll('.options:not([hidden])').forEach(el=>{el.hidden=true;el.previousElementSibling.setAttribute('aria-expanded','false')})
}
function menu(k){
 const box=$('#opts-'+k),wasClosed=box.hidden;closeMenus()
 if(wasClosed){box.hidden=false;box.previousElementSibling.setAttribute('aria-expanded','true')}
}
function changeFilter(k,i){
 if(k==='order')filters.order=i
 else filters[k]=i===-1?[]:filters[k].includes(i)?filters[k].filter(n=>n!==i):[...filters[k],i]
 $('#opts-'+k).innerHTML=options(k)
 renderCards();closeMenus();$('.filter-'+k+' .trigger').focus({preventScroll:true})
}
function openModal(content,cls=''){
 modal.className=cls;modal.innerHTML=content
 if(!modal.open)modal.showModal()
 modal.scrollTop=0
 if($('.modal-body'))$('.modal-body').scrollTop=0
}
function hide(){modal.close();activeId=undefined}
const closeBtn=()=>ib('close','close','关闭','close',22,'autofocus')
const routeToggle=p=>action('toggle-route:'+p.id,icon(isOnRoute(p)?'check':'plus')+(isOnRoute(p)?'已加入路线':'加入路线'),'outline',pressed(!!isOnRoute(p)))
function detail(p){
 activeId=p.id
 const ext={rustlings:['安装指南','https://rustlings.rust-lang.org/setup/'],bevy:['环境配置','https://bevy.org/learn/quick-start/getting-started/setup/'],yew:['示例指南','https://yew.rs/docs/getting-started/build-a-sample-app'],'mini-redis':['异步教程','https://tokio.rs/tokio/tutorial']}[p.id]
 openModal(`<div class="modal-top"><div class="identity">${mark(p)}<div class="id-text"><h2 id="modalTitle">${p.name}${level(p)}</h2>${github(p)}</div></div><div class="actions">${bookmark(p)}${closeBtn()}</div></div>
 <div class="modal-body">
 <div class="meta"><span>${icon(sceneIcon[p.scene],16)}${scenes[p.scene]}</span><span>${hrs(p)}</span></div>
 <h3>为什么推荐</h3><p>${p.why}</p>
 <h3>所需知识</h3><p>${p.need}</p>${tagsHTML(p)}
 <h3>关键依赖库 ${link(p.source,'查看 Cargo.toml','detail-source')}</h3>
 <div class="deps">${p.deps.map(([name,desc])=>`<div><code>${name}</code><span>${desc}</span></div>`).join('')}</div>
 <h3>动手实践 ${ext?link(ext[1],ext[0],'detail-source'):''}</h3>
 <p>${p.i===0||p.i===11?'安装工具并在新目录里开始练习。':p.i===5?'克隆教学仓库并在本地启动服务。':'先创建练习项目并安装依赖，再按目标编写代码。'}需要 ${link('https://rustup.rs/','Rust 工具链')}。</p>
 <div class="codebox">${ib('copy','copy','复制命令','',17)}<pre><code>${esc(p.commands)}</code></pre></div>
 <div id="practice"></div>
 </div><div class="modal-end"><div id="route-toggle">${routeToggle(p)}</div><div id="task-btn"></div></div>`,'detail')
 refreshTasks(p)
}
function refreshTasks(p){
 const n=done(p)
 $('#practice').innerHTML=`<h3>练习目标 <span>${n} / 3</span></h3>${bar(n,3)}
 ${p.tasks.map((txt,i)=>`<label class="task"><input type="checkbox" data-task="${i}" ${data.done[p.id]?.includes(i)?'checked':''}><span>${esc(txt)}</span></label>`).join('')}`
 $('#task-btn').innerHTML=finished(p)?action('undo','撤销完成','outline'):action('finish',icon('check')+'标记为已完成','primary')
}
function updateDone(p,arr){
 if(arr.length)data.done[p.id]=arr;else delete data.done[p.id]
 data.recent=data.recent.filter(x=>x!==p.id)
 if(arr.length)data.recent.unshift(p.id)
 save();refreshTasks(p);renderPage(false)
}
function toggleRoute(p){
 if(!data.route)data.route={title:'自选项目',pace:5,track:0,base:0,ids:[]}
 if(isOnRoute(p)){
  data.route.ids=data.route.ids.filter(x=>x!==p.id);if(!data.route.ids.length)data.route=null
 }else data.route.ids.push(p.id)
 save();$('#route-toggle').innerHTML=routeToggle(p);renderPage(false)
}

function generate(favorites=false){
 draft={track:favorites?tracks.length:data.route?.track??0,base:data.route?.base??0,pace:data.route?.pace||5}
 if(draft.track===tracks.length&&!data.favorites.length)draft.track=0
 openModal(`<div class="modal-top"><h2 id="modalTitle">${icon('route',23)}生成学习路线</h2>${closeBtn()}</div>
 <div class="modal-body"><div id="choices"></div></div>
 <div class="modal-end"><span id="estimate"></span>${action('apply',icon('spark')+(data.route?'更新学习路线':'生成学习路线'),'primary')}</div>`,'builder')
 renderBuilder()
}
function renderBuilder(){
 const r=makeRoute(draft,data),ps=r.ids.map(id=>byId[id])
 const option=(key,num,txt)=>action('choose:'+key+':'+num,txt,draft[key]===num?'choice selected':'choice',pressed(draft[key]===num))
 const list=data.favorites.length?[...tracks,['我的收藏',data.favorites.length+' 个项目，按难度排列']]:tracks
 $('#choices').innerHTML=`<h3>想在哪个方向实践？</h3><div class="choices">${list.map(([name,desc],i)=>option('track',i,'<b>'+name+'</b><small>'+desc+'</small>')).join('')}</div>
 ${draft.track===tracks.length?'':'<h3>你的 Rust 基础</h3><div class="choices">'+option('base',0,'刚开始学 Rust')+option('base',1,'已掌握所有权与借用')+'</div>'}
 <h3>每周可投入的时间</h3><div class="choices pace">${[3,5,8,12].map(n=>option('pace',n,n+' 小时')).join('')}</div>
 <div class="preview"><b>路线预览</b><p>${ps.map(p=>p.name).join(' · ')}</p>${data.route?'<p>更新后将替换当前路线，项目进度和收藏会保留。</p>':''}</div>`
 $('#estimate').textContent=ps.length+' 个项目 · 约 '+Math.ceil(total(ps)/r.pace)+' 周'
}
const routeBtn=(exists)=>action('generate',icon(exists?'reset':'route')+(exists?'重新生成':'生成学习路线'),'primary')
function row(p,remove=false){
 const n=done(p)
 return `<div class="plan-row"><button class="row-main" data-action="detail:${p.id}">${mark(p)}<span class="row-name"><strong>${p.name}${level(p)}</strong><small>${p.summary}</small></span><span class="row-time">${hrs(p)}</span><span class="row-progress ${finished(p)?'complete':''}">${finished(p)?icon('check',17)+'已完成':n?n+' / 3':'未开始'}${bar(n,3)}</span></button>${remove?ib('remove:'+p.id,'close','从路线中移除 '+p.name):''}</div>`
}
function renderRoute(){
 const r=data.route
 if(!r){main.innerHTML=heading('我的路线','按你的时间和目标，规划从入门到实战的每一步。')+empty('route','创建第一条学习路线','选择学习方向与每周可用时间，或在项目详情中手动加入项目。',routeBtn(false));return}
 const ps=r.ids.map(id=>byId[id]),n=sum(ps,done),m=ps.length*3,next=ps.find(p=>!finished(p))
 main.innerHTML=heading('我的路线','点击项目查看练习目标。移除项目不会删除学习记录。',routeBtn(true))+`
 <div class="panel overview"><div><h2>${esc(r.title)}路线</h2><p>${ps.length} 个项目 · 预计 ${total(ps)} 小时 · 每周 ${r.pace} 小时 · 约 ${Math.ceil(total(ps)/r.pace)} 周</p></div>
 ${next?action('detail:'+next.id,n?'继续学习':'开始学习','outline'):'<strong class="complete">路线已完成</strong>'}
 <div class="wide"><div class="split"><span>已完成 ${n} / ${m} 个目标</span><strong>${progress(n,m)}%</strong></div>${bar(n,m)}</div></div>
 <div class="timeline">${stages(r).map((s,i)=>`<section class="stage"><h2><b>${i+1}</b>${s.title}<span>${s.weeks} · 约 ${total(s.ps)} 小时</span></h2><div class="panel">${s.ps.map(p=>row(p,true)).join('')}</div></section>`).join('')}</div>
 <a href="#explore" class="outline">${icon('plus')}添加其他项目</a>`
}
function renderProgress(){
 const active=data.recent.map(id=>byId[id]).filter(p=>done(p))
 const completed=active.filter(finished),started=active.filter(p=>!finished(p))
 const lists=[active,started,completed],list=lists[progressTab]
 const metrics=[[completed.length,'已完成项目','flag'],[started.length,'学习中','book'],[sum(active,done),'已达成目标','check']]
 main.innerHTML=heading('学习进度','记录自动保存在当前浏览器。更换设备或清理浏览器前，请先导出备份。',action('export',icon('file')+'导出备份','outline')+action('import',icon('reset')+'导入备份','outline'))+`
 <div class="stats">${metrics.map(([v,label,ic])=>`<div class="panel"><span>${icon(ic,19)}${label}</span><strong>${v}</strong></div>`).join('')}</div>
 <div class="tabs">${['最近学习','学习中','已完成'].map((t,i)=>action('tab:'+i,t+' ('+lists[i].length+')',progressTab===i?'active':'',pressed(progressTab===i))).join('')}</div>
 ${list.length?'<div class="panel">'+list.map(p=>row(p)).join('')+'</div>':empty('chart',['还没有学习记录','暂无学习中的项目','还没有已完成的项目'][progressTab],'在项目详情中勾选练习目标，进度就会显示在这里。','<a href="#explore" class="primary">探索项目</a>')}`
}
function renderResources(){
 main.innerHTML=heading('学习资源','从环境配置到专项教程，按需查阅。链接与项目依赖核对于 2026 年 12 月 13 日。')+`
 <div class="resources">${resources.map(([name,type,desc,url,ic])=>link(url,`<span>${icon(ic,20)}${type}</span><h2>${name}</h2><p>${desc}</p>`,'panel')).join('')}</div>
 <p class="hint">项目以 Awesome Rust 和相关仓库为线索，详情内可查阅原仓库及 Cargo.toml。难度和时间均按本站练习估算。</p>`
}
function renderPage(reset=true){
 if(reset){filters=resetFilters();progressTab=0;window.scrollTo(0,0)}
 if(page==='route')renderRoute()
 else if(page==='progress')renderProgress()
 else if(page==='resources')renderResources()
 else if(page==='explore'&&!reset&&$('#cards'))renderCards()
 else catalog()
}
function navigate(){
 if(modal.open)hide()
 const current=nav.find(n=>n[0]===location.hash.slice(1))||nav[0]
 page=current[0];document.title=current[2]+' · RustTrail';renderHeader();renderPage()
}
function backup(){
 const a=document.createElement('a'),url=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}))
 a.download='RustTrail-'+new Date().toISOString().slice(0,10)+'.json';a.href=url;a.click()
 setTimeout(()=>URL.revokeObjectURL(url),2000)
}
function confirmDialog(title,msg,cmd){
 openModal(`<div class="modal-top"><h2 id="modalTitle">${title}</h2>${closeBtn()}</div><div class="modal-body"><p>${msg}</p></div><div class="modal-end">${action('close','取消','outline')}${action(cmd,'确认','primary')}</div>`,'confirmation')
}
$('#restore').addEventListener('change',async e=>{
 const f=e.target.files[0];e.target.value='';if(!f)return
 try{
  if(f.size>200000)throw Error()
  restorePending=validate(JSON.parse(await f.text()))
  confirmDialog('恢复学习备份','此备份包含 '+restorePending.favorites.length+' 个收藏、'+Object.keys(restorePending.done).length+' 个项目的练习记录。确认后会替换当前路线、收藏和进度。','restore')
 }catch{toast('文件无效，请选择 RustTrail 导出的 JSON 备份')}
})
async function copyCommands(){
 const code=byId[activeId].commands
 try{await navigator.clipboard.writeText(code)}
 catch{
  const r=document.createRange();r.selectNodeContents($('.codebox pre'));getSelection().removeAllRanges();getSelection().addRange(r)
  try{if(!document.execCommand('copy'))throw Error()}catch{$('.codebox button').outerHTML='<span>请手动复制</span>';return}
 }
 const btn=$('.codebox button')
 if(btn){btn.innerHTML=icon('check',17);btn.title='已复制';setTimeout(()=>{btn.innerHTML=icon('copy',17);btn.title='复制命令'},1600)}
}
document.addEventListener('click',e=>{
 const el=e.target.closest('[data-action]')
 if(!e.target.closest('.select'))closeMenus()
 if(!el){
  if(e.target===modal){const b=modal.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)hide()}
  if(e.target.closest('a[href="#explore"]')&&page==='explore')renderPage()
  return
 }
 const [cmd,a,b]=el.dataset.action.split(':'),p=byId[a]||byId[activeId]
 switch(cmd){
 case 'menu':menu(a);break
 case 'filter':changeFilter(a,+b);break
 case 'layout':data.layout=a;save();$('#layout').innerHTML=layoutSwitch();renderCards();break
 case 'theme':data.theme=data.theme==='dark'?'light':'dark';save();renderHeader();break
 case 'clear':filters=resetFilters();catalog();break
 case 'detail':detail(p);break
 case 'copy':copyCommands();break
 case 'close':hide();break
 case 'fav':{
  const was=isFav(p)
  data.favorites=was?data.favorites.filter(id=>id!==a):[...data.favorites,a]
  save();if(modal.open){el.outerHTML=bookmark(p)}else toast(was?'已取消收藏':'已添加到我的收藏')
  renderPage(false);break
 }
 case 'finish':updateDone(p,[0,1,2]);hide();toast(p.name+' 练习已完成');break
 case 'undo':confirmDialog('撤销完成','将取消 '+p.name+' 的 3 个已完成目标，其他项目不受影响。','reset-done:'+p.id);break
 case 'reset-done':delete data.done[p.id];data.recent=data.recent.filter(x=>x!==p.id);save();renderPage(false);detail(p);break
 case 'generate':case 'fromFav':generate(cmd==='fromFav');break
 case 'choose':draft[a]=+b;renderBuilder();modal.querySelector('[data-action="'+el.dataset.action+'"]')?.focus({preventScroll:true});break
 case 'apply':data.route=makeRoute(draft,data);save();hide();if(page==='route')renderPage();else location.hash='route';toast('学习路线已保存');break
 case 'toggle-route':toggleRoute(p);break
 case 'remove':confirmDialog('移除 '+p.name+'？','只会从这条路线移除项目，练习进度和收藏会保留。','drop:'+a);break
 case 'drop':data.route.ids=data.route.ids.filter(x=>x!==a);if(!data.route.ids.length)data.route=null;save();hide();renderRoute();break
 case 'tab':progressTab=+a;renderProgress();break
 case 'export':backup();break
 case 'import':$('#restore').click();break
 case 'restore':if(restorePending){data=restorePending;restorePending=null;save();hide();renderHeader();renderPage();toast('学习备份已恢复')}break
 }
})
document.addEventListener('input',e=>{if(e.target.id==='query'){filters.query=e.target.value;renderCards()}})
modal.addEventListener('change',e=>{
 if(!e.target.matches('[data-task]'))return
 const p=byId[activeId],i=+e.target.dataset.task,arr=data.done[p.id]||[]
 updateDone(p,e.target.checked?[...arr,i]:arr.filter(x=>x!==i))
 modal.querySelector('[data-task="'+i+'"]').focus({preventScroll:true})
})
document.addEventListener('keydown',e=>{
 if(modal.open)return
 if(e.key==='Escape')closeMenus()
 if(e.key==='/'&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&$('#query')&&e.target!==$('#query')){e.preventDefault();closeMenus();$('#query').focus()}
})
modal.oncancel=()=>{activeId=undefined}
window.addEventListener('hashchange',navigate)
window.addEventListener('storage',e=>{
 if(e.key===key&&e.newValue){try{data=validate(JSON.parse(e.newValue));renderHeader();renderPage(false);if(modal.open&&activeId&&modal.classList.contains('detail'))detail(byId[activeId])}catch{}}
})
navigate()

