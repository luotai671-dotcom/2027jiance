<script setup>
import { ref, onMounted } from 'vue'

const query = ref('')
const results = ref([])
const loading = ref(false)
const ready = ref(false)
const unavailable = ref(false)
let pagefind = null

onMounted(async () => {
  try {
    const pfUrl = '/pagefind/pagefind.js'
    pagefind = await import(/* @vite-ignore */ pfUrl)
    await pagefind.init()
    ready.value = true
  } catch {
    unavailable.value = true
  }
})

async function runSearch() {
  if (!pagefind || !query.value.trim()) {
    results.value = []
    return
  }
  loading.value = true
  try {
    const search = await pagefind.search(query.value)
    const items = await Promise.all(search.results.slice(0, 12).map(r => r.data()))
    results.value = items
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="jcz-card" style="margin: 16px 0 24px;">
    <div class="search-bar">
      <input
        v-model="query"
        @input="runSearch"
        type="search"
        placeholder="输入品牌名、优惠码、协议（如：闪电鼠、IEPL、VLESS、Clash Verge）..."
        class="search-input"
      />
    </div>

    <p v-if="unavailable" class="search-hint">
      Pagefind 全文索引将在 <code>npm run docs:build</code> 构建后自动启用（当前可使用顶部导航或下方快捷入口浏览）。
    </p>
    <p v-else-if="loading" class="search-hint">正在检索索引...</p>
    <p v-else-if="query && !results.length" class="search-hint">未找到与“{{ query }}”匹配的内容，请尝试更换关键词。</p>

    <div v-if="results.length" class="search-results">
      <a v-for="item in results" :key="item.url" :href="item.url" class="result-item">
        <div class="result-title">{{ item.meta?.title || item.url }}</div>
        <div class="result-excerpt" v-html="item.excerpt"></div>
      </a>
    </div>
  </div>
</template>

<style scoped>
.search-bar {
  display: flex;
  gap: 8px;
}
.search-input {
  width: 100%;
  padding: 10px 14px;
  border: 1.5px solid #cbd5e1;
  border-radius: 8px;
  font-size: 15px;
  color: #0f172a;
  background: #ffffff;
}
.search-input:focus {
  outline: none;
  border-color: #2563eb;
}
.search-hint {
  margin: 12px 0 0;
  font-size: 13px;
  color: #64748b;
}
.search-results {
  margin-top: 14px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.result-item {
  display: block;
  padding: 12px;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  text-decoration: none;
  background: #f8fafc;
}
.result-item:hover {
  border-color: #2563eb;
  background: #eff6ff;
}
.result-title {
  font-weight: 700;
  color: #0f172a;
  margin-bottom: 4px;
}
.result-excerpt {
  font-size: 13px;
  color: #475569;
  line-height: 1.5;
}
</style>
