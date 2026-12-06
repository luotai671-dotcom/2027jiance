<script setup>
import { ref, computed } from 'vue'
import clients from '../../../../src/data/clients.json'

const platform = ref('all')

const filtered = computed(() => {
  if (platform.value === 'all') return clients
  return clients.filter(c => c.platforms.some(p => p.toLowerCase().includes(platform.value.toLowerCase())))
})
</script>

<template>
  <div style="margin: 16px 0 24px;">
    <div class="platform-tabs">
      <button
        v-for="p in ['all', 'Windows', 'macOS', 'iOS', 'Android', 'OpenWrt']"
        :key="p"
        type="button"
        class="tab-btn"
        :class="{ active: platform === p }"
        @click="platform = p"
      >
        {{ p === 'all' ? '全部平台' : p }}
      </button>
    </div>

    <div class="jcz-table-wrap">
      <table class="jcz-table">
        <thead>
          <tr>
            <th>客户端名称</th>
            <th>支持平台</th>
            <th>底层内核</th>
            <th>VLESS 兼容</th>
            <th>定位与授权</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="c in filtered" :key="c.id">
            <td><strong>{{ c.name }}</strong></td>
            <td>{{ c.platforms.join(' / ') }}</td>
            <td><code>{{ c.core }}</code></td>
            <td><span class="jcz-badge jcz-badge-iplc">原生支持</span></td>
            <td>{{ c.difficulty }} · {{ c.license }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<style scoped>
.platform-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 12px;
}
.tab-btn {
  padding: 6px 14px;
  border-radius: 9999px;
  border: 1px solid #cbd5e1;
  background: #ffffff;
  font-size: 13px;
  font-weight: 600;
  color: #334155;
  cursor: pointer;
}
.tab-btn.active {
  background: #2563eb;
  border-color: #2563eb;
  color: #ffffff;
}
</style>
