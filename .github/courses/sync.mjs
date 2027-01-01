import fs from 'node:fs'
import assert from 'node:assert/strict'
import {setTimeout as delay} from 'node:timers/promises'
const uid='3546652428208361',api='https://api.bilibili.com/x/',base='https://www.bilibili.com/video/'
const safe=t=>typeof t==='string'&&t.length<=220&&!/[<>\x00-\x1f]/.test(t)
const omit=/付费|咨询|一对一|1\s*v\s*1|直播|报名|广告|推广|会员专属|充电专属|招生|团购|加微|私信|https?:/i
const course=/物理|新课|专题|课堂|同步课|电学|真题|高考|中考|答疑|力学|电学|光学|电磁|浮力|机械能|电路|压强|运动学/
export function grade(s){
 const t=s.replace(/初二|八年级|8年级/g,'八').replace(/初三|九年级|9年级/g,'九').replace(/七年级|初一|7年级/g,'七').replace(/[\s·（()）册]/g,'')
 return t.match(/[八九][上下]/)?.[0]||(/高[一二三中考]|必修/.test(t)?'高中':/中考/.test(t)?'中考':/七[上下]|初中|[七八九]物理/.test(t)?'初中':'')
}
export function chapter(g,t,section,group,rows){
 let label=section&&section!=='正片'?section.replace(/^第[一二三四五六七八九十\d]+章\s*/,''):''
 let existing=rows.filter(r=>r.grade===g)
 let hit=existing.filter(r=>r.chapter.length>1&&(label===r.chapter||!label&&t.includes(r.chapter))).sort((a,b)=>b.chapter.length-a.chapter.length)[0]
 if(!hit&&!label){
 const key=({八上:[/长度|时间测量|单位换算/,/机械运动|速度/,/声音|声现象|回声/,/光|透镜|成像/,/物态|汽化|凝固/,/质量|密度/],八下:[/重力|弹力|力的/,/惯性|平衡|摩擦/,/压强|连通器/,/浮力|沉浮|阿基米德/,/杠杆|滑轮|机械效率|功率/,/机械能|动能|势能/],九上:[/内能|比热容/,/热机/,/电路图|实物图/,/故障|电表/,/欧姆|电阻/,/电功|焦耳/,/磁场|电磁铁/,/电动机|发电机/],九下:[/家庭|安全用电|家用电器/]})[g]?.findIndex(r=>r.test(t))
 if(key>=0)hit=existing.find(r=>r.num===key+(g==='八下'?7:1))
 }
 if(hit)return {num:hit.num,chapter:hit.chapter}
 const name=label||group.replace(/^合集[·・]?/,'')||g+'物理'
 return {chapter:name,num:existing.find(r=>r.chapter===name)?.num||Math.max(0,...existing.map(r=>r.num))+1}
}
async function get(path,img=false){
 for(let i=0;i<3;i++){
 try{
 const r=await fetch(img?path:api+path,{headers:{Referer:'https://www.bilibili.com/'},signal:AbortSignal.timeout(15000),redirect:'error'})
 if(!r.ok)throw Error('HTTP '+r.status)
 if(img){const b=Buffer.from(await r.arrayBuffer());assert(b.length<2000000&&b.toString('ascii',8,12)==='WEBP');return b}
 const j=await r.json();if(j.code!==0||!j.data)throw Error('B站接口 '+j.code);return j.data
 }catch(e){if(i===2||/352|412/.test(e.message))throw e;await delay(1600*(i+1))}
 }
}
const view=async id=>{
 assert(/^BV[\da-zA-Z]{10}$/.test(id))
 await delay(450)
 const d=await get('web-interface/view?bvid='+id)
 assert(d.bvid===id&&String(d.owner.mid)===uid&&d.owner.name==='张专注物理','作者不匹配')
 return d
}
export async function sync(rows){
 const seen=new Set(),groups=new Set(),notes=[],added=[],moved=[],archived=[]
 const byId=id=>rows.filter(r=>r.url.split('?')[0]===base+id)
 async function ingest(id,group='',section='',seed=null){
 if(seen.has(id))return
 const prior=byId(id),d=seed||await view(id)
 if(!safe(d.title)||!prior.length&&omit.test(d.title)||d.state!==0||!d.rights||d.rights.pay||d.rights.is_stein_gate||d.is_paid)return
 if(!prior.length&&(!/物理|力学|电学|光学|浮力|电磁|机械能|电路|压强|运动学|科版|中考|高考|每日答疑/.test(group+d.title)||!group&&d.tid!==208))return
 assert(d.pages?.length&&d.pages.length===d.videos&&new Set(d.pages.map(p=>p.cid)).size===d.pages.length,'分集不完整 '+id)
 const exclusive=Boolean(d.rights.is_upower_exclusive||d.is_upower_exclusive||d.is_upower_play)
 const cover='/covers/'+id+'.webp',pic=d.pic.replace(/^http:/,'https:')
 const all=d.pages.map((p,i)=>{
 assert(p.page===i+1&&Number.isSafeInteger(p.cid)&&p.cid>0)
 const cid=String(p.cid),multi=d.pages.length>1||prior.some(r=>r.url.includes('?p='))
 const url=base+id+(multi?'?p='+p.page:'')
 const old=prior.find(c=>c.cid===cid)||prior.find(c=>!c.cid&&c.url===url)
 const source=multi?p.part:d.title
 if(!safe(source)||!old&&omit.test(source)||!old&&/^动画/.test(source))return
 const g=old?.grade||grade(source)||grade(d.title)||grade(section)||grade(group)||(/物理|答疑/.test(group+d.title)?'物理专题':'')
 if(!g){notes.push('待分级 '+id);return}
 const title=old&&(!old.source||old.source===source||old.custom||!multi&&!old.auto)?old.title:source.replace(/^.*?(?=第\s*\d+\s*讲)/,'').replace(/^新课\s*/,'').replace(/^第\s*(\d+)\s*讲[ ：:·]+/,'第 $1 讲 · ')
 return {old,row:{...(old||{auto:true,published:d.pubdate,...chapter(g,source,section,group,rows)}),grade:g,title,url,cover,cid,source,pic,exclusive}}
 }).filter(Boolean)
 if(!all.length)return
 if(!fs.existsSync('.'+cover)||prior.some(r=>r.pic!==pic)){
 assert(/^https:\/\/i\d+\.hdslb\.com\/bfs\/[\w./-]+$/.test(pic))
 fs.writeFileSync('.'+cover,await get(pic+'@480w.webp',true))
 }
 for(const {old,row} of all){
 if(old){if(old.url!==row.url)moved.push(row.title);Object.assign(old,row);delete old.unavailable}
 else{rows.push(row);added.push(row)}
 }
 let checkPages
 for(const old of prior)if(!all.some(v=>v.old===old)&&!old.unavailable){
 if(!old.cid)throw Error('分集身份未确认')
 const a=checkPages??=await get('player/pagelist?bvid='+id)
 assert(a.length===d.pages.length&&a.every((p,k)=>p.cid===d.pages[k].cid),'分集接口不一致')
 old.unavailable=true;archived.push(old.title)
 }
 seen.add(id)
 }
 for(let n=1;n<=50;n++){
 const l=(await get('polymer/web-space/seasons_series_list?mid='+uid+'&page_num='+n+'&page_size=20')).items_lists
 assert(l.page.page_num===n&&l.seasons_list.length+l.series_list.length>0,'合集列表不完整')
 for(const {meta,archives} of l.seasons_list){
 const name=meta.name
 if(omit.test(name)||!safe(name)||!(course.test(name)||grade(name)))continue
 if(!meta.total)continue
 const d=await view(archives[0].bvid),season=d.ugc_season
 assert(season?.id===meta.season_id&&season.sections.flatMap(s=>s.episodes).length>=meta.total,'合集不完整 '+meta.season_id)
 groups.add(meta.season_id)
 for(const s of season.sections)for(const e of s.episodes){
 if(String(e.arc?.author?.mid)!==uid||(!byId(e.bvid).length&&omit.test(e.title))||!safe(s.title||'正片'))continue
 await ingest(e.bvid,name,s.title,e.bvid===d.bvid?d:null)
 }
 }
 for(const {meta} of l.series_list){
 if(!safe(meta.name)||omit.test(meta.name)||!course.test(meta.name))continue
 for(let page=1;page<=50;page++){
 const r=await get('series/archives?mid='+uid+'&series_id='+Number(meta.series_id)+'&pn='+page+'&ps=30')
 for(const e of r.archives)await ingest(e.bvid,meta.name)
 if(r.archives.length<30)break
 }
 }
 if(n*l.page.page_size>=l.page.total)break
 }
 for(const id of new Set(rows.filter(r=>!r.unavailable).map(r=>r.url.slice(base.length).split('?')[0])))if(!seen.has(id))await ingest(id)
 assert(groups.size&&seen.size>0,'没有已验证合集')
 let offset=''
 try{
 for(let i=0;i<1;i++){
 const f=await get('polymer/web-dynamic/v1/feed/space?host_mid='+uid+(offset?'&offset='+encodeURIComponent(offset):''))
 for(const item of f.items){
 const v=item.modules?.module_dynamic?.major?.archive
 if(item.type==='DYNAMIC_TYPE_AV'&&v&&course.test(v.title)&&!omit.test(v.title)&&grade(v.title))await ingest(v.bvid)
 }
 if(!f.has_more||!f.offset||offset===f.offset)break
 offset=f.offset
 }
 }catch(e){notes.push('动态补查失败 '+e.message)}
 rows.sort((a,b)=>['八上','八下','九上','九下','高中','中考','初中','物理专题'].indexOf(a.grade)-['八上','八下','九上','九下','高中','中考','初中'].indexOf(b.grade)||a.num-b.num)
 const live=rows.filter(r=>!r.unavailable)
 assert(live.length>=100&&new Set(live.map(r=>r.url)).size===live.length,'目录异常或地址冲突')
 console.log({groups:groups.size,verified:seen.size,added:added.length,moved:moved.length,archived:archived.length,live:live.length,notes})
 return {added,notes,archived,seen,groups}
}
