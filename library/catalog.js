const packages={month:['月卡','9.90','1 个月',3],quarter:['季卡','24.90','3 个月',5],year:['创始年卡','49.90','1 年',10]}
const wechat=/MicroMessenger/i.test(navigator.userAgent)
const cashier='https://zz-physics-checkout.pages.dev/#vip/'
const coursePath=slug=>slug+'.html'
const thumbPath='/thumbs/lab'
const planPath=key=>(wechat?'?checkout=':cashier)+key
const topics={
 basic:['直流发电机','逐帧前进、调速与反转、关键角度、多视角、电流图像、换向器特写、专注演示','电刷 半环 中性面 转速调节 反向转动 电流方向 感应电流 脉动直流 切割磁感线 线圈 发电机原理 前进15° 直流电'],
 motor:['电动机','正电荷、旋转、摩擦和空气阻力、转子和定子、断电与换向器演示','电机 马达 安培力 电流方向 电动机原理 平衡位置 惯性 通电导线 磁场方向 线圈连续转动'],
 magnet:['条形磁铁','3D 空间磁感线、竖直纸面、纸面交点、自动旋转、磁感线层数','三维磁场 3D磁场 条形磁体 磁场方向 水平剖面 磁极 南极 北极 磁力线 磁感线方向'],
 ac:['交流发电机','自动旋转、速度方向、感应电流、中性面','交变电流 交流电 电磁感应 双环 电刷 切割磁感线 感应电动势 线圈 交流发电机原理 电流方向'],
 particle:['分区磁场中的粒子','圆心与半径、完整轨迹、循环播放','洛伦兹力 偏转 磁场方向 匀强磁场 比荷 带电粒子在磁场中的运动 匀速圆周运动 分区磁场'],
 charger:['充电器整流电路','切换 5 V、9 V、20 V 输出，比较不同电压档位','整流桥 整流器 全波整流 交流电 直流电 手机充电器 二极管 电流方向']
}
const plans=Object.entries(packages).map(([key,[title,amount,term,count]])=>
 '<a class="option" href="'+planPath(key)+'"><strong>'+title+'</strong><span class="price">¥'+amount+'</span><span>'+term+'</span><span>离线 '+count+' 份/月</span><b>选择 →</b></a>'
).join('')
const vipStart=`<style>#checkout{max-width:640px;margin:auto;overflow-wrap:anywhere}#checkout img{max-width:100%;height:auto}#checkout .btn{margin:12px 0}#checkout code{word-break:break-all}</style><article class="viphead"><div><h1>选择会员卡</h1><p>解锁高级演示，每月可下载离线版。</p><p>一次付费，到期不自动续费。</p></div><a class="soft" href="${planPath('return')}">已是会员？登录使用 →</a></article><div class="cards plan">${plans}</div>`
const benefits=`<article class="compare"><h2>VIP 能解锁什么？</h2><p>基础演示免费，会员可使用以下功能。</p><div class="features">${Object.entries(topics).map(([slug,[title,desc]])=>'<a href="'+coursePath(slug)+'"><strong>'+title+'</strong><span>'+desc+'</span></a>').join('')}</div><div class="terms"><strong>离线授权怎么算？</strong><p>每月 1 日按北京时间重置额度。首次授权占 1 份，同一版本重复下载不占额度。已授权版本在会员到期后仍可使用。</p><p>已买断的课件可继续使用，无需再开会员。</p><a class="link" href="?checkout=account">查看我的课件 →</a></div></article>`
const parts={
vip:vipStart+benefits,
pay:`<article class="access"><small>教师个人版</small><h1>我的课件</h1><p>用购买时的邮箱登录，查看会员、下载课件或发送到邮箱。</p><a class="btn" href="?checkout=account">邮箱登录 →</a>　<a href="#product" class="link">免费演示</a></article>`,
help:`<article><h1>使用帮助</h1><details open><summary>怎样免费演示？</summary><p>点开<a class="link" href="#product">课件</a>即可操作。带锁功能可以查看介绍和会员卡，点「×」继续免费演示。</p></details><details open><summary>如何开通会员？</summary><p>选择<a class="link" href="#vip">会员卡</a>，用邮箱验证码登录，再用支付宝付款。在微信中请先按提示用手机浏览器打开。</p></details><details open><summary>付款后仍显示锁？</summary><p>回到付款页核验权益，或用同一邮箱登录<a class="link" href="?checkout=account">我的课件</a>。从会员课件库打开演示，无需重复购买。</p></details><details open><summary>怎么下载或发送到邮箱？</summary><p>在「我的课件」点「下载」或「授权下载」。下载后可发送到注册邮箱，也可更换本次收件地址。用电脑浏览器打开 HTML 附件即可离线演示。</p></details></article>`
}
const paths=['M3 10 12 3l9 7v11h-7v-7h-4v7H3Z','M2 5l6 6 4-8 4 8 6-6-3 14H5Z','M3 3h7v7H3ZM14 3h7v7h-7ZM3 14h7v7H3ZM14 14h7v7h-7Z','M3 5h18v14H3ZM10 9l5 3-5 3Z','M9 9a3 3 0 1 1 4 3q-1 1-1 2m0 3h.01M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0','M17 17l5 5M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0','M4 21a8 7 0 0 1 16 0M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0','M5 19 19 5M6 5h13v13','M6 4v16l13-8Z']
const icon=n=>'<svg width="20" height="20" viewBox="0 0 24 24" fill="'+(n===8?'currentColor':'none')+'" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+paths[n]+'"/></svg>'
const pages=['home','vip','product','pay','help']
document.querySelector('aside').innerHTML='<a href="#product" class="brand"><svg viewBox="0 0 40 40"><g stroke="#24e1c1" stroke-width="2.5" fill="none"><ellipse cx="20" cy="20" rx="18" ry="7" transform="rotate(42 20 20)"/><ellipse cx="20" cy="20" rx="18" ry="7" transform="rotate(-42 20 20)"/></g><circle cx="20" cy="20" r="4" fill="#ffdc91"/></svg>张专注物理</a><nav>'+['首页','VIP 会员','课件库','我的课件','使用帮助'].map((x,i)=>i===0?'<a href="https://www.zhangzhuanzhu.com/">'+icon(0)+'官网首页</a>':(i===4?'<hr>':'')+'<a href="#'+pages[i]+'">'+icon(i)+x+'</a>').join('')+'</nav><a class="out" href="https://www.zhangzhuanzhu.com/">'+icon(7)+'返回官网</a>'
document.querySelector('.top').innerHTML='<form class="search">'+icon(5)+'<input id="query" type="search" aria-label="搜索课件" placeholder="搜索课件或知识点" maxlength="64" enterkeyhint="search"><button type="button" aria-label="清空搜索" id="clearQuery" hidden>×</button></form><div class="row"><a class="gold" href="#vip">'+icon(1)+'会员权益</a><a class="account" href="#pay" aria-label="我的课件">'+icon(6)+'<span>我的课件</span></a></div>'
const books=[
 ['直流发电机',1,'初中','电磁感应','线圈转过半周，外电路电流为何不反向？','basic'],
 ['电动机',2,'初中','磁场对电流的作用','接通电路，观察线圈受力和转动方向。','motor'],
 ['条形磁铁',0,'初中','磁场与磁感线','旋转模型，观察磁感线如何穿过纸面。','magnet'],
 ['交流发电机',4,'高中','交变电流','对照线圈位置，观察交变电流如何产生。','ac'],
 ['分区磁场中的粒子',5,'高中','带电粒子运动','改变质量比，追踪粒子穿越不同磁场的轨迹。','particle'],
 ['充电器整流电路',3,'高中','桥式整流','切换电源方向，观察二极管如何改变电流路径。','charger']]
let grade=0
const main=document.querySelector('main'),query=document.querySelector('#query')
const chips=(arr,n,k)=>'<div class="filters">'+arr.map((a,i)=>'<button data-'+k+'="'+i+'" aria-pressed="'+(n===i)+'" class="'+(n===i?'selected':'')+'">'+a+'</button>').join('')+'</div>'
const term=s=>s.normalize('NFKC').toLowerCase().replace(/\s+/g,'')
const index=books.map(([title,,g,topic,desc,slug])=>{
 const [,benefit,keywords]=topics[slug]
 return term([title,g+'物理',topic,desc,benefit,keywords].join('·'))
})
const resetQuery=document.getElementById('clearQuery')
const shelfKey='physics.catalog.selection'
function restoreSelection(){
 try{
  const prev=JSON.parse(sessionStorage.getItem(shelfKey)||'null')
  sessionStorage.removeItem(shelfKey)
  if(!prev||prev.until<Date.now()||typeof prev.q!=='string'||![0,1,2].includes(prev.grade))return
  query.value=prev.q
  grade=prev.grade
 }catch{}
}
function rememberSelection(){
 const catalog={q:query.value,grade,until:Date.now()+1800000}
 try{sessionStorage.setItem(shelfKey,JSON.stringify(catalog))}catch{}
}
function shelf(){
 const box=document.querySelector('#library')
 if(!box)return
 resetQuery.hidden=!query.value
 const words=query.value.trim().split(/[\s,，、]+/).filter(Boolean).map(term)
 const matches=books.map((_,i)=>words.every(w=>index[i].includes(w)||(w==='直流电动机'&&books[i][5]==='motor')))
 const total=matches.filter(Boolean).length
 const list=books.map(([title,p,g,topic,d,slug],i)=>{
  if(!matches[i]||grade&&g!==['','初中','高中'][grade])return ''
  return '<a class="thumb" href="'+coursePath(slug)+'"><span class="photo"><img src="'+thumbPath+p+'.webp" alt=""><i class="badge">免费 + VIP</i></span><strong>'+title+'</strong><small>'+g+' · '+topic+'</small></a>'
 }).filter(Boolean)
 const other=grade&&total
 const empty='<div class="empty"><div>'+(other?'当前学段没有匹配的课件':'没有找到匹配的课件')+'</div><button class="link" data-reset="'+(other?'grade':'all')+'">'+(other?'查看全部学段的 '+total+' 份结果':'清除筛选，查看全部课件')+'</button></div>'
 if(!box.firstChild)box.innerHTML='<div class="titleline"><h2>课件库</h2><div id="gradeChoices"></div></div><div class="results" role="status"></div><div class="shelf"></div>'
 const choices=box.querySelector('#gradeChoices')
 if(choices.dataset.active!==String(grade)){
  const focused=choices.contains(document.activeElement)
  choices.innerHTML=chips(['全部','初中物理','高中物理'],grade,'grade')
  choices.dataset.active=grade
  if(focused)choices.querySelector('.selected').focus({preventScroll:true})
 }
 box.querySelector('.results').textContent=words.length?'找到 '+list.length+' 份课件':''
 box.querySelector('.shelf').innerHTML=list.join('')||empty
}
function activeNav(page){
 document.body.classList.toggle('library',page==='product')
 document.querySelectorAll('nav a').forEach(a=>{
  const active=a.hash==='#'+page||page==='pay'&&a.getAttribute('href')==='?checkout=account'
  a.classList.toggle('on',active)
  if(active)a.setAttribute('aria-current','page')
  else a.removeAttribute('aria-current')
 })
 const link=document.querySelector('nav a.on')
 document.title=(page==='product'?'教师课件库':link?.textContent.trim()||'教师课件库')+' · 张专注物理'
}
if(['','#product','#home'].includes(location.hash)&&!new URLSearchParams(location.search).has('checkout'))restoreSelection()
function render(){
 let k=location.hash.slice(1)
 const params=new URLSearchParams(location.search),choice=params.get('checkout')
 const book=books.find(b=>b[5]===params.get('lesson'))
 if(!k&&(choice==='account'||choice==='return'||Object.hasOwn(packages,choice))){
  const plan=packages[choice],url='https://zz-physics-checkout.pages.dev/'+(book?'?lesson='+book[5]:'')+(choice==='account'?'#pay':'#vip/'+choice)
  if(!wechat){location.replace(url);return}
  activeNav(plan?'vip':'pay')
  const back=book?'<a class="link" href="'+book[5]+'.html">← 返回《'+book[0]+'》</a>':'<a class="link" href="#'+(plan?'vip':'product')+'">← 返回'+(plan?'会员套餐':'课件库')+'</a>'
  main.innerHTML=vipStart.split('<article')[0]+'<article id="checkout">'+back+'<h1>'+(plan?plan[0]+' · ¥'+plan[1]:'邮箱登录')+'</h1><p>点微信右上角「···」，选择「在浏览器打开」。</p><p>'+(plan?'用邮箱登录，核对套餐后再付款。已付款请先核验。':'用购买时的邮箱登录，查看或下载课件。')+'</p><hr><p>也可复制下方地址，在手机浏览器中打开。</p><textarea style="width:100%;box-sizing:border-box" id="portal" rows="3" aria-label="会员地址" readonly></textarea><button class="btn wide" id="copyPortal">复制'+(plan?plan[0]+'付款':'登录')+'地址</button><p role="status" id="copyResult"></p></article>'
  document.getElementById('portal').value=url
  portal()
  return
 }
 if(choice)history.replaceState(null,'',location.pathname+location.hash)
 const requested=books.find(b=>k==='product/'+b[5])
 if(requested){location.replace(requested[5]+'.html');return}
 if(!pages.includes(k))k='product'
 if(k==='home')k='product'
 activeNav(k)
 scrollTo(0,0)
 if(k==='product'){main.innerHTML='<div id="library"></div>';shelf()}
 else{main.innerHTML=parts[k]}
}
main.addEventListener('click',e=>{
 const b=e.target.closest('[data-grade]')
 if(b){grade=Number(b.dataset.grade);shelf();return}
 const reset=e.target.closest('[data-reset]')
 if(reset){
  if(reset.dataset.reset==='all')query.value=''
  grade=0;shelf()
  main.querySelector('.thumb')?.focus({preventScroll:true})
  return
 }
 if(e.target.closest('.thumb'))rememberSelection()
})
resetQuery.onclick=()=>{query.value='';shelf();query.focus()}
query.oninput=()=>{resetQuery.hidden=!query.value;shelf()}
query.form.onsubmit=e=>{
 e.preventDefault()
 query.blur()
 if(!document.querySelector('#library')){grade=0;location.hash='product'}
 else{shelf();scrollTo(0,0)}
}
function portal(){
 const field=document.getElementById('portal'),result=document.getElementById('copyResult')

 field.onclick=()=>field.select()
 document.getElementById('copyPortal').onclick=async()=>{
  let ok=false
  try{await navigator.clipboard.writeText(field.value);ok=true}catch{field.focus();field.select();field.setSelectionRange(0,field.value.length);try{ok=document.execCommand('copy')}catch{}}
  result.textContent=ok?'已复制，请在浏览器地址栏粘贴打开。':'请长按上方地址，选择复制。'
 }
}
// Skip the extra login prompt on the main navigation. Old #pay links remain valid.
document.querySelectorAll('nav a[href="#pay"],.top .account').forEach(a=>a.href='?checkout=account')
onhashchange=render;render()
