<script setup>
import { computed } from 'vue'
import defaultFaqList from '../../../../src/data/faq.json'

const props = defineProps({
  items: { type: Array, default: null }
})

const list = computed(() => (props.items && props.items.length ? props.items : defaultFaqList))
</script>

<template>
  <div class="faq-list">
    <details v-for="(item, idx) in list" :key="idx" class="faq-item" :open="idx === 0">
      <summary class="faq-q">
        <span class="jcz-badge jcz-badge-vless">{{ item.category }}</span>
        <span>{{ item.q }}</span>
      </summary>
      <div class="faq-a">{{ item.a }}</div>
    </details>
  </div>
</template>

<style scoped>
.faq-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin: 16px 0 24px;
}
.faq-item {
  border: 1px solid #e2e8f0;
  border-radius: 10px;
  background: #ffffff;
  padding: 12px 16px;
}
.faq-q {
  display: flex;
  align-items: center;
  gap: 10px;
  font-weight: 700;
  color: #0f172a;
  cursor: pointer;
  list-style: none;
}
.faq-a {
  margin-top: 10px;
  padding-top: 10px;
  border-top: 1px solid #f1f5f9;
  font-size: 14px;
  color: #334155;
  line-height: 1.7;
}
</style>
