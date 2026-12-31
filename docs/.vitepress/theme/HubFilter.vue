<script setup lang="ts">
import { ref, onMounted, watch } from 'vue'
import { topics } from '../hub/model.mjs'
const root = ref<HTMLElement | null>(null)
const topic = ref('')
const count = ref(0)
function apply() {
  const cards = root.value?.querySelectorAll<HTMLElement>('[data-hub-topic]')
  if (!cards) return
  let n=0
  for (const card of cards) {
    const visible = !topic.value || card.dataset.hubTopic === topic.value
    card.hidden = !visible
    if (visible) n++
  }
  count.value=n
}
onMounted(apply)
watch(topic,apply)
</script>
<template>
  <div ref="root" class="hub-filter">
    <div class="hub-search-controls">
      <label>筛选领域
        <select v-model="topic">
          <option value="">全部领域</option>
          <option v-for="t in topics" :key="t.id" :value="t.id">{{ t.name }}</option>
        </select>
      </label>
      <span role="status">{{ count ? count+' 项' : '' }}</span>
    </div>
    <slot />
  </div>
</template>
