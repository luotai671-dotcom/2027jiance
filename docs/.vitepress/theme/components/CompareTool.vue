<script setup>
import { ref, computed } from 'vue'
import services from '../../../../src/data/services.json'

const selectedSlugs = ref(['shandianshu', 'dalaoyun', 'shenxing', 'guangsuyun'])

const selectedServices = computed(() =>
  selectedSlugs.value.map(slug => services.find(s => s.slug === slug)).filter(Boolean)
)

function updateSlot(index, slug) {
  const next = [...selectedSlugs.value]
  next[index] = slug
  selectedSlugs.value = next
}
</script>

<template>
  <div class="compare-wrap">
    <div class="slot-selectors">
      <div v-for="(slug, idx) in selectedSlugs" :key="idx" class="slot-item">
        <label>对比品牌 {{ idx + 1 }}</label>
        <select :value="slug" @change="updateSlot(idx, $event.target.value)" class="slot-select">
          <option v-for="s in services" :key="s.slug" :value="s.slug">
            #{{ s.rank }} {{ s.name }} ({{ s.startingPrice }}元/月)
          </option>
        </select>
      </div>
    </div>

    <div class="jcz-table-wrap">
      <table class="jcz-table">
        <thead>
          <tr>
            <th>对比维度</th>
            <th v-for="s in selectedServices" :key="s.id">
              #{{ s.rank }} {{ s.name }}
            </th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>起步月付价</strong></td>
            <td v-for="s in selectedServices" :key="s.id"><strong>{{ s.startingPrice }} 元</strong>/月</td>
          </tr>
          <tr>
            <td><strong>专线/线路架构</strong></td>
            <td v-for="s in selectedServices" :key="s.id">{{ s.lineType }}</td>
          </tr>
          <tr>
            <td><strong>核心协议</strong></td>
            <td v-for="s in selectedServices" :key="s.id">{{ s.protocol }}</td>
          </tr>
          <tr>
            <td><strong>专属优惠码</strong></td>
            <td v-for="s in selectedServices" :key="s.id">
              <code v-if="s.coupon">{{ s.coupon }}</code>
              <span v-else class="muted">暂无</span>
            </td>
          </tr>
          <tr>
            <td><strong>适用场景</strong></td>
            <td v-for="s in selectedServices" :key="s.id">{{ s.scenarios.join('、') }}</td>
          </tr>
          <tr>
            <td><strong>数据核验状态</strong></td>
            <td v-for="s in selectedServices" :key="s.id">{{ s.evidenceLabel }}</td>
          </tr>
          <tr>
            <td><strong>操作与直达</strong></td>
            <td v-for="s in selectedServices" :key="s.id">
              <div class="compare-actions">
                <a :href="s.reviewPath" class="jcz-btn jcz-btn-outline btn-xs">查看评测</a>
                <a :href="s.goUrl" target="_blank" rel="nofollow sponsored noopener noreferrer" class="jcz-btn jcz-btn-primary btn-xs">官网注册</a>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
    <div class="jcz-disclosure">
      含推广链接，通过链接注册可能为本站带来佣金。横向对比仅依据已核验公开参数，实测测速数据待补充。
    </div>
  </div>
</template>

<style scoped>
.slot-selectors {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 10px;
  margin-bottom: 14px;
}
.slot-item {
  display: flex;
  flex-direction: column;
  gap: 4px;
  font-size: 12px;
  font-weight: 600;
  color: #475569;
}
.slot-select {
  border: 1px solid #cbd5e1;
  border-radius: 8px;
  padding: 6px 8px;
  background: #ffffff;
  color: #0f172a;
  font-size: 13px;
}
.compare-actions {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
}
.btn-xs {
  padding: 4px 10px;
  font-size: 12px;
}
.muted {
  color: #94a3b8;
}
@media (max-width: 768px) {
  .slot-selectors {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
</style>
