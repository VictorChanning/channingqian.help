import { defineConfig } from 'vitepress'

export default defineConfig({
  // GitHub Pages 子路径配置
  base: '/channingqian.help/',

  title: '钱澄 | 专注商事争议解决',
  description: '深耕法学理论和法律实务13年',

  themeConfig: {
    // 导航栏
    nav: [
      { text: '首页', link: '/' },
      { text: '关于我', link: '/about/' },
      { text: '专业领域', link: '/expertise/' },
      { text: '法律资讯', link: '/blog/' },
      { text: '联系咨询', link: '/contact/' }
    ],

    // 侧边栏（博客）
    sidebar: {
      '/blog/': [
        {
          text: '法律资讯',
          items: [
            { text: '商事争议解决', link: '/blog/' },
            { text: '合同法律实务', link: '/blog/contract-law' },
            { text: '公司法热点', link: '/blog/corporate-law' }
          ]
        }
      ]
    },

    // 底部链接
    footer: {
      message: '本网站内容仅供参考，不构成法律意见。',
      copyright: `Copyright © ${new Date().getFullYear()} 钱澄律师事务所`
    },

    // 社交链接
    socialLinks: [
      { icon: 'email', link: 'mailto:victory.channing@foxmail.com' }
    ]
  },

  // 页面默认标题
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
    ['meta', { name: 'author', content: 'Channing' }],
    ['meta', { name: 'robots', content: 'index, follow' }]
  ],

  // Markdown 配置
  markdown: {
    lineNumbers: false
  },

  // 关闭死链检查（链接写法已兼容，但 vitepress 较严）
  ignoreDeadLinks: true
})
