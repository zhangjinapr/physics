// From repository root, run node .github/learning/build.cjs after changing the catalog.
// Only public catalog fields and independently written examples are used here.
const fs=require('node:fs'),assert=require('node:assert/strict'),units=require('./units.cjs')
const base='https://www.zhangzhuanzhu.com',dir='/library/topics/',full=s=>new URL(s,base).href
const read=f=>fs.readFileSync(f,'utf8').replaceAll('\r','')
const esc=v=>String(v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const script=v=>'<script type="application/ld+json">'+JSON.stringify(v).replaceAll('<','\\u003c')+'</script>'
const source=read('library/catalog.js')
const data=source.slice(source.indexOf('const books='),source.indexOf('const resetQuery=')).replace(/^const main=.*$/m,'')
assert(data.startsWith('const books=')&&data.includes('const cover='))
const catalog=Function('topics','thumbPath',data+'\nreturn entries.map(e=>({...e,image:new URL(cover(e),"https://www.zhangzhuanzhu.com/library/").pathname}))')({},'/thumbs/lab')
const lookup=new Map(catalog.map(x=>[x.id||x.slug,x]))
const used=new Set()
const groups=units.map(([slug,grade,title,ids,q,answer,example,work,experiment,readMore,source])=>{
 const labs=ids.filter(id=>lookup.has(id)).map(id=>{
 assert(!used.has(id),'duplicate course '+id);used.add(id)
 const x=lookup.get(id)
 assert(fs.existsSync('.'+x.image),x.image)
 return {...x,link:x.id?'https://zz-physics-checkout.pages.dev/junior/'+id:'https://zz-physics-checkout.pages.dev/'+x.slug}
 })
 return {slug,grade,title,path:dir+slug+'/',labs,q,answer,example,work,experiment,readMore,source}
}).filter(g=>g.labs.length)
assert.equal(used.size,catalog.length,'Assign new courses to units.cjs before generating')
const header='<header><div class="wrap"><a class="logo" href="/"><svg aria-hidden="true" viewBox="0 0 40 40"><g stroke="#53e4cd" stroke-width="2.5" fill="none"><ellipse cx="20" cy="20" rx="18" ry="7" transform="rotate(45 20 20)"/><ellipse cx="20" cy="20" rx="18" ry="7" transform="rotate(-45 20 20)"/></g><circle cx="20" cy="20" r="4" fill="#ffdc97"/></svg>张专注物理</a><nav aria-label="全站导航"><a href="/courses/">课程</a><a href="/library/">课件库</a></nav></div></header>'
const footer='<footer><a href="/about/">张专注物理 · 关于张专注老师</a><a href="https://space.bilibili.com/3546652428208361" rel="noopener">张专注物理的 B 站主页 ↗</a></footer>'
const img=(x,priority=false)=>'<img alt="" src="'+x.image+'" width="640" height="360" decoding="async" '+(priority?'fetchpriority="high"':'loading="lazy"')+'>'
const css=dir+'lessons.css?v='+require('node:crypto').createHash('sha256').update(read('library/topics/lessons.css')).digest('hex').slice(0,10)
function page(path,title,desc,image,body,parts,group){
 const url=full(path),imageUrl=full(image)
 const crumbs=[['首页','/'],['课件库','/library/'],['实验专题',dir]]
 if(group)crumbs.push([group.title,path])
 const nav=crumbs.slice(1).map(([label,href])=>href===path?esc(label):'<a href="'+href+'">'+esc(label)+'</a>').join('<span aria-hidden="true">/</span>')
 const schema={'@context':'https://schema.org','@graph':[
 {'@type':group?'WebPage':'CollectionPage','@id':url+'#page',name:title,url,description:desc,inLanguage:'zh-CN',image:imageUrl,isPartOf:{'@id':base+'/#website'},breadcrumb:{'@id':url+'#crumbs'},mainEntity:{'@id':url+'#list'}},
 {'@type':'WebSite','@id':base+'/#website',url:base+'/',name:'张专注物理',inLanguage:'zh-CN',sameAs:['https://space.bilibili.com/3546652428208361']},
 {'@type':'BreadcrumbList','@id':url+'#crumbs',itemListElement:crumbs.map(([name,item],i)=>({'@type':'ListItem',position:i+1,name,item:full(item)}))},
 {'@type':'ItemList','@id':url+'#list',name:group?group.title+'配套实验':'初高中物理实验专题',numberOfItems:parts.length,itemListElement:parts.map(([name,link],i)=>({'@type':'ListItem',position:i+1,name,url:full(link)}))}
 ]}
 const html=`<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title><meta name="description" content="${esc(desc)}"><link rel="canonical" href="${url}">
<meta property="og:type" content="website"><meta property="og:locale" content="zh_CN"><meta property="og:site_name" content="张专注物理"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${url}"><meta property="og:image" content="${imageUrl}"><meta name="twitter:card" content="summary_large_image">
<link rel="stylesheet" href="${css}">${script(schema)}<script src="/visit-v1.js" defer data-page="实验"></script></head>
<body>${header}<main><nav aria-label="当前位置" class="trail">${nav}</nav>${body}</main>${footer}</body></html>\n`
 fs.mkdirSync('.'+path,{recursive:true});fs.writeFileSync('.'+path+'index.html',html)
}
function tile(x){
 const text=x.d.replace(/[。；]$/,'')
 return '<a class="tile" href="'+x.link+'">'+img(x)+'<h3>'+esc(x.title)+'</h3><p>'+esc(text)+'</p><span>打开实验 →</span></a>'
}
for(let [i,g] of groups.entries()){
 const x=g.labs[0],next=groups[(i+1)%groups.length]
 const content=`<section class="top"><div><span class="kicker">${g.grade}物理　·　${esc(g.title)}</span><h1>${esc(g.q)}</h1><p>${esc(g.answer)}</p>
 <div class="go"><a class="action" href="${x.link}">打开实验 →</a><a href="#labs">全部 ${g.labs.length} 个实验 ↓</a></div></div>
 <figure><a href="${x.link}">${img(x,true)}<figcaption><strong>${esc(x.title)}</strong><span aria-hidden="true">↗</span></figcaption></a></figure></section>
 <div class="task"><section><h2>先算一题</h2><p>${esc(g.example)}</p><details><summary>查看解题过程</summary><p>${esc(g.work)}</p></details></section>
 <section class="steps"><h2>动手验证</h2><p>${esc(g.experiment)}</p><a href="${g.source}">${esc(g.readMore)} →</a></section></div>
 <section id="labs" class="labs"><div class="line"><h2>${esc(g.title)}实验</h2><a href="/library/">在课件库搜索 ↗</a></div><div class="gallery">${g.labs.map(tile).join('\n')}</div></section>
 <nav class="switch" aria-label="更多实验"><a href="${dir}">← 全部专题</a><a href="${next.path}">${esc(next.title)} →</a></nav>`
 const brief=g.answer.length>92?g.answer.slice(0,92).replace(/[^。]+$/,''):g.answer
 page(g.path,g.q+'｜'+g.grade+'物理实验｜张专注物理',brief||g.answer,x.image,content,g.labs.map(l=>[l.title,l.link]),g)
}
const row=(g,i)=>'<a class="row" href="'+g.path+'">'+img(g.labs[0],i===0)+'<div><small>'+g.labs.length+' 个实验</small><h3>'+esc(g.title)+' ↗</h3><p>'+esc(g.q)+'</p></div></a>'
const top='<section class="cover"><span class="kicker">张专注物理 · 互动实验室</span><h1>初高中物理实验专题</h1><p>选一个问题，先做预测，再用实验验证。每个专题都附有例题和解题过程。</p><nav class="jump" aria-label="选择学段"><a href="#junior">初中物理 ↓</a><a href="#senior">高中物理 ↓</a><a href="/library/">搜索课件 ↗</a></nav></section>'
const byStage=['初中','高中'].map((stage,i)=>'<section class="band" id="'+(i?'senior':'junior')+'"><h2>'+stage+'物理</h2><div class="units">'+groups.filter(g=>g.grade===stage).map(row).join('\n')+'</div></section>').join('')
page(dir,'初高中物理实验专题与例题｜张专注物理','用互动实验理解初高中物理。按力学、热学、光学、电磁学和波动等主题找实验，结合分步例题和配套课程验证物理规律。',groups.find(x=>x.slug==='conveyor').labs[0].image,top+byStage,groups.map(g=>[g.title,g.path]))
const shelf='library/index.html'
let html=read(shelf).replace(/<!--units-->[^]*?<!--endunits-->/,'')
const list='<section aria-label="按专题浏览"><h2>按问题找实验</h2><p><a href="/library/topics/">实验专题与例题</a></p>'+groups.map(g=>'<p><a href="'+g.path+'">'+g.title+'</a> · '+g.q+'</p>').join('')+'</section>'
html=html.replace('<article><h1>张专注物理 · 教师交互课件库</h1>','$&<!--units-->'+list+'<!--endunits-->')
assert(html.includes('<!--units-->'))
fs.writeFileSync(shelf,html)
console.log('Built',groups.length,'guides for',used.size,'experiments')
