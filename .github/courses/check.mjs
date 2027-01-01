import fs from 'node:fs'
import assert from 'node:assert/strict'
import {grade,chapter} from './sync.mjs'
import {render} from './render.mjs'
import os from 'node:os'
import path from 'node:path'
const cwd=process.cwd(),tmp=fs.mkdtempSync(path.join(os.tmpdir(),'guide-test-'))
const rows=JSON.parse(fs.readFileSync('.github/courses/state.json'))
assert.equal(grade('初三下学期物理'),'九下')
assert.equal(grade('高一物理必修一'),'高中')
assert.equal(grade('中考物理真题'),'中考')
assert.equal(grade('生活日常'),'')
for(const p of ['index.html','junior/index.html','junior/9b/index.html','senior/index.html','courses/index.html','course-guide.js','covers'])fs.cpSync(p,path.join(tmp,p),{recursive:true})
try{
process.chdir(tmp)
const next=structuredClone(rows)
for(const [i,g] of ['九下','中考','高中'].entries()){
 const b='BV111111111'+i,cover='/covers/'+b+'.webp'
 fs.copyFileSync('.'+rows[0].cover,'.'+cover)
 next.push({grade:g,title:'第 4 讲 · 测试'+g,auto:true,exclusive:false,cover,url:'https://www.bilibili.com/video/'+b,...chapter(g,'测试','新章','测试合集',next)})
}
render(rows,next)
for(const [f,g] of [['index.html','九下'],['junior/index.html','九下'],['junior/9b/index.html','九下'],['courses/index.html','中考'],['senior/index.html','高中'],['course-index.json','高中'],['course-guide.js','中考']])assert(fs.readFileSync(f,'utf8').includes('测试'+g),f)
const html=fs.readFileSync('index.html','utf8')
render(next,next)
assert.equal(fs.readFileSync('index.html','utf8')===html,true)
console.log('新合集、分级、搜索、课程页、首页、AI 索引和重复执行检查通过')
}finally{process.chdir(cwd);fs.rmSync(tmp,{recursive:true,force:true})}
