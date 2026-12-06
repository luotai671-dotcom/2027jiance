<template>
  <footer class="jcz-footer">
    <div class="jcz-footer-inner">
      <div class="jcz-footer-grid">
        <div class="jcz-footer-col">
          <div class="jcz-footer-brand">
            <img src="/logo.svg" alt="机场测评站 Logo" class="jcz-footer-logo" />
            <span>机场测评站</span>
            <span class="jcz-footer-domain">2027jichangjcz.mom</span>
          </div>
          <p class="jcz-footer-desc">
            专注于中文专线机场参数核验、深度评测、客户端教程与消费决策的独立内容平台。严格区分公开参数与待实测项，绝不虚构测速数据。
          </p>
          <a
            href="https://t.me/ace668811"
            target="_blank"
            rel="nofollow noopener noreferrer"
            class="jcz-footer-tg"
          >
            联系站长 TG: @ace668811 ↗
          </a>
        </div>

        <div class="jcz-footer-col">
          <h4 class="jcz-footer-heading">推荐排行与工具</h4>
          <ul class="jcz-footer-links">
            <li><a href="/rankings/">2026 机场排行榜 (Top 18)</a></li>
            <li><a href="/pricing/">便宜机场与价格对比</a></li>
            <li><a href="/compare/">品牌横向对比工具</a></li>
            <li><a href="/tools/">预算与流量计算器</a></li>
            <li><a href="/search">Pagefind 站内全文搜索</a></li>
          </ul>
        </div>

        <div class="jcz-footer-col">
          <h4 class="jcz-footer-heading">热门品牌评测</h4>
          <ul class="jcz-footer-links">
            <li><a href="/reviews/shandianshu">#1 闪电鼠评测（站长主推）</a></li>
            <li><a href="/reviews/dalaoyun">#2 大佬云评测（8元 IEPL）</a></li>
            <li><a href="/reviews/liulianyun">#3 榴莲云评测（8元 IEPL）</a></li>
            <li><a href="/reviews/shenxing">#4 神行加速评测（15元 IEPL）</a></li>
            <li><a href="/reviews/">全部 18 家品牌数据库 →</a></li>
          </ul>
        </div>

        <div class="jcz-footer-col">
          <h4 class="jcz-footer-heading">百科、教程与规范</h4>
          <ul class="jcz-footer-links">
            <li><a href="/wiki/">百科知识库（32篇+30问）</a></li>
            <li><a href="/clients/">客户端兼容性与软件库</a></li>
            <li><a href="/tech/">IEPL / IPLC / VLESS 百科</a></li>
            <li><a href="/scenarios/">ChatGPT / Netflix 场景指南</a></li>
            <li><a href="/guides/">新手使用与故障排查</a></li>
            <li><a href="/risks/">机场跑路预警与避坑</a></li>
          </ul>
        </div>
      </div>

      <div class="jcz-footer-bottom">
        <p class="jcz-footer-disclosure">
          <strong>商业推广与独立声明：</strong>本站含商业推广链接，通过链接注册可能为本站带来佣金。本站与所收录品牌无隶属关系，不冒充官方，亦不代为承诺退款、隐私、安全及服务可用性。
        </p>
        <div class="jcz-footer-meta">
          <span>Copyright © 2026 机场测评站 (2027jichangjcz.mom)</span>
          <span class="jcz-footer-sep">·</span>
          <a href="/sitemap-html">HTML 网站地图</a>
          <span class="jcz-footer-sep">·</span>
          <a href="/about">评测与推广声明</a>
          <span class="jcz-footer-sep">·</span>
          <a href="/sitemap.xml" target="_blank">XML Sitemap</a>
        </div>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.jcz-footer {
  background: #f8fafc;
  border-top: 1px solid #e2e8f0;
  padding: 40px 24px 28px;
  margin-top: 32px;
  color: #475569;
  font-size: 13px;
}

.jcz-footer-inner {
  max-width: 1152px;
  margin: 0 auto;
}

.jcz-footer-grid {
  display: grid;
  grid-template-columns: 1.5fr 1fr 1fr 1fr;
  gap: 28px;
  padding-bottom: 28px;
  border-bottom: 1px solid #e2e8f0;
}

.jcz-footer-brand {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 17px;
  font-weight: 800;
  color: #0f172a;
  margin-bottom: 10px;
}

.jcz-footer-logo {
  width: 24px;
  height: 24px;
  border-radius: 6px;
}

.jcz-footer-domain {
  font-size: 12px;
  font-weight: 600;
  color: #2563eb;
  background: #eff6ff;
  border: 1px solid #bfdbfe;
  padding: 2px 8px;
  border-radius: 9999px;
  margin-left: 6px;
}

.jcz-footer-desc {
  margin: 0 0 14px;
  line-height: 1.7;
  color: #475569;
}

.jcz-footer-tg {
  display: inline-flex;
  align-items: center;
  padding: 6px 12px;
  border-radius: 8px;
  background: #ffffff;
  border: 1px solid #cbd5e1;
  color: #0f172a !important;
  font-weight: 600;
  text-decoration: none !important;
  font-size: 12px;
}

.jcz-footer-tg:hover {
  border-color: #2563eb;
  color: #2563eb !important;
  background: #eff6ff;
}

.jcz-footer-heading {
  margin: 0 0 12px;
  font-size: 14px;
  font-weight: 700;
  color: #0f172a;
}

.jcz-footer-links {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.jcz-footer-links a {
  color: #475569;
  text-decoration: none;
}

.jcz-footer-links a:hover {
  color: #2563eb;
  text-decoration: underline;
}

.jcz-footer-bottom {
  padding-top: 20px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.jcz-footer-disclosure {
  margin: 0;
  font-size: 12px;
  color: #64748b;
  line-height: 1.6;
}

.jcz-footer-meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  color: #64748b;
}

.jcz-footer-meta a {
  color: #475569;
  text-decoration: none;
}

.jcz-footer-meta a:hover {
  color: #2563eb;
  text-decoration: underline;
}

.jcz-footer-sep {
  color: #cbd5e1;
}

@media (max-width: 900px) {
  .jcz-footer-grid {
    grid-template-columns: 1fr 1fr;
  }
}

@media (max-width: 600px) {
  .jcz-footer-grid {
    grid-template-columns: 1fr;
  }
}
</style>
