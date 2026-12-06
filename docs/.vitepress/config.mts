import { defineConfig } from 'vitepress'
import services from '../../src/data/services.json'
import faqList from '../../src/data/faq.json'
import wikiFaq from '../../src/data/wiki-faq.json'

const SITE_URL = 'https://2027jichangjcz.mom'

export default defineConfig({
  lang: 'zh-CN',
  title: '机场测评站',
  titleTemplate: ':title | 机场测评站 (2027jichangjcz.mom)',
  description: '2026中文机场推荐、IEPL/IPLC专线机场排行榜、18家品牌深度评测、Clash Verge/Shadowrocket客户端教程与高性价比梯子决策指南。',
  cleanUrls: true,
  lastUpdated: true,

  sitemap: {
    hostname: SITE_URL
  },

  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
    ['meta', { name: 'theme-color', content: '#2563eb' }],
    ['meta', { property: 'og:site_name', content: '机场测评站 (2027jichangjcz.mom)' }],
    ['meta', { property: 'og:type', content: 'website' }]
  ],

  transformHead({ pageData }) {
    const relativePath = pageData.relativePath
      .replace(/index\.md$/, '')
      .replace(/\.md$/, '')
    const canonicalPath = relativePath ? `/${relativePath}` : '/'
    const canonicalUrl = `${SITE_URL}${canonicalPath}`

    const head = [
      ['link', { rel: 'canonical', href: canonicalUrl }],
      ['meta', { property: 'og:url', content: canonicalUrl }],
      ['meta', { property: 'og:title', content: pageData.title || '机场测评站' }]
    ]

    // Organization & WebSite JSON-LD
    if (canonicalPath === '/') {
      const orgSchema = {
        '@context': 'https://schema.org',
        '@type': 'Organization',
        name: '机场测评站',
        url: SITE_URL,
        contactPoint: {
          '@type': 'ContactPoint',
          contactType: 'editorial',
          url: 'https://t.me/ace668811'
        }
      }
      const faqSchema = {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqList.map(f => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: f.a
          }
        }))
      }
      head.push(['script', { type: 'application/ld+json' }, JSON.stringify(orgSchema)])
      head.push(['script', { type: 'application/ld+json' }, JSON.stringify(faqSchema)])
    } else {
      // BreadcrumbList JSON-LD
      const segments = canonicalPath.split('/').filter(Boolean)
      const itemListElement = [
        { '@type': 'ListItem', position: 1, name: '首页', item: SITE_URL }
      ]
      let acc = ''
      segments.forEach((seg, idx) => {
        acc += `/${seg}`
        itemListElement.push({
          '@type': 'ListItem',
          position: idx + 2,
          name: idx === segments.length - 1 ? (pageData.title || seg) : seg,
          item: `${SITE_URL}${acc}`
        })
      })
      head.push([
        'script',
        { type: 'application/ld+json' },
        JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement
        })
      ])

      // FAQPage JSON-LD for /wiki/
      if (canonicalPath === '/wiki/') {
        head.push([
          'script',
          { type: 'application/ld+json' },
          JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: wikiFaq.map(f => ({
              '@type': 'Question',
              name: f.q,
              acceptedAnswer: {
                '@type': 'Answer',
                text: f.a
              }
            }))
          })
        ])
      }

      // Product / Review JSON-LD for brand review pages
      if (canonicalPath.startsWith('/reviews/') && segments.length === 2) {
        const svc = services.find(s => s.slug === segments[1])
        if (svc) {
          head.push([
            'script',
            { type: 'application/ld+json' },
            JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Product',
              name: `${svc.name}机场`,
              description: svc.tagline,
              offers: {
                '@type': 'Offer',
                priceCurrency: 'CNY',
                price: String(svc.startingPrice),
                availability: 'https://schema.org/InStock',
                url: canonicalUrl
              }
            })
          ])
        }
      }
    }

    return head
  },

  themeConfig: {
    logo: '/logo.svg',
    siteTitle: '机场测评站',
    nav: [
      {
        text: '推荐与排行',
        items: [
          { text: '2026 机场排行榜 (Top 18)', link: '/rankings/' },
          { text: '便宜机场与价格对比', link: '/pricing/' },
          { text: '品牌横向对比工具', link: '/compare/' },
          { text: '预算与流量计算器', link: '/tools/' }
        ]
      },
      {
        text: '品牌深度评测',
        items: [
          { text: '全部 18 家品牌数据库', link: '/reviews/' },
          { text: '#1 闪电鼠评测 (主推)', link: '/reviews/shandianshu' },
          { text: '#2 大佬云评测', link: '/reviews/dalaoyun' },
          { text: '#3 榴莲云评测', link: '/reviews/liulianyun' },
          { text: '#4 神行加速评测', link: '/reviews/shenxing' },
          { text: '#5 云界线评测', link: '/reviews/yunjiexian' },
          { text: '#6 环球梯评测', link: '/reviews/huanqiuti' },
          { text: '#7 极连云评测', link: '/reviews/jilianyun' },
          { text: '#8 光速云评测', link: '/reviews/guangsuyun' }
        ]
      },
      {
        text: '客户端与技术',
        items: [
          { text: '客户端兼容性与软件库', link: '/clients/' },
          { text: 'IEPL / IPLC / VLESS 技术百科', link: '/tech/' },
          { text: 'ChatGPT / Netflix 场景指南', link: '/scenarios/' }
        ]
      },
      {
        text: '教程与避坑',
        items: [
          { text: '新手使用与故障排查', link: '/guides/' },
          { text: '机场跑路预警与避坑指南', link: '/risks/' }
        ]
      },
      { text: '百科知识', link: '/wiki/' },
      { text: '站内搜索', link: '/search' },
      { text: '关于与声明', link: '/about' }
    ],

    sidebar: {
      '/reviews/': [
        {
          text: '品牌评测数据库 (1–18)',
          items: [
            { text: '全部 18 家品牌总览', link: '/reviews/' },
            ...services.map(s => ({
              text: `#${s.rank} ${s.name}${s.featured ? ' (主推)' : ''}`,
              link: s.reviewPath
            }))
          ]
        }
      ],
      '/rankings/': [
        {
          text: '推荐与决策',
          items: [
            { text: '2026 机场排行榜 (Top 18)', link: '/rankings/' },
            { text: '便宜机场与价格对比', link: '/pricing/' },
            { text: '品牌横向对比工具', link: '/compare/' },
            { text: '预算与流量计算器', link: '/tools/' }
          ]
        }
      ],
      '/wiki/': [
        {
          text: '百科知识库',
          items: [
            { text: '百科知识总览', link: '/wiki/' },
            { text: '新手机场推荐指南', link: '/wiki/jichang-tuijian-xinshou' },
            { text: 'AI与4K流媒体推荐', link: '/wiki/jichang-tuijian-ai-liuliang' },
            { text: '排行核心评估维度', link: '/wiki/jichang-paihang-biaozhun' },
            { text: '7–30元各价位梯队', link: '/wiki/jichang-paihang-duibi' },
            { text: '排名前十阵营分布', link: '/wiki/jichang-paiming-top10' },
            { text: '排名动态变化原因', link: '/wiki/jichang-paiming-dongtai' },
            { text: '2026排行榜阅读指南', link: '/wiki/jichang-paihangbang-2026' },
            { text: '鉴别商业水榜指标', link: '/wiki/jichang-paihangbang-bihuang' },
            { text: '专业评测方法论', link: '/wiki/jichang-pingce-fangfa' },
            { text: '真实证据与待核验项', link: '/wiki/jichang-pingce-zhengju' },
            { text: '官方入口与优惠码总汇', link: '/wiki/jichang-daohang-rukou' },
            { text: '防假冒官网与防失联', link: '/wiki/jichang-daohang-fangzhi' },
            { text: 'VLESS与专线全链路原理', link: '/wiki/jichang-daili-yuanli' },
            { text: '多设备代理协同配置', link: '/wiki/jichang-daili-duoduan' },
            { text: '5分钟新手入门指南', link: '/wiki/jichang-zhinan-rumen' },
            { text: '连接超时与故障排查', link: '/wiki/jichang-zhinan-paicha' },
            { text: 'IEPL/IPLC线路分类全景', link: '/wiki/jichang-daquan-fenlei' },
            { text: '18家优惠码与起步价全览', link: '/wiki/jichang-daquan-youhuima' },
            { text: '稳定性三大核心要素', link: '/wiki/wending-jichang-yaosu' },
            { text: '主备双机场99.9%方案', link: '/wiki/wending-jichang-shuangbei' },
            { text: '靠谱机场鉴别手册', link: '/wiki/kaopu-jichang-jianbie' },
            { text: '月付优先原则解析', link: '/wiki/kaopu-jichang-yuefu' },
            { text: '好用的机场四大体验特征', link: '/wiki/haoyong-jichang-tiyan' },
            { text: '分人群好用机场公式', link: '/wiki/haoyong-jichang-changjing' },
            { text: '8元黄金档四强拆解', link: '/wiki/xingjiabi-jichang-8yuan' },
            { text: '真实性价比计算公式', link: '/wiki/xingjiabi-jichang-suanli' },
            { text: '2026机场价格体系全解', link: '/wiki/jichang-jiage-jieti' },
            { text: '警惕永久套餐价格陷阱', link: '/wiki/jichang-jiage-xianjing' },
            { text: '免费梯子vs8元专线对比', link: '/wiki/tizi-tuijian-mianfei' },
            { text: '手机与电脑梯子推荐', link: '/wiki/tizi-tuijian-shebei' },
            { text: '规则分流与TUN基础', link: '/wiki/kexue-shangwang-jichu' },
            { text: '安全与隐私保护红线', link: '/wiki/kexue-shangwang-anquan' }
          ]
        }
      ],
      '/clients/': [
        {
          text: '客户端与技术百科',
          items: [
            { text: '客户端兼容性矩阵', link: '/clients/' },
            { text: '线路与协议百科', link: '/tech/' },
            { text: 'AI 与流媒体场景', link: '/scenarios/' },
            { text: '新手教程与故障排查', link: '/guides/' },
            { text: '风险预警与避坑', link: '/risks/' },
            { text: '百科知识库', link: '/wiki/' }
          ]
        }
      ]
    },

    outline: {
      level: [2, 3],
      label: '本页目录'
    },

    docFooter: {
      prev: '上一篇',
      next: '下一篇'
    }
  }
})
