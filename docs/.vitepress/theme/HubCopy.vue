<script setup lang="ts">
import { ref } from 'vue'
const props = defineProps<{ text: string }>()
const status = ref('')
async function copy() {
  try {
    if (!navigator.clipboard) throw new Error('clipboard unavailable')
    await navigator.clipboard.writeText(props.text)
    status.value = '已复制'
  } catch {
    status.value = '复制失败，请选中上方文字手动复制'
  }
}
</script>
<template>
  <div class="hub-copy"><button type="button" class="hub-button" @click="copy">复制指令</button><span role="status">{{ status }}</span></div>
</template>
