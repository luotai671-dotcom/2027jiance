<script setup>
import { ref, computed } from 'vue'
import services from '../../../../src/data/services.json'

const budget = ref(15)
const linePref = ref('all')
const dailyHours = ref(3)
const video4kHours = ref(1)

const estimatedMonthlyGb = computed(() => {
  const browsingGb = dailyHours.value * 0.15 * 30
  const videoGb = video4kHours.value * 3.5 * 30
  return Math.round(browsingGb + videoGb + 10)
})

const trafficTier = computed(() => {
  if (estimatedMonthlyGb.value <= 80) return '轻中度流量 (建议 100GB/月左右套餐)'
  if (estimatedMonthlyGb.value <= 200) return '中重度流量 (建议 200GB–300GB/月套餐)'
  return '重度 4K/多设备流量 (建议 500GB+ 或大流量年付/月付套餐)'
})

const matched = computed(() => {
  return services
    .filter(s => s.startingPrice <= budget.value)
    .filter(s => linePref.value === 'all' || s.lineCategory === linePref.value)
    .slice(0, 6)
})
</script>

<template>
  <div class="jcz-card" style="margin: 16px 0 24px;">
    <h3 style="margin-top: 0;">月度预算与流量需求匹配器</h3>
    <div class="calc-grid">
      <div class="calc-field">
        <label>月付预算上限：<strong>{{ budget }} 元/月</strong></label>
        <input type="range" min="7" max="30" step="1" v-model.number="budget" />
      </div>
      <div class="calc-field">
        <label>专线偏好：</label>
        <select v-model="linePref" class="calc-select">
          <option value="all">不限专线类型</option>
          <option value="IEPL">IEPL 专线优先</option>
          <option value="IPLC">IPLC 专线优先</option>
        </select>
      </div>
      <div class="calc-field">
        <label>每日网页/AI 办公：<strong>{{ dailyHours }} 小时/天</strong></label>
        <input type="range" min="0" max="12" step="1" v-model.number="dailyHours" />
      </div>
      <div class="calc-field">
        <label>每日 YouTube/Netflix 高清视频：<strong>{{ video4kHours }} 小时/天</strong></label>
        <input type="range" min="0" max="6" step="0.5" v-model.number="video4kHours" />
      </div>
    </div>

    <div class="jcz-answer-first" style="margin-bottom: 16px;">
      <div class="jcz-answer-first-label">预估月流量需求</div>
      <div>
        预计每月消耗约 <strong>{{ estimatedMonthlyGb }} GB</strong>（含 10GB 系统更新与冗余）— {{ trafficTier }}。
      </div>
    </div>

    <div v-if="matched.length" class="jcz-grid-2">
      <div v-for="s in matched" :key="s.id" class="match-item">
        <div class="match-head">
          <strong>#{{ s.rank }} {{ s.name }}</strong>
          <span class="jcz-badge jcz-badge-iepl">{{ s.startingPrice }}元/月起</span>
        </div>
        <div class="match-meta">{{ s.lineType }} · {{ s.protocol }} <span v-if="s.coupon">· 优惠码: <code>{{ s.coupon }}</code></span></div>
        <div class="match-links">
          <a :href="s.reviewPath">看评测</a>
          <a :href="s.goUrl" target="_blank" rel="nofollow sponsored noopener noreferrer">官网直达 ↗</a>
        </div>
      </div>
    </div>
    <div v-else class="muted">当前条件下暂无匹配品牌，请适当提高预算上限或放宽专线筛选。</div>

    <div class="jcz-disclosure">
      含推广链接，通过链接注册可能为本站带来佣金。流量估算按普通网页约 150MB/小时、1080p–4K 流媒体约 3.5GB/小时计算，仅供参考。
    </div>
  </div>
</template>

<style scoped>
.calc-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
  margin-bottom: 14px;
}
.calc-field {
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-size: 13px;
}
.calc-select {
  border: 1px solid #cbd5e1;
  border-radius: 6px;
  padding: 6px 8px;
  background: #ffffff;
}
.match-item {
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  padding: 12px;
  background: #f8fafc;
}
.match-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 4px;
}
.match-meta {
  font-size: 12px;
  color: #475569;
  margin-bottom: 8px;
}
.match-links {
  display: flex;
  gap: 12px;
  font-size: 13px;
  font-weight: 600;
}
@media (max-width: 768px) {
  .calc-grid {
    grid-template-columns: 1fr;
  }
}
</style>
