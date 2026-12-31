import { topics, tools, skills, workflows, guides, collections, legacy } from './content.mjs'
export { topics, tools, skills, workflows, guides, collections, legacy }
export const kinds = { tool:'工具', resource:'资源入口', skill:'技能', workflow:'工作流', guide:'教程', collection:'组合专题' }
export const folders = { tool:'resources', resource:'resources', skill:'skills', workflow:'workflows', guide:'guides', collection:'collections' }
export const entries = [...tools, ...skills, ...workflows, ...guides]
export const href = r => '/' + folders[r.kind || 'collection'] + '/' + r.id + '/'
export const topicFor = id => topics.find(t => t.id === id)
export const nav = [
  {path:'/resources/',title:'工具资源'}, {path:'/guides/',title:'教程'},
  {path:'/skills/',title:'Skills'}, {path:'/workflows/',title:'工作流'},
  {path:'/topics/',title:'领域专题'}, {path:'/collections/',title:'组合专题'}
]
export const searchable = [
  ...entries.map(r => ({...r, label:kinds[r.kind], topicName:topicFor(r.topic)?.name, url:href(r)})),
  ...collections.map(r => ({...r,kind:'collection',label:kinds.collection,topicName:'综合',url:href(r)}))
]
