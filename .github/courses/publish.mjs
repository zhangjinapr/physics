import fs from 'node:fs'
import {createHash} from 'node:crypto'
import assert from 'node:assert/strict'
import {sync} from './sync.mjs'
import {render} from './render.mjs'
const file='.github/courses/state.json'
const rows=JSON.parse(fs.readFileSync(file)),previous=structuredClone(rows)
const outcome=await sync(rows)
for(const warning of outcome.notes)console.log('::warning::'+warning.replace(/[\r\n%]/g,' '))
assert(outcome.archived.length<=Math.max(8,rows.length*.1),'异常大量分集变动，停止发布')
assert(outcome.seen.size>=new Set(previous.filter(r=>!r.unavailable).map(r=>r.cover)).size*.85,'数据不足，停止发布')
for(const r of rows)if(!r.unavailable)assert(typeof r.exclusive==='boolean','未核实观看权限 '+r.url)
render(previous,rows)
fs.writeFileSync(file,JSON.stringify(rows,null,2)+'\n')
const summary={month:new Date(Date.now()+28800000).toISOString().slice(0,7),collections:outcome.groups.size,videos:outcome.seen.size,lessons:rows.filter(r=>!r.unavailable).length,revision:createHash('sha256').update(fs.readFileSync('course-index.json')).digest('hex')}
fs.writeFileSync('course-sync.json',JSON.stringify(summary)+'\n')
if(process.env.GITHUB_STEP_SUMMARY)fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY,'已核实 '+outcome.seen.size+' 个视频，新增 '+outcome.added.length+' 条，归档 '+outcome.archived.length+' 条。'+outcome.notes.join(' · '))

