<script setup>
import { computed, ref } from 'vue'
import services from '../../../../src/data/services.json'

const props = defineProps({
  slug: { type: String, required: true }
})

const service = computed(() => services.find(s => s.slug === props.slug) || services[0])
const copied = ref(false)

async function copyCode() {
  if (!service.value.coupon) return
  try {
    await navigator.clipboard.writeText(service.value.coupon)
    copied.value = true
    setTimeout(() => { copied.value = false }, 1800)
  } catch {}
}
</script>

<template>
  <div class="jcz-card" :class="{ 'jcz-card-featured': service.featured }" style="margin: 16px 0 24px;">
    <div class="header-flex">
      <div>
        <div class="meta-badges">
          <span class="jcz-badge jcz-badge-primary">全站排名 #{{ service.rank }}</span>
          <span v-if="service.featured" class="jcz-badge jcz-badge-primary">站长主推</span>
          <span class="jcz-badge" :class="service.lineCategory === 'IPLC' ? 'jcz-badge-iplc' : 'jcz-badge-iepl'">
            {{ service.lineType }}
          </span>
          <span class="jcz-badge jcz-badge-vless">{{ service.protocol }}</span>
          <span class="jcz-badge jcz-badge-evidence">{{ service.evidenceLabel }}</span>
        </div>
        <p class="tagline">{{ service.tagline }}</p>
      </div>
      <div class="cta-box">
        <div class="price-display">
          <strong>{{ service.startingPrice }} 元</strong>/月起步
        </div>
        <div class="btn-row">
          <button v-if="service.coupon" type="button" class="jcz-coupon-pill" @click="copyCode">
            优惠码: {{ service.coupon }} ({{ copied ? '已复制' : '点击复制' }})
          </button>
          <a
            :href="service.goUrl"
            target="_blank"
            rel="nofollow sponsored noopener noreferrer"
            class="jcz-btn jcz-btn-primary"
          >前往 {{ service.name }} 官网注册</a>
        </div>
      </div>
    </div>
    <div class="jcz-disclosure">
      <strong>推广与评测独立声明：</strong> 含推广链接，通过链接注册可能为本站带来佣金。本站仅基于公开参数与实测记录进行客观分析，不冒充 {{ service.name }} 官方，不代为承诺退款或永久可用性。数据更新日期：{{ service.lastUpdated }}。
    </div>
  </div>
</template>

<style scoped>
.header-flex {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 16px;
  flex-wrap: wrap;
}
.meta-badges {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 10px;
}
.tagline {
  margin: 0 !important;
  font-size: 14px;
  color: #334155;
}
.cta-box {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 8px;
}
.price-display {
  font-size: 14px;
  color: #475569;
}
.price-display strong {
  font-size: 24px;
  color: #0f172a;
}
.btn-row {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  align-items: center;
}
@media (max-width: 768px) {
  .cta-box {
    align-items: flex-start;
    width: 100%;
  }
}
</style>
