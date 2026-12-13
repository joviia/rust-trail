import {projects,byId,levels,tracks,scenes} from './projects.js'
export const key='rusttrail-progress-v1'
export const fresh=()=>({v:1,favorites:[],done:{},recent:[],route:null,theme:'light',layout:'grid'})
export const count=(data,id)=>data.done[id]?.length||0
export const sum=(items,fn)=>items.reduce((n,p)=>n+fn(p),0)
export const total=(items)=>sum(items,p=>p.hours)
export const tags=[...new Set(projects.flatMap(p=>p.tags))]
export function filterProjects(items,{query,level,scene,tag,order},data){
 const terms=query.toLowerCase().trim().split(/\s+/)
 return items.filter(p=>{
  const values=[p.name,p.repo,levels[p.level],scenes[p.scene],...p.tags,p.summary,...p.deps.flat(),p.commands,p.need,p.why].join(' ').toLowerCase()
  return terms.every(t=>values.includes(t))&&(!level.length||level.includes(p.level))&&(!scene.length||scene.includes(p.scene))&&(!tag.length||tag.some(t=>p.tags.includes(tags[t])))
 }).sort((a,b)=>[0,a.level-b.level,a.hours-b.hours,count(data,b.id)-count(data,a.id),a.name.localeCompare(b.name)][order])
}
export function makeRoute({track,base,pace},data){
 const fromFav=track===tracks.length
 const ids=fromFav?projects.filter(p=>data.favorites.includes(p.id)).sort((a,b)=>a.level-b.level||a.hours-b.hours).map(p=>p.id):tracks[track][2].split(' ')
 return {title:fromFav?'收藏项目':tracks[track][0],pace,ids:ids.filter(id=>!base||fromFav||id!=='rustlings'),track,base:fromFav?0:base}
}
export function stages(route){
 const items=route.ids.map(id=>byId[id])
 const n=items.length
 const first=n<4?1:Math.max(1,Math.round(n/3))
 const next=n<4?2:Math.max(first+1,Math.ceil(n*2/3))
 const stageLists=[items.slice(0,first),items.slice(first,next),items.slice(next)].filter(a=>a.length)
 let t=0
 return stageLists.map((ps,i)=>{
  const start=Math.floor(t/route.pace)+1
  t+=total(ps)
  const end=Math.ceil(t/route.pace)
  const title=stageLists.length===1?'动手实践':['打好基础','专项练习','综合实战'][i===1&&stageLists.length===2?2:i]
  return {ps,title,weeks:start===end?'第 '+end+' 周':'第 '+start+'–'+end+' 周'}
 })
}
export function validate(data){
 const ids=xs=>Array.isArray(xs)&&xs.every(x=>typeof x==='string'&&Object.hasOwn(byId,x))&&new Set(xs).size===xs.length
 const check=valid=>{if(!valid)throw Error('invalid backup')}
 check(data&&data.v===1&&ids(data.favorites)&&ids(data.recent)&&data.done&&typeof data.done==='object'&&!Array.isArray(data.done))
 check(ids(Object.keys(data.done))&&Object.values(data.done).every(xs=>Array.isArray(xs)&&xs.every(x=>[0,1,2].includes(x))&&new Set(xs).size===xs.length))
 const r=data.route
 if(r!==null)check(r&&typeof r.title==='string'&&r.title.length<=32&&[3,5,8,12].includes(r.pace)&&ids(r.ids)&&r.ids.length&&[0,1].includes(r.base)&&Number.isInteger(r.track)&&r.track>=0&&r.track<=tracks.length)
 check(['light','dark'].includes(data.theme)&&['grid','list'].includes(data.layout))
 return {v:1,done:data.done,recent:data.recent,favorites:data.favorites,route:r,theme:data.theme,layout:data.layout}
}
