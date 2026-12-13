import test from 'node:test'
import assert from 'node:assert/strict'
import {byId,projects,tracks,scenes,levels,resources} from '../docs/projects.js'
import {fresh,validate,makeRoute,filterProjects,stages,total,tags} from '../docs/core.js'
import {readFileSync} from 'node:fs'
const base={query:'',level:[],scene:[],tag:[],order:0}
const filter=f=>filterProjects(projects,{...base,...f},fresh()).map(p=>p.id)
test('Every project includes a source, prerequisites, dependencies and three exercise goals',()=>{
 assert.equal(Object.keys(byId).length,21)
 for(const p of projects){
  assert.ok(p.commands&&p.need&&p.summary&&p.why&&levels[p.level]&&scenes[p.scene])
  assert.ok(p.url.startsWith('https://github.com/')&&p.source.startsWith(p.url+'/blob/')&&p.source.endsWith('Cargo.toml'))
  assert.ok(p.tags.length===3&&p.deps.length>=2&&p.deps.every(([name,role])=>name&&role))
  assert.equal(p.tasks.length,3);assert.ok(p.tasks.every(t=>t.length>16))
 }
 assert.equal(resources.length,9)
 for(const r of resources)assert.equal(new URL(r[3]).protocol,'https:')
})
test('Filters combine across criteria and search is case insensitive',()=>{
 const f={level:[0],scene:[1],tag:[tags.indexOf('文件操作')]}
 assert.deepEqual(filter(f),['fd','bat'])
 assert.deepEqual(filter({...f,query:' SYNTECT '}),['bat'])
 assert.deepEqual(filter({...f,query:'invalid-search'}),[])
 assert.deepEqual(filter({scene:[1,2],level:[2]}),['yew'])
 for(const i in tags)assert.ok(filter({tag:[Number(i)]}).length)
 assert.equal(filter({order:2})[0],'clap')
})
test('All 48 standard schedules contain valid projects, no gaps, valid week spans, and ordered stages',()=>{
 for(const track of tracks.keys())for(const base of [0,1])for(const pace of [3,5,8,12]){
  const r=makeRoute({track,base,pace},fresh())
  assert.equal(r.ids.includes('rustlings'),!base)
  const s=stages(r)
  assert.equal(s.length,3);assert.deepEqual(s.flatMap(x=>x.ps.map(p=>p.id)),r.ids)
  assert.equal(new Set(r.ids).size,r.ids.length)
  assert.ok(s.every(x=>x.ps.length&&x.weeks))
  assert.equal(Number(s.at(-1).weeks.match(/\d+/g).at(-1)),Math.ceil(total(r.ids.map(x=>byId[x]))/pace))
 }
})
test('Favorites generate a custom plan, including a single item',()=>{
 const d=fresh();d.favorites=['mini-redis','bat','axum']
 const r=makeRoute({track:tracks.length,base:0,pace:5},d)
 assert.deepEqual(r.ids,['bat','axum','mini-redis'])
 r.ids.pop();assert.equal(stages(r).length,2)
 r.ids.pop();assert.equal(stages(r).length,1)
})
test('Backups round trip and reject invalid progress or unknown projects',()=>{
 const d=fresh();d.favorites=['bat'];d.done.bat=[0,1];d.recent=['bat'];d.theme='dark'
 d.route=makeRoute({track:2,base:1,pace:8},d)
 assert.deepEqual(validate(JSON.parse(JSON.stringify(d))),d)
 for(const patch of [{done:{bat:[0,0]}},{done:{bat:[5]}},{route:{}},{favorites:['__proto__']},{favorites:['unknown']},{v:4}]){
  assert.throws(()=>validate({...d,...patch}))
 }
})
test('Static entry includes the site and excludes test harnesses',()=>{
 const html=readFileSync('docs/index.html','utf8')
 assert.ok(!html.includes('size-test')&&html.includes('app.js')&&html.includes('mountains.webp'))
})
