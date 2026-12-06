<script setup>
import { ref, computed } from 'vue'
import services from '../../../../src/data/services.json'

const props = defineProps({
  limit: { type: Number, default: 18 },
  showFilters: { type: Boolean, default: true }
})

const lineFilter = ref('all')
const priceFilter = ref('all')
const onlyCoupon = ref(false)
const sortBy = ref('rank')
const copiedId = ref('')

const filtered = computed(() => {
  let list = [...services]
  if (lineFilter.value !== 'all') {
    list = list.filter(s => s.lineCategory === lineFilter.value)
  }
  if (priceFilter.value === '10') {
    list = list.filter(s => s.startingPrice <= 10)
  } else if (priceFilter.value === '15') {
    list = list.filter(s => s.startingPrice <= 15)
  } else if (priceFilter.value === '20') {
    list = list.filter(s => s.startingPrice <= 20)
  }
  if (onlyCoupon.value) {
    list = list.filter(s => Boolean(s.coupon))
  }
  if (sortBy.value === 'price-asc') {
    list.sort((a, b) => a.startingPrice - b.startingPrice || a.rank - b.rank)
  } else if (sortBy.value === 'price-desc') {
    list.sort((a, b) => b.startingPrice - a.startingPrice || a.rank - b.rank)
  } else {
    list.sort((a, b) => a.rank - b.rank)
  }
  return list.slice(0, props.limit)
})

async function copyCoupon(id, code) {
  if (!code) return
  try {
    await navigator.clipboard.writeText(code)
    copiedId.value = id
    setTimeout(() => {
      if (copiedId.value === id) copiedId.value = ''
    }, 1800)
  } catch {
    copiedId.value = ''
  }
}
</script>

<template>
  <div class="ranking-wrapper">
    <div v-if="showFilters" class="filter-bar">
      <div class="filter-group">
        <label>专线类型：</label>
        <select v-model="lineFilter" class="filter-select">
          <option value="all">全部线路 (18)</option>
          <option value="IEPL">IEPL 专线</option>
          <option value="IPLC">IPLC 专线</option>
          <option value="直连/中转">VLESS 常规</option>
        </select>
      </div>
      <div class="filter-group">
        <label>起步价：</label>
        <select v-model="priceFilter" class="filter-select">
          <option value="all">不限预算</option>
          <option value="10">≤ 10 元/月</option>
          <option value="15">≤ 15 元/月</option>
          <option value="20">≤ 20 元/月</option>
        </select>
      </div>
      <div class="filter-group">
        <label>排序：</label>
        <select v-model="sortBy" class="filter-select">
          <option value="rank">综合推荐排名</option>
          <option value="price-asc">起步价从低到高</option>
          <option value="price-desc">起步价从高到低</option>
        </select>
      </div>
      <label class="filter-check">
        <input type="checkbox" v-model="onlyCoupon" />
        仅看有优惠码
      </label>
    </div>

    <div class="jcz-table-wrap">
      <table class="jcz-table">
        <thead>
          <tr>
            <th>排名</th>
            <th>品牌名称</th>
            <th>起步价格</th>
            <th>线路架构</th>
            <th>协议</th>
            <th>优惠码（点击复制）</th>
            <th>数据状态</th>
            <th>操作</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="item in filtered" :key="item.id" :class="{ 'row-featured': item.featured }">
            <td>
              <span class="rank-num" :class="{ 'rank-top': item.rank <= 3 }">#{{ item.rank }}</span>
            </td>
            <td>
              <div class="brand-cell">
                <a :href="item.reviewPath" class="brand-link">{{ item.name }}</a>
                <span v-if="item.featured" class="jcz-badge jcz-badge-primary">站长主推</span>
              </div>
            </td>
            <td><strong>{{ item.startingPrice }} 元</strong>/月</td>
            <td>
              <span class="jcz-badge" :class="item.lineCategory === 'IPLC' ? 'jcz-badge-iplc' : 'jcz-badge-iepl'">
                {{ item.lineType }}
              </span>
            </td>
            <td><span class="jcz-badge jcz-badge-vless">{{ item.protocol }}</span></td>
            <td>
              <button
                v-if="item.coupon"
                type="button"
                class="jcz-coupon-pill"
                @click="copyCoupon(item.id, item.coupon)"
                title="点击复制优惠码"
              >
                <span>{{ item.coupon }}</span>
                <span class="copy-hint">{{ copiedId === item.id ? '已复制' : '复制' }}</span>
              </button>
              <span v-else class="muted-text">暂无</span>
            </td>
            <td>
              <span class="jcz-badge jcz-badge-evidence">官方参数｜待实测</span>
            </td>
            <td>
              <div class="action-cell">
                <a :href="item.reviewPath" class="jcz-btn jcz-btn-outline btn-sm">评测</a>
                <a
                  :href="item.goUrl"
                  target="_blank"
                  rel="nofollow sponsored noopener noreferrer"
                  class="jcz-btn jcz-btn-primary btn-sm"
                >官网直达</a>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="jcz-disclosure">
      <strong>商业推广与数据口径说明：</strong> 含推广链接，通过链接注册可能为本站带来佣金。本站与各机场品牌无隶属关系，不冒充官方，亦不代为承诺退款、隐私或服务可用性。表格中价格、优惠码与线路类型为已核验公开参数，测速截图待补充，建议优先月付验证。
    </div>
  </div>
</template>

<style scoped>
.ranking-wrapper {
  margin: 16px 0 24px;
}
.filter-bar {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  align-items: center;
  padding: 12px 16px;
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 10px;
  margin-bottom: 12px;
}
.filter-group {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  color: #334155;
}
.filter-select {
  border: 1px solid #cbd5e1;
  border-radius: 6px;
  padding: 4px 8px;
  background: #ffffff;
  font-size: 13px;
  color: #0f172a;
}
.filter-check {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  color: #334155;
  cursor: pointer;
}
.rank-num {
  font-weight: 700;
  color: #475569;
}
.rank-top {
  color: #2563eb;
}
.row-featured td {
  background: #f8fbff;
}
.brand-cell {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}
.brand-link {
  font-weight: 700;
  color: #0f172a;
  text-decoration: none;
}
.brand-link:hover {
  color: #2563eb;
  text-decoration: underline;
}
.copy-hint {
  font-size: 11px;
  color: #2563eb;
}
.muted-text {
  color: #94a3b8;
  font-size: 12px;
}
.action-cell {
  display: flex;
  gap: 6px;
}
.btn-sm {
  padding: 4px 10px;
  font-size: 12px;
}
</style>
