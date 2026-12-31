<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { searchable, topics } from '../hub/model.mjs'
const query = ref('')
const kind = ref('')
const topic = ref('')
const labels = ['工具','资源入口','技能','工作流','教程','组合专题']
const matches = computed(() => {
  const words = query.value.trim().toLowerCase().split(/\s+/).filter(Boolean)
  return searchable.filter(r => {
    const hay = [r.title,r.desc,r.label,r.topicName,r.id].join(' ').toLowerCase()
    return words.every(w => hay.includes(w)) && (!kind.value || r.label === kind.value) && (!topic.value || r.topic === topic.value)
  })
})
onMounted(() => {
  const params = new URLSearchParams(window.location.search)
  const hash = new URLSearchParams(window.location.hash.slice(1))
  query.value = params.get('q') || hash.get('q') || ''
})
</script>
<template>
  <div class="hub-root"><div class="hub-page">
    <div class="hub-crumb"><a href="/">首页</a> / 搜索资源</div>
    <header class="hub-intro"><h1>搜索资源</h1><p>按任务、工具名或领域查找本站内容。</p></header>
    <div class="hub-search-controls">
      <label>关键词 <input v-model="query" type="search" placeholder="例如：会议纪要、图像、Skill"></label>
      <label>类型 <select v-model="kind"><option value="">全部类型</option><option v-for="k in labels" :key="k">{{ k }}</option></select></label>
      <label>领域 <select v-model="topic"><option value="">全部领域</option><option v-for="t in topics" :key="t.id" :value="t.id">{{ t.name }}</option></select></label>
      <button type="button" class="hub-button" @click="query='';kind='';topic=''">清除筛选</button>
    </div>
    <p role="status">找到 {{ matches.length }} 项</p>
    <div class="hub-cards">
      <a v-for="r in matches" :key="r.url" class="hub-card" :href="r.url">
        <span class="hub-tag">{{ r.label }} · {{ r.topicName }}</span><strong>{{ r.title }}</strong><span>{{ r.desc }}</span><b>查看详情 →</b>
      </a>
    </div>
    <p v-if="!matches.length">没有匹配的内容，试试更短的关键词或清除筛选。</p>
  </div></div>
</template>
