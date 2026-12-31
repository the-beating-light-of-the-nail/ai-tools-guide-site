import { execFileSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'
import { entries, collections, topics, href } from '../docs/.vitepress/hub/model.mjs'
execFileSync(process.execPath,['scripts/generate-hub.mjs','--check'],{stdio:'inherit'})
const routes=[...entries.map(href),...collections.map(href),...topics.map(t=>'/topics/'+t.id+'/')]
const seen=new Set()
for(const route of routes) {
 if(seen.has(route)) throw Error('重复路由 '+route)
 seen.add(route)
 const f=path.join('docs',route,'index.md')
 if(!fs.existsSync(f)) throw Error('缺少 '+f)
}
for(const r of entries) {
 const f=path.join('docs',href(r),'index.md')
 const s=fs.readFileSync(f,'utf8')
 if(!s.includes(r.title)) throw Error('标题缺失 '+f)
}
console.log('资源路由检查通过：'+routes.length)
