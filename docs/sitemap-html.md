---
title: HTML 网站地图 - 机场测评站 (2027jichangjcz.mom)
description: 机场测评站全站页面索引，包含排行榜、决策工具、18家机场品牌深度评测、客户端教程、技术百科与风险指南。
---

<script setup>
import services from '../src/data/services.json'
</script>

# HTML 网站地图

## 一、推荐排行与消费决策工具
- [首页 - 机场测评站 (2027jichangjcz.mom)](/)
- [2026 机场排行榜 (Top 18)](/rankings/)
- [便宜机场与价格对比 / 免费梯子替代](/pricing/)
- [机场品牌横向对比工具](/compare/)
- [预算与流量计算器](/tools/)
- [站内全文搜索](/search)

## 二、18 家机场品牌深度评测数据库
- [全部 18 家品牌总览](/reviews/)
<ul>
  <li v-for="s in services" :key="s.id">
    <a :href="s.reviewPath">#{{ s.rank }} {{ s.name }} 深度评测（{{ s.startingPrice }}元/月 · {{ s.lineType }}）</a>
  </li>
</ul>

## 三、客户端、技术百科与风险情报
- [百科知识库（机场 / VPN / 协议 / 术语全解）](/wiki/)
- [客户端兼容性矩阵（Clash Verge / Shadowrocket / v2rayN / sing-box）](/clients/)
- [线路与协议百科（IEPL / IPLC / BGP / VLESS）](/tech/)
- [AI 与流媒体场景指南（ChatGPT / Claude / Netflix / TikTok）](/scenarios/)
- [新手使用教程与常见故障排查](/guides/)
- [机场跑路预警与避坑指南](/risks/)
- [关于本站、数据口径与推广声明](/about)
