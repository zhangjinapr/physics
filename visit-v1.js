(()=>{
 const art=document.querySelector('.campus img.art')
 const sky=document.querySelector('[data-zz-scene]')
 if(art&&sky){const sync=()=>sky.setAttribute('href',art.currentSrc||art.src);art.addEventListener('load',sync);if(art.complete)sync()}
 const yard=document.querySelector('.wrap.yard')
 if(yard){
  const load=()=>yard.style.removeProperty('--zz-yard')
  if('IntersectionObserver' in window){const io=new IntersectionObserver(entries=>{if(entries[0].isIntersecting){load();io.disconnect()}},{rootMargin:'120px'});io.observe(yard)}else load()
 }
 if(location.hostname!=='www.zhangzhuanzhu.com'||window.top!==window.self||navigator.globalPrivacyControl||navigator.doNotTrack==='1')return
 const page=document.currentScript.dataset.page
 const sources={baidu:'百度',bing:'必应',sogou:'搜狗','360':'360',weixin:'微信',wechat:'微信',bilibili:'B站',b站:'B站',douyin:'抖音',xiaohongshu:'小红书',xhs:'小红书',zhihu:'知乎',doubao:'豆包',deepseek:'DeepSeek',yuanbao:'元宝',kimi:'Kimi',google:'Google'}
 const params=new URLSearchParams(location.search)
 let channel='直接或未知'
 try{
  const host=document.referrer?new URL(document.referrer).hostname:''
  const known=Object.entries({'baidu.com':'百度','bing.com':'必应','sogou.com':'搜狗','so.com':'360','weixin.qq.com':'微信','bilibili.com':'B站','b23.tv':'B站','douyin.com':'抖音','xiaohongshu.com':'小红书','zhihu.com':'知乎','doubao.com':'豆包','deepseek.com':'DeepSeek','yuanbao.tencent.com':'元宝','kimi.com':'Kimi','kimi.moonshot.cn':'Kimi','google.com':'Google'}).find(([k])=>host===k||host.endsWith('.'+k))
  const src=(params.get('utm_source')||'').toLowerCase()
  if(Object.hasOwn(sources,src))channel=sources[src]
  else if(known)channel=known[1]
  else if(host&&host!==location.hostname)channel='其他'
  else channel=sessionStorage.getItem('zz-from')||channel
  sessionStorage.setItem('zz-from',channel)
 }catch{}
 function send(action){try{fetch('https://zz-site-insights.zhangzhuanzhu.workers.dev/event',{method:'POST',mode:'cors',credentials:'omit',keepalive:true,referrerPolicy:'no-referrer',body:JSON.stringify([page,channel,action])}).catch(()=>{})}catch{}}
 send('浏览')
 if(page==='课件库'){
  const view=()=>{if(location.hash==='#vip')send('会员页')}
  view();window.addEventListener('hashchange',view)
 }
 document.addEventListener('click',e=>{
  if(!e.isTrusted)return
  const el=e.target.closest('button,a,[data-contact],[data-video],summary')
  if(!el)return
  let action
  const href=el.getAttribute('href')||''
  if(el.matches('[data-contact]')||el.matches('summary')&&el.textContent.includes('联系张老师'))action='咨询'
  else if(el.id==='copy-wechat')action='复制微信'
  else if(el.id==='copy-account')action='复制公众号'
  else if(/(?:#vip\/|checkout=)(month|quarter|year)$/.test(href))action=({month:'月卡',quarter:'季卡',year:'年卡'})[href.split(/[\/=]/).pop()]
  else if(href.includes('bilibili.com/video/')||el.matches('[data-video]')||el.closest('.videoGrid'))action='视频'
  else if(href.startsWith('https://zz-physics-checkout.pages.dev/junior/')||/^(?:\/library\/|\/experiments\/)|^(?:basic|magnet|motor|charger|ac)\.html/.test(href))action='实验'
  else if(/^\/(?:learn\/|junior\/(?:buoyancy|circuit-faults))/.test(href))action='专题'
  else if(/^\/(junior|senior|courses)\//.test(href))action='课程'
  if(action)send(action)
 },true)
})()
