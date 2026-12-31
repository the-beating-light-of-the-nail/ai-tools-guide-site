// 从维护一份的资源清单生成可直接索引的 VitePress 页面。只写新资源站栏目。
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { topics, tools, skills, workflows, guides, collections, legacy, entries, kinds, href, topicFor } from '../docs/.vitepress/hub/model.mjs'
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const docs = path.join(root, 'docs')
const e = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const fm = (title,desc,extra='') => '---\nlayout: page\ntitle: '+JSON.stringify(title)+'\ndescription: '+JSON.stringify(desc)+'\ntitleTemplate: ":title · AI 资源集"\n'+extra+'---\n\n'
const link = (url,label) => '<a href="'+e(url)+'">'+e(label)+'</a>'
const card = r => '<a class="hub-card" data-hub-topic="'+e(r.topic || '')+'" href="'+e(href(r))+'"><span class="hub-tag">'+e(kinds[r.kind || 'collection'])+(r.topic?' · '+e(topicFor(r.topic).name):'')+'</span><strong>'+e(r.title)+'</strong><span>'+e(r.desc)+'</span><b>查看详情 →</b></a>'
const cards = rs => '<div class="hub-cards">'+rs.map(card).join('')+'</div>'
const legacyCards = rs => '<div class="hub-cards">'+rs.map(r=>'<a class="hub-card" href="'+e(new URL(r.url).pathname)+'"><span class="hub-tag">原站教程</span><strong>'+e(r.title)+'</strong><span>'+e(r.desc)+'</span><b>查看教程 →</b></a>').join('')+'</div>'
const section = (title,body) => '<section class="hub-section"><h2>'+e(title)+'</h2>'+body+'</section>'
const page = (title,desc,body) => '<div class="hub-page"><div class="hub-crumb">'+link('/','首页')+' / '+e(title)+'</div><header class="hub-intro"><h1>'+e(title)+'</h1><p>'+e(desc)+'</p></header>'+body+'</div>'
const targets = new Map()
function put(rel,content) {
  const dest=path.join(docs,rel,'index.md')
  if(fs.existsSync(dest) && !fs.readFileSync(dest,'utf8').includes('<!-- generated: ai-hub -->')) throw Error('拒绝覆盖已有页面 '+rel)
  targets.set(dest,content)
}
const mark='<!-- generated: ai-hub -->\n'
const groups=[
 ['resources','工具资源库','按用途查看工具与资源入口。',tools],
 ['skills','Agent Skills','查找技能目录、规范和使用边界。',skills],
 ['workflows','任务工作流','从示例输入、步骤和验收清单开始。',workflows],
 ['guides','教程与实践指南','从具体问题和使用边界开始。',guides],
]
const allById = new Map(entries.map(r=>[r.id,r]))
if(allById.size!==entries.length) throw Error('资源 ID 重复')
for(const r of entries) {
 if(!/^[a-z0-9-]+$/.test(r.id)||!topicFor(r.topic)) throw Error('非法条目 '+r.id)
 if(r.url&&!r.url.startsWith('https://')) throw Error('来源必须为 HTTPS：'+r.id)
}
for(const [folder,title,desc,items] of groups) {
 put(folder, fm(title,desc)+mark+page(title,desc,'<HubFilter>'+cards(items)+'</HubFilter>'+(folder==='guides'?section('原站教程',legacyCards(legacy)):''))+'\n')
}
for(const r of entries) {
 const folder = tools.includes(r)?'resources':r.kind==='skill'?'skills':r.kind==='workflow'?'workflows':'guides'
 let body='<div class="hub-meta"><span class="hub-tag">'+e(kinds[r.kind])+'</span>'+link('/topics/'+r.topic+'/',topicFor(r.topic).name)+'</div>'
 if(r.url) {
   body+=section('适合什么场景','<p>'+e(r.fit)+'</p>')+section('使用前注意','<p>'+e(r.limit)+'</p>')+
     section('原始来源','<p>本站独立整理，具体功能和版本以来源页面为准；未声称已完成安装测试。</p><a class="hub-button" href="'+e(r.url)+'" target="_blank" rel="noopener noreferrer">打开来源页面 ↗</a>')
 } else {
   if(r.input) body+=section('示例输入','<pre>'+e(r.input)+'</pre>')
   body+=section('执行步骤','<ol>'+r.steps.map(s=>'<li>'+e(s)+'</li>').join('')+'</ol>')
   if(r.prompt) body+=section('可复制指令','<pre>'+e(r.prompt)+'</pre><HubCopy :text="'+e(JSON.stringify(r.prompt))+'" />')
   if(r.check) body+=section('人工验收','<p>'+e(r.check)+'</p>')
 }
 body+=section('相关内容',cards(entries.filter(x=>x.id!==r.id&&x.topic===r.topic).slice(0,3)))
 put(folder+'/'+r.id,fm(r.title,r.desc)+mark+page(r.title,r.desc,body)+'\n')
}
put('topics',fm('领域专题','按任务领域聚合工具、教程、技能和工作流。')+mark+page('领域专题','按任务领域聚合工具、教程、技能和工作流。','<div class="hub-cards">'+topics.map(t=>'<a class="hub-card" href="/topics/'+e(t.id)+'/"><span class="hub-glyph">'+e(t.icon)+'</span><strong>'+e(t.name)+'</strong><span>'+e(t.desc)+'</span><b>探索专题 →</b></a>').join('')+'</div>')+'\n')
for(const t of topics) {
 const old=legacy.filter(x=>x.topic===t.id)
 put('topics/'+t.id,fm(t.name,t.desc)+mark+page(t.name,t.desc,section('相关资源',cards(entries.filter(r=>r.topic===t.id)))+(old.length?section('原站教程',legacyCards(old)) : ''))+'\n')
}
put('collections',fm('组合专题','跨工具、教程和工作流，发现一项任务的完整路径。')+mark+page('组合专题','跨工具、教程和工作流，发现一项任务的完整路径。',cards(collections))+'\n')
for(const c of collections) {
 const items=c.items.map(id=>{if(!allById.has(id))throw Error('专题引用不存在 '+id);return allById.get(id)})
 put('collections/'+c.id,fm(c.title,c.desc)+mark+page(c.title,c.desc,section('建议顺序','<ol>'+c.steps.map(s=>'<li>'+e(s)+'</li>').join('')+'</ol>')+section('相关资源',cards(items)))+'\n')
}
put('search',fm('搜索资源','搜索本站的工具、教程、技能与工作流。','head:\n  - - meta\n    - name: robots\n      content: noindex,follow\n')+mark+'<HubSearch />\n')
if (process.argv.includes('--check')) {
 const stale=[...targets].filter(([f,body])=>!fs.existsSync(f)||fs.readFileSync(f,'utf8')!==body).map(([f])=>path.relative(root,f))
 if(stale.length){console.error('资源页需要重新生成：',stale.join(', '));process.exit(1)}
 console.log('资源页与清单一致：'+targets.size)
} else {
 for (const [file,body] of targets) { fs.mkdirSync(path.dirname(file),{recursive:true});fs.writeFileSync(file,body) }
 console.log('生成 '+targets.size+' 个资源站页面')
}
