---
title: 机场客户端兼容性与软件库 (Clash Verge Rev / Shadowrocket / v2rayN / sing-box)
description: 全面整理 Windows、macOS、iOS、Android 与 OpenWrt 平台代理客户端，支持 VLESS 与 Mihomo/sing-box 内核兼容性查询与安装配置建议。
---

# 机场客户端兼容性与软件库

<div class="jcz-answer-first">
  <div class="jcz-answer-first-label">客户端选型核心结论</div>
  <p style="margin: 0;">
    本站收录的 18 家机场全部支持 <strong>VLESS</strong> 协议。<strong>Windows / macOS</strong> 首选开源的 <strong>Clash Verge Rev</strong> 或 <strong>FlClash</strong>（Mihomo 内核），进阶用户可选 <strong>v2rayN</strong>；<strong>Android</strong> 首选 <strong>v2rayNG</strong>、<strong>FlClash</strong> 或 <strong>Karing</strong>；<strong>iOS / iPadOS</strong> 需使用非国区 Apple ID 在 App Store 下载 <strong>Shadowrocket（小火箭）</strong> 或 <strong>Stash</strong>。
  </p>
</div>

## 全平台客户端兼容性查询

<ClientMatrix />

## 分平台软件库与安全下载建议

<div class="jcz-grid-2" style="margin: 16px 0 28px;">
  <div class="jcz-card jcz-card-featured">
    <h3 style="margin-top: 0;">Windows / macOS 桌面端软件库</h3>
    <ul style="margin-bottom: 0; font-size: 13px; line-height: 1.8;">
      <li><strong>Clash Verge Rev</strong>（GPL-3.0 开源）：基于 Mihomo 内核，界面现代，一键开启 <strong>TUN 虚拟网卡模式</strong>，适合 AI 客户端与终端代理。</li>
      <li><strong>FlClash</strong>（开源）：Flutter + Mihomo 跨平台客户端，桌面与手机界面一致。</li>
      <li><strong>v2rayN</strong>（开源）：支持 Xray-core / sing-box 双内核切换，适合精细路由分流与测速。</li>
      <li><strong>Karing / Hiddify</strong>（开源）：基于 sing-box 内核，开箱即用。</li>
    </ul>
  </div>
  <div class="jcz-card">
    <h3 style="margin-top: 0;">iOS / iPadOS 移动端软件库</h3>
    <ul style="margin-bottom: 0; font-size: 13px; line-height: 1.8;">
      <li><strong>Shadowrocket（小火箭）</strong>（App Store $2.99）：装机量最高，支持扫码/一键导入 VLESS 与 Clash 订阅，省电稳定。</li>
      <li><strong>Stash</strong>（App Store 付费）：高度兼容 Clash YAML 规则与脚本覆写，适合 Apple 生态进阶用户。</li>
      <li><strong>Karing / Hiddify</strong>：App Store 免费开源可选方案（需非国区 Apple ID）。</li>
      <li><strong>安全提醒</strong>：切勿在第三方网站下载所谓“破解版小火箭”，避免 Apple ID 或订阅泄露。</li>
    </ul>
  </div>
  <div class="jcz-card">
    <h3 style="margin-top: 0;">Android 移动端软件库</h3>
    <ul style="margin-bottom: 0; font-size: 13px; line-height: 1.8;">
      <li><strong>v2rayNG</strong>（开源免费）：轻量省电，Xray-core 原生支持 VLESS 协议。</li>
      <li><strong>FlClash / Karing</strong>（开源免费）：支持 Clash 订阅与内置分流规则集。</li>
      <li><strong>下载渠道</strong>：建议仅从 GitHub Releases 官方仓库或 F-Droid 下载 APK。</li>
    </ul>
  </div>
  <div class="jcz-card">
    <h3 style="margin-top: 0;">OpenWrt 软路由软件库</h3>
    <ul style="margin-bottom: 0; font-size: 13px; line-height: 1.8;">
      <li><strong>OpenClash</strong>（开源免费）：基于 Mihomo 内核的路由器插件，适合全屋设备透明代理（电视盒子、游戏主机、IoT）。</li>
      <li><strong>搭配建议</strong>：软路由长期挂机建议选择低倍率、高稳定性专线机场，如 <a href="/reviews/shandianshu">闪电鼠 (#1)</a> 或 <a href="/reviews/shenxing">神行加速 (#4)</a>。</li>
    </ul>
  </div>
</div>

## 三大主流代理内核对比

| 代理内核 | 代表客户端 | 协议覆盖 | 内存与性能特点 |
| :--- | :--- | :--- | :--- |
| **Mihomo (Clash Meta)** | Clash Verge Rev、FlClash、OpenClash | VLESS、Trojan、SS、Hysteria 2 | 规则生态最完善，YAML 配置通用性强 |
| **Xray-core** | v2rayN、v2rayNG | VLESS、VMess、Trojan、SS | VLESS 原生主导内核，稳定性与兼容性极佳 |
| **sing-box** | sing-box、Karing、Hiddify | VLESS、Hysteria 2、TUIC、Trojan | 新一代统一内核，内存占用极低、跨端性能强 |

> **下一步操作：** 下载好客户端后，可按 [新手使用与故障排查](/guides/) 完成订阅导入，或前往 [2026 机场排行榜](/rankings/) 选择支持的 VLESS 专线服务。
