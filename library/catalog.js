const packages={month:['月卡','9.90','1 个月',3],quarter:['季卡','24.90','3 个月',5],year:['创始年卡','49.90','1 年',10]}
const wechat=/MicroMessenger/i.test(navigator.userAgent)
const cashier='https://zzz-physics-lab.pages.dev/#vip/'
const plans=Object.entries(packages).map(([key,[title,amount,term,count]])=>'<a class="option" href="'+(wechat?'?checkout=':cashier)+key+'"><strong>'+title+' · '+term+'</strong><span class="price">¥'+amount+'</span><span>每月最多授权 '+count+' 份离线课件</span><b>选择'+title+' →</b></a>').join('')
const vipStart=`<style>.plan .option{display:grid;gap:8px;padding:20px;border-radius:16px;border:1px solid #524737;background:linear-gradient(130deg,#32291e,#1e2025);font-size:14px;color:#d2d1ce}.option strong{font-size:19px;color:white}.option b{color:#ffdb92}.plan .option:hover,.plan .option:focus-visible{border-color:#ffdb92}.plan .option:active{background:#413720}#checkout{max-width:640px;margin:auto;overflow-wrap:anywhere}#checkout img{max-width:100%;height:auto}#checkout .btn{margin:12px 0}#checkout code{word-break:break-all}</style><article class=viphead><small>张专注物理实验室　 /　教师会员</small><h1>选择会员时长</h1><p>解锁全部课件的高级演示功能。一次付费，到期不自动续费。</p><p>全部 6 份课件支持离线下载，已授权版本到期后可继续用。</p><a class=soft href="${wechat?'?checkout=return':cashier+'return'}">已是会员？登录使用 →</a></article><div class="cards plan">${plans}</div>`
const parts={
vip:`${vipStart}<article style="margin-bottom:16px"><h2>课件内的 VIP 功能</h2><p>条形磁铁 · 空间磁感线、竖直纸面、纸面交点、自动旋转、磁感线层数</p><p>电动机 · 正电荷、旋转、阻力、转子和定子、断电与换向器连续转动</p><p>交流发电机 · 自动旋转、速度、感应电流、中性面</p><p>分区磁场中的粒子 · 圆心与半径、完整轨迹、循环播放</p><p>充电器整流电路 · 切换 5 V、9 V 和 20 V 输出</p><a class="link" href="#product">返回课件库 →</a></article><article><h2>直流发电机 · 功能对照</h2><table><tr><th>课件功能</th><th>免费</th><th>VIP 计划</th></tr>${[['播放、暂停、全屏','支持','支持'],['旋转、缩放、复位','支持','支持'],['逐帧与变速','—','支持'],['多视角与电流曲线','—','支持'],['专注演示与换向器特写','—','支持'],['离线下载','—','按套餐']].map(r=>'<tr><td>'+r.join('</td><td>')+'</td></tr>').join('')}</table><p style="margin-top:20px">按北京时间每个自然月重新计算额度，同一版本重复下载不扣额度。当前有 6 份课件可选，额度为每月授权上限。会员到期后保留已授权的离线版本。原单课买断用户继续享有该课件完整版，无需重复购买。</p><a class=link href="#pay">恢复已购课件 →</a></article>`,
pay:`<article class="access"><small>教师个人版</small><h1>我的课件</h1><p>6 份课件的基础功能都可以直接在官网使用，无需登录。</p><a href="#product" class="btn">返回课件库</a><hr><h2>已购课件与会员登录</h2><p>使用邮箱验证码登录后，可下载已买断或会员授权的课件。账号服务由张专注物理的独立站点提供。</p><p>在微信中请复制下方地址，到手机系统浏览器或电脑浏览器打开。请勿转发邮箱验证码。</p><input id="portal" readonly aria-label="账号服务地址" value="https://zzz-physics-lab.pages.dev/#pay"><div class="row" style="flex-wrap:wrap"><button class="btn" id="copyPortal">复制登录地址</button><a class="link" href="https://zzz-physics-lab.pages.dev/#pay" id="goPortal">打开账号服务 ↗</a></div><p role="status" id="copyResult"></p></article>`,
help:`<article><h1>使用帮助</h1><details open><summary>如何免费演示？</summary><p>打开<a class=link href="basic.html">直流发电机</a>，点击开始转动，拖动模型切换视角。请使用支持 WebGL 的浏览器。</p></details><details open><summary>教室没有网络怎么办？</summary><p>已购老师请提前在「我的课件」下载 HTML 文件，复制到 U 盘，用 Chrome 或 Edge 打开。课前请先试运行。</p></details><details open><summary>换电脑后如何恢复？</summary><p>在「我的课件」打开账号服务，用已绑定的邮箱接收验证码并登录。旧账号尚未绑定邮箱时，请先选择「找回已购课件」。</p></details><a href="#pay" class=link>前往我的课件 →</a></article>`
}
const paths=['M3 10 12 3l9 7v11h-7v-7h-4v7H3Z','M2 5l6 6 4-8 4 8 6-6-3 14H5Z','M3 3h7v7H3ZM14 3h7v7h-7ZM3 14h7v7H3ZM14 14h7v7h-7Z','M3 5h18v14H3ZM10 9l5 3-5 3Z','M9 9a3 3 0 1 1 4 3q-1 1-1 2m0 3h.01M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0','M17 17l5 5M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0','M4 21a8 7 0 0 1 16 0M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0','M5 19 19 5M6 5h13v13','M6 4v16l13-8Z']
const icon=n=>'<svg width="20" height="20" viewBox="0 0 24 24" fill="'+(n===8?'currentColor':'none')+'" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+paths[n]+'"/></svg>'
const pages=['home','vip','product','pay','help']
document.querySelector('aside').innerHTML='<a href="#product" class="brand"><svg viewBox="0 0 40 40"><g stroke="#24e1c1" stroke-width="2.5" fill="none"><ellipse cx="20" cy="20" rx="18" ry="7" transform="rotate(42 20 20)"/><ellipse cx="20" cy="20" rx="18" ry="7" transform="rotate(-42 20 20)"/></g><circle cx="20" cy="20" r="4" fill="#ffdc91"/></svg>张专注物理</a><nav>'+['首页','VIP 会员','课件库','我的课件','使用帮助'].map((x,i)=>i===0?'<a href="https://www.zhangzhuanzhu.com/">'+icon(0)+'官网首页</a>':(i===4?'<hr>':'')+'<a href="#'+pages[i]+'">'+icon(i)+x+'</a>').join('')+'</nav><a class="out" href="https://www.zhangzhuanzhu.com/">'+icon(7)+'返回官网</a>'
document.querySelector('.top').innerHTML='<form class="search">'+icon(5)+'<input id="query" type="search" aria-label="搜索课件" placeholder="搜索课件或知识点"></form><div class="row"><a class="gold" href="#vip">'+icon(1)+'会员权益</a><a class="account" href="#pay" aria-label="我的课件">'+icon(6)+'<span>我的课件</span></a></div>'
const books=[
 ['直流发电机',1,'初中','电磁感应','线圈转过半周，外电路电流为何不反向？','basic'],
 ['电动机',2,'初中','磁场对电流的作用','接通电路，观察线圈受力和转动方向。','motor'],
 ['条形磁铁',0,'初中','磁场与磁感线','旋转模型，观察磁感线如何穿过纸面。','magnet'],
 ['交流发电机',4,'高中','交变电流','对照线圈位置，观察交变电流如何产生。','ac'],
 ['分区磁场中的粒子',5,'高中','带电粒子运动','改变质量比，追踪粒子穿越不同磁场的轨迹。','particle'],
 ['充电器整流电路',3,'高中','桥式整流','切换电源方向，观察二极管如何改变电流路径。','charger']]
const features=[['基础演示','转动、暂停、复位或全屏，观察电刷与半环的接触变化。',''],['旋转缩放','在支持 WebGL 的浏览器中拖动模型，滚轮或双指缩放。','rotate'],['逐帧步进','每次前进 15°，在中性面前后比较电流方向。','step'],['转速调节','把转速从 0.2 倍调到 2 倍，放慢换向过程。','speed'],['反向转动','改变线圈转向，比较外电路中的电流方向。','reverse'],['关键角度','一键定位到 0°、90°、180° 或 270°，观察电流大小。','angle'],['多视角','切换俯视、沿轴和立体视角，观察线圈与磁场。','front'],['电流图像','对照转角与脉动直流曲线，观察峰值和过零时刻。','chartPanel'],['换向器特写','沿轴近看两个半环如何交替接触固定电刷。','commView'],['离线下载','提前下载 HTML 文件，复制到 U 盘，断网也能在支持 WebGL 的电脑上演示。','download']]
let idx=0,choice=0,mode=0,tab=0,grade=0,owned=false,savedOnly=false
const main=document.querySelector('main'),query=document.querySelector('#query')
const chips=(arr,n,k)=>'<div class="filters">'+arr.map((a,i)=>'<button data-'+k+'="'+i+'" aria-pressed="'+(n===i)+'" class="'+(n===i?'selected':'')+'">'+a+'</button>').join('')+'</div>'
const badge=vip=>'<i class="badge '+(vip?'':'free')+'">'+(vip?'VIP':'免费')+'</i>'
function shelf(){
 const q=query.value.toLowerCase().trim()
 document.querySelector('#library').innerHTML='<div class="titleline"><h2>课件库</h2>'+chips(['全部 6','初中物理','高中物理'],grade,'grade')+'</div><div class="shelf">'+(books.map(([title,p,g,topic,d],i)=>{
 if(grade&&g!==['','初中','高中'][grade]||q&&!(title+g+topic+d+(i?'':features.flat().join(''))).toLowerCase().includes(q))return ''
 return '<a class="thumb" href="'+books[i][5]+'.html"><span class="photo"><img src="/thumbs/lab'+p+'.webp" alt=""><i class="badge">免费 + VIP</i></span><strong>'+title+'</strong><small>'+g+' · '+topic+'</small></a>'
 }).join('')||'<p class="empty">没有匹配的课件，请换个关键词或切换年级。</p>')+'</div>'
}
function render(){
 let k=location.hash.slice(1)
 const choice=new URLSearchParams(location.search).get('checkout')
 if(!k&&(choice==='return'||Object.hasOwn(packages,choice))){
  const plan=packages[choice],url=cashier+choice
  if(!wechat){location.replace(url);return}
  main.innerHTML=vipStart.split('<article')[0]+'<article id="checkout"><a class="link" href="#vip">← 会员套餐</a><h1>'+(plan?plan[0]+' · ¥'+plan[1]:'会员登录')+'</h1><p>请点微信右上角「···」，选择「在浏览器打开」。</p><p>使用原邮箱登录'+(plan?'，核对套餐后点「打开支付宝付款」。已付款请先核验会员权益。':'，即可查看会员权益。')+'</p><hr><p>没有这个选项？复制下方地址，粘贴到手机浏览器打开。</p><input style="width:100%;box-sizing:border-box" id="portal" aria-label="会员地址" readonly><button class="btn wide" id="copyPortal">复制'+(plan?plan[0]+'付款':'登录')+'地址</button><p role="status" id="copyResult"></p></article>'
  document.getElementById('portal').value=url
  portal()
  return
 }
 if(choice)history.replaceState(null,'',location.pathname+location.hash)
 const requested=books.find(b=>k==='product/'+b[5])
 if(requested){location.replace(requested[5]+'.html');return}
 if(!pages.includes(k))k='product'
 if(k==='home')k='product'
 document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('on',a.hash==='#'+k))
 scrollTo(0,0)
 if(k==='product'){main.innerHTML='<div id="library"></div>';shelf()}
 else{main.innerHTML=parts[k];if(k==='pay')portal()}
}
main.addEventListener('click',e=>{
 const b=e.target.closest('[data-grade]')
 if(b){grade=+b.dataset.grade;shelf()}
})
query.oninput=()=>{if(document.querySelector('#library')){grade=0;shelf()}}
query.form.onsubmit=e=>{e.preventDefault();grade=0;if(!document.querySelector('#library'))location.hash='product';else shelf();requestAnimationFrame(()=>document.getElementById('library')?.scrollIntoView())}


function portal(){
 const field=document.getElementById('portal'),result=document.getElementById('copyResult')
 if(/MicroMessenger/i.test(navigator.userAgent))document.getElementById('goPortal')?.remove()
 field.onclick=()=>field.select()
 document.getElementById('copyPortal').onclick=async()=>{
  let ok=false
  try{await navigator.clipboard.writeText(field.value);ok=true}catch{field.focus();field.select();field.setSelectionRange(0,field.value.length);try{ok=document.execCommand('copy')}catch{}}
  result.textContent=ok?'已复制，请在浏览器地址栏粘贴打开。':'请长按上方地址，选择复制。'
 }
}
onhashchange=render;render()
