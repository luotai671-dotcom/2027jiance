<script setup>
import { ref } from 'vue'

const props = defineProps({
  service: { type: Object, required: true }
})

const copied = ref(false)

async function copyCode() {
  if (!props.service.coupon) return
  try {
    await navigator.clipboard.writeText(props.service.coupon)
    copied.value = true
    setTimeout(() => { copied.value = false }, 1800)
  } catch {}
}
</script>

<template>
  <div class="jcz-card" :class="{ 'jcz-card-featured': service.featured }">
    <div class="card-top">
      <div class="card-title-row">
        <span class="rank-pill">#{{ service.rank }}</span>
        <h3 class="card-name">{{ service.name }}</h3>
        <span v-if="service.featured" class="jcz-badge jcz-badge-primary">主推品牌</span>
      </div>
      <div class="card-price">
        <span class="price-val">{{ service.startingPrice }}</span>
        <span class="price-unit">元/月起</span>
      </div>
    </div>

    <p class="card-tagline">{{ service.tagline }}</p>

    <div class="card-badges">
      <span class="jcz-badge" :class="service.lineCategory === 'IPLC' ? 'jcz-badge-iplc' : 'jcz-badge-iepl'">
        {{ service.lineType }}
      </span>
      <span class="jcz-badge jcz-badge-vless">{{ service.protocol }}</span>
      <button v-if="service.coupon" type="button" class="jcz-coupon-pill" @click="copyCode">
        优惠码: {{ service.coupon }} ({{ copied ? '已复制' : '复制' }})
      </button>
    </div>

    <div class="card-actions">
      <a :href="service.reviewPath" class="jcz-btn jcz-btn-outline">深度评测</a>
      <a
        :href="service.goUrl"
        target="_blank"
        rel="nofollow sponsored noopener noreferrer"
        class="jcz-btn jcz-btn-primary"
      >访问官网</a>
    </div>
    <p class="card-note">含推广链接，通过链接注册可能为本站带来佣金</p>
  </div>
</template>

<style scoped>
.card-top {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 12px;
}
.card-title-row {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}
.rank-pill {
  font-weight: 800;
  color: #2563eb;
  font-size: 15px;
}
.card-name {
  margin: 0 !important;
  font-size: 18px !important;
  font-weight: 700;
  color: #0f172a;
}
.card-price {
  text-align: right;
  white-space: nowrap;
}
.price-val {
  font-size: 22px;
  font-weight: 800;
  color: #0f172a;
}
.price-unit {
  font-size: 12px;
  color: #64748b;
}
.card-tagline {
  margin: 10px 0 12px !important;
  font-size: 13px;
  color: #475569;
  line-height: 1.5;
}
.card-badges {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 14px;
}
.card-actions {
  display: flex;
  gap: 8px;
}
.card-actions a {
  flex: 1;
}
.card-note {
  margin: 8px 0 0 !important;
  font-size: 11px;
  color: #64748b;
}
</style>
