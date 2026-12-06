---
title: 机场新手使用教程、订阅导入、TUN 模式与常见故障排查
description: 从注册购买、复制订阅链接、导入 Clash Verge Rev/Shadowrocket 到开启系统代理与 TUN 模式，以及订阅失败、节点超时、DNS 污染的完整排查指南。
---

# 新手使用教程与常见故障排查

<div class="jcz-answer-first">
  <div class="jcz-answer-first-label">快速上手 4 步核心流程</div>
  <p style="margin: 0;">
    使用机场服务的标准流程为：<strong>① 选择支持月付的专线机场注册（如 <a href="/reviews/shandianshu">闪电鼠</a>）</strong> → <strong>② 下载开源客户端（如 Clash Verge Rev / Shadowrocket）</strong> → <strong>③ 复制订阅链接并导入更新</strong> → <strong>④ 开启“规则模式（Rule）”与“系统代理 / TUN 模式”</strong>。
  </p>
</div>

## 一、新手 4 步上手指南

<div class="jcz-grid-2" style="margin: 16px 0 28px;">
  <div class="jcz-card jcz-card-featured">
    <h3 style="margin-top: 0;">第 1 步：选择月付专线机场</h3>
    <p style="font-size: 13px; color: #475569; line-height: 1.7;">
      建议新手从月付 7–15 元的 IEPL 专线入门，如 <a href="/reviews/shandianshu"><strong>闪电鼠 (#1 主推 · 8元)</strong></a>（优惠码 <code>sd88</code>）或 <a href="/reviews/dalaoyun">大佬云 (8元 · <code>dly88</code>)</a>，试错成本低且支持 VLESS 协议。
    </p>
  </div>
  <div class="jcz-card">
    <h3 style="margin-top: 0;">第 2 步：安装正规开源客户端</h3>
    <p style="font-size: 13px; color: #475569; line-height: 1.7;">
      桌面端推荐 <strong>Clash Verge Rev</strong> 或 <strong>v2rayN</strong>；iOS 推荐 <strong>Shadowrocket</strong>；Android 推荐 <strong>v2rayNG / FlClash</strong>。软件下载与内核说明见 <a href="/clients/">客户端兼容性矩阵</a>。
    </p>
  </div>
  <div class="jcz-card">
    <h3 style="margin-top: 0;">第 3 步：复制并导入订阅链接</h3>
    <p style="font-size: 13px; color: #475569; line-height: 1.7;">
      登录机场官网面板复制“一键订阅”或“Clash 订阅地址”，粘贴至客户端“订阅/配置（Profiles）”并更新。<strong>切勿将个人订阅链接发给他人</strong>，避免流量被盗刷。
    </p>
  </div>
  <div class="jcz-card">
    <h3 style="margin-top: 0;">第 4 步：选择规则模式与节点</h3>
    <p style="font-size: 13px; color: #475569; line-height: 1.7;">
      日常保持 <strong>Rule（规则模式）</strong>，确保国内网站直连、海外网站走代理；使用 ChatGPT/Claude 请选择日本、新加坡或美国节点（见 <a href="/scenarios/">场景指南</a>）。
    </p>
  </div>
</div>

## 二、系统代理 vs TUN 虚拟网卡模式

| 代理方式 | 工作原理 | 适用场景 | 注意事项 |
| :--- | :--- | :--- | :--- |
| **系统代理 (System Proxy)** | 仅接管遵循系统 HTTP/SOCKS 代理设置的浏览器与应用 | 日常网页浏览、Chrome/Edge | 终端命令行、Cursor、部分桌面客户端不会走此代理 |
| **TUN 模式 (虚拟网卡)** | 在系统底层创建虚拟网卡接管全部 TCP/UDP 流量 | AI 客户端、终端开发、游戏与全应用代理 | 需管理员权限开启，且不要与其他 VPN/加速器同时运行 |

## 三、常见故障快速排查表

| 故障现象 | 常见原因 | 解决方法 |
| :--- | :--- | :--- |
| **订阅导入失败 / 超时** | 本地网络屏蔽了订阅域名，或复制链接时多出空格 | 开启客户端“更新订阅时使用代理”，或向机场工单获取备用订阅域名 |
| **所有节点显示 Timeout（超时）** | 系统时间误差超过 60 秒；或同时开启了多个代理/加速器冲突 | 开启系统“自动设置时间”；彻底退出其他 VPN、浏览器代理插件 |
| **浏览器能上外网，但终端/App 不通** | 仅开启了系统代理，未接管底层流量 | 在 Clash Verge Rev / v2rayN 中开启 **TUN 模式** |
| **国内网站变慢或打不开** | 误选了“全局模式（Global）” | 切回 **Rule（规则模式）**，让国内流量直连 |
| **节点突然全部不可用** | 套餐流量用尽、到期，或机场临时更换了中转入口 | 登录官网检查剩余流量与有效期，并在客户端点击“更新订阅” |
