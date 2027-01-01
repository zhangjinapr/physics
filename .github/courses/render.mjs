import {parse} from 'parse5'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import {createHash} from 'node:crypto'
const read=f=>fs.readFileSync(f,'utf8').replaceAll('\r','')
const write=(f,h)=>fs.writeFileSync(f,h)
const grades=['八上','八下','九上','九下','高中'],paths=['junior/8a/','junior/8b/','junior/9a/','junior/9b/','senior/']
const esc=t=>String(t).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const title=r=>esc(r.title)+(r.exclusive?' · 充电专属':'')
const attr=(n,k)=>n.attrs?.find(a=>a.name===k)?.value
function* walk(n){yield n;for(const c of n.childNodes||[])yield*walk(c)}
const scope=n=>' '+n.attrs.find(a=>a.name.startsWith('data-astro-cid-')).name
const reg=r=>/^第\s*\d+\s*讲/.test(r.title)
const sort=(a,b)=>Number(a.title.match(/\d+/)?.[0]||0)-Number(b.title.match(/\d+/)?.[0]||0)
const cards=a=>a.map(r=>'<a style="display:flex;gap:12px;align-items:center;margin:10px 0" href="'+r.url+'" rel="noopener" target="_blank"><img loading="lazy" alt="" width="96" style="border-radius:8px" src="'+r.cover+'">'+r.grade+' · '+title(r)+' ↗</a>').join('')
export function render(before,all){
 const rows=all.filter(r=>!r.unavailable)
 const moves=new Map()
 for(const r of before.filter(x=>!x.unavailable)){
 const now=all.find(x=>x.cid&&x.cid===r.cid&&x.cover===r.cover)||all.find(x=>x.url===r.url)
 assert(now,'缺少旧记录')
 if(now.unavailable||now.url!==r.url)moves.set(r.url,now.unavailable?'/junior/'+['8a','8b','9a','9b'][grades.indexOf(now.grade)]+'/':now.url)
 }
 for(const r of rows){
 assert(/^https:\/\/www\.bilibili\.com\/video\/BV\w{10}(\?p=\d+)?$/.test(r.url))
 assert(/^\/covers\/BV\w{10}\.webp$/.test(r.cover)&&fs.existsSync('.'+r.cover))
 assert(!/[<>\u0000-\u001f]/.test(r.title+r.chapter)&&r.num>0)
 }
 const publicRows=rows.map(({grade,title,url,chapter,cover,exclusive})=>({grade,title,url,chapter,cover,exclusive:!!exclusive}))
 const data=JSON.stringify(publicRows)
 const old=read('course-guide.js')
 const js=old.replace(/^const rows=.*$/m,()=> 'const rows='+data)
 assert(js.includes('const rows='+data))
 const asset='course-guide.'+createHash('sha256').update(js).digest('hex').slice(0,16)+'.js'
 write(asset,js);write('course-guide.js',js);write('course-index.json',data)
 const auto=rows.filter(r=>r.auto).sort((a,b)=>(b.published||0)-(a.published||0)||sort(a,b))
 for(const f of fs.readdirSync('.',{recursive:true}).map(f=>f.replaceAll('\\','/')).filter(f=>!f.startsWith('.')&&f.endsWith('index.html'))){
 let html=read(f)
 if(!html.includes('/course-guide.'))continue
 const path=f.slice(0,-10),g=grades[paths.indexOf(path)]
 const group=rows.filter(r=>r.grade===g)
 html=html.replace(/https:\/\/www\.bilibili\.com\/video\/BV\w{10}(?:\?p=\d+)?/g,u=>moves.get(u)||u)
 .replace(/src="\/course-guide(?:\.[a-f0-9]+)?\.js"/g,'src="/'+asset+'"')
 .replace(/<!--sync-start-->[\s\S]*?<!--sync-end-->/g,'')
 .replace(/<a href="\/junior\/8a\/"[^>]*>专题\s*\d[^<]*<\/a>/g,'')
 .replaceAll('再做专题 6','再练习判断像的性质').replaceAll('再练专题6','再练习判断像的性质')
 .replaceAll('专题 6 · 凸透镜成像规律 ↗','凸透镜成像规律 ↗')
 .replaceAll('B 站免费课','B 站课程').replaceAll('电路故障免费课','电路故障专题课').replaceAll('免费课专题','课程专题')
 .replaceAll('下列视频可在哔哩哔哩免费观看，无需购买专题课。','点击下方课程前往哔哩哔哩，部分视频为充电专属。')
 .replace(/"name":"专题\s*6 · (凸透镜练习|成像练习)","url":"\/junior\/8a\/"/g,'"name":"八上课程目录","url":"/junior/8a/"')
 const edits=[],nodes=[...walk(parse(html,{sourceCodeLocationInfo:true}))]
 const one=(k,v)=>{const n=nodes.find(n=>attr(n,k)===v);assert(n,f+' missing '+v);return n}
 const span=(a,b,x)=>edits.push([a,b,x])
 const loc=n=>n.sourceCodeLocation
 const inside=(n,s)=>span(loc(n).startTag.endOffset,loc(n).endTag.startOffset,s)
 const insert=(n,s)=>{if(s)span(loc(n).endOffset,loc(n).endOffset,'<!--sync-start-->'+s+'<!--sync-end-->')}
 if(path===''){
 for(const [i,key] of grades.entries()){
 const term=one('id','term'+i),box=[...walk(term)].find(n=>attr(n,'class')==='row'),d=scope(box)
 const pick=rows.filter(r=>r.grade===key&&(key==='高中'||reg(r))).sort(sort).slice(0,3)
 assert(pick.length)
 inside(box,pick.map(r=>'<a href="'+r.url+'"'+d+' rel="noopener" target="_blank"><img alt="" src="'+r.cover+'" height="60" width="100"'+d+' loading="lazy"><span'+d+'>'+title(r)+' ↗</span></a>').join(''))
 }
 const top=one('id','view0')
 if(auto.length)insert([...walk(top)].find(n=>n.tagName==='header'),'<details style="margin:12px 0"><summary style="cursor:pointer">新课 · '+title(auto[0])+'</summary>'+cards(auto.slice(0,3))+'<a href="/courses/#updates">更多新课 →</a></details>')
 }
 if(path==='courses/'&&auto.length)insert(one('id','grades'),'<section id="updates"><h2>新课与专题</h2>'+[...new Set(auto.map(r=>r.grade))].map(k=>'<details open><summary>'+k+'</summary>'+cards(auto.filter(r=>r.grade===k))+'</details>').join('')+'</section>')
 if(path==='junior/'){
 for(const key of grades.slice(0,4)){
 const box=one('data-volume',key),d=scope(box),chap=[...walk(box)].filter(n=>attr(n,'class')==='chapter')
 const a=rows.filter(r=>r.grade===key)
 span(loc(chap[0]).startOffset,loc(chap.at(-1)).endOffset,[...new Set(a.map(r=>r.num))].map((num,i)=>{
 const list=a.filter(r=>r.num===num)
 return '<details class="chapter"'+d+(i?'':' open')+'><summary'+d+'><span'+d+'>'+(num===13?'复习':'第 '+num+' 章')+'</span><strong'+d+'>'+esc(list[0].chapter)+'</strong></summary><div class="lessons"'+d+'>'+list.map(r=>'<a href="'+r.url+'"'+d+' data-course="'+key+'" rel="noopener" target="_blank"><div class="cover"'+d+'><img alt="" src="'+r.cover+'"'+d+' height="270" width="480" loading="lazy">'+(r.url.includes('?p=')?'<span'+d+'>P'+r.url.split('=')[1]+'</span>':'')+'</div><span'+d+'>'+title(r)+'</span><span aria-hidden="true"'+d+'>↗</span></a>').join('')+'</div></details>'
 }).join(''))
 }
 }
 if(g&&g!=='高中'){
 const sections=nodes.filter(n=>n.tagName==='section'&&/^(regular|extra-\d)$/.test(attr(n,'id')))
 const d=scope(sections[0]),regular=group.filter(reg).sort(sort),extras=group.filter(r=>!reg(r))
 const links=new Map(),labels=['专题提升','习题答疑','新版试听','复习与补充']
 const blocks=[regular,...labels.map((_,i)=>extras.filter(r=>(/^专题/.test(r.title)?0:r.title.includes('答疑')?1:r.title.includes('试听')?2:3)===i))]
 const markup=blocks.map((list,i)=>{
 if(!list.length)return ''
 const id=i?'extra-'+(i-1):'regular',name=i?labels[i-1]:'同步正课'
 if(i)links.set(id,name)
 return '<section'+d+' id="'+id+'"><h2'+d+'>'+name+'</h2><div class="videoGrid"'+d+'>'+list.map(r=>{
 let anchor=''
 if(!i&&!links.has('ch-'+r.num)){links.set('ch-'+r.num,r.chapter);anchor=' id="ch-'+r.num+'"'}
 return '<div class="lesson"'+d+anchor+'><button aria-label="播放'+title(r)+'" type="button" aria-haspopup="dialog"'+d+' data-video="'+r.url+'"><span'+d+' class="poster"><img alt="" height="250" src="'+r.cover+'" width="400"'+d+' loading="lazy"><span'+d+' aria-hidden="true">▶</span></span><small'+d+'>'+esc(r.chapter)+'</small><strong'+d+'>'+title(r)+'</strong></button><a href="'+r.url+'"'+d+' rel="noopener" target="_blank">在 B 站观看 ↗</a></div>'
 }).join('')+'</div></section>'
 }).join('')
 span(loc(sections[0]).startOffset,loc(sections.at(-1)).endOffset,markup)
 inside(one('aria-label','章节跳转'),[...links].map(([id,label])=>'<a href="#'+id+'"'+d+'>'+esc(label)+'</a>').join(''))
 }
 if(g==='高中'){
 const ps=[...walk(one('id','senior'))].filter(n=>n.tagName==='p'&&n.childNodes.some(a=>a.tagName==='a'&&attr(a,'href')?.includes('bilibili.com/video/')&&a.childNodes.some(i=>i.tagName==='img')))
 span(loc(ps[0]).startOffset,loc(ps.at(-1)).endOffset,group.map(r=>'<p><a href="'+r.url+'" rel="noopener" target="_blank"><img alt="" src="'+r.cover+'" width="120" class="rounded inline mr-3">'+esc(r.chapter)+' · '+title(r)+' ↗</a></p>').join(''))
 }
 for(const [a,b,x] of edits.sort((a,b)=>b[0]-a[0]))html=html.slice(0,a)+x+html.slice(b)
 if(g)html=html.replace(/(<script[^>]*application\/ld\+json[^>]*>)(.*?)(<\/script>)/gs,(m,a,b,z)=>{
 const j=JSON.parse(b),p=(j['@graph']||[j]).find(t=>t['@type']==='CollectionPage')
 if(!p)return m
 p.mainEntity.itemListElement=group.map((r,i)=>({'@type':'ListItem',position:i+1,name:g+' · '+r.chapter+' · '+r.title+(r.exclusive?' · 充电专属':''),url:r.url}))
 if('numberOfItems' in p.mainEntity)p.mainEntity.numberOfItems=group.length
 return a+JSON.stringify(j).replaceAll('<','\\u003c')+z
 })
 for(const r of (path==='junior/'?rows.filter(r=>grades.slice(0,4).includes(r.grade)):group))assert(html.includes('href="'+r.url+'"'),f+': '+r.title)
 assert(html.includes('/'+asset)&&html.includes('visit-v1.js'))
 write(f,html)
 }
}

