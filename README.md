# 钱澄律师网站

> 专注商事争议解决 | 深耕法学理论和法律实务13年

## 📋 网站结构

```
lawyer-site/
├── docs/
│   ├── index.md          # 首页
│   ├── about.md          # 关于律师
│   ├── expertise.md      # 专业领域
│   ├── contact.md        # 联系咨询
│   ├── disclaimer.md     # 免责声明
│   ├── blog/
│   │   ├── index.md          # 法律资讯列表
│   │   ├── equity-transfer.md # 股权转让法律风险防范
│   │   └── contract-review.md # 合同审核要点清单
│   ├── public/           # 静态资源
│   │   ├── favicon.svg
│   │   └── logo.svg
│   └── .vitepress/
│       ├── config.js     # 配置文件
│       └── theme/        # 自定义主题
├── package.json
└── README.md
```

## 🚀 使用方法

### 本地开发

```bash
# 安装依赖（如果尚未安装）
npm install

# 启动开发服务器
npm run dev
```

访问 `http://localhost:5173` 查看网站。

### 构建生产版本

```bash
npm run build
```

生成的文件在 `.vitepress/dist` 目录。

### 预览生产版本

```bash
npm run preview
```

## ⚙️ 配置说明

### 1. 修改联系方式

编辑 `docs/contact.md`，将 `YOUR_FORM_ID` 替换为 [Formspree](https://formspree.io) 的表单 ID。

### 2. 修改邮箱

搜索并替换以下文件中的邮箱地址：
- `docs/contact.md`
- `docs/.vitepress/config.js`
- `docs/index.md`

### 3. 添加博客文章

在 `docs/blog/` 目录下创建新的 `.md` 文件。

### 4. 修改主题色

编辑 `docs/.vitepress/theme/custom.css` 中的 CSS 变量。

## 📝 技术栈

- [VitePress](https://vitepress.dev/) - 静态网站生成器
- [Vue.js](https://vuejs.org/) - JavaScript 框架
- [Formspree](https://formspree.io/) - 表单服务

## 🔒 注意事项

1. **表单配置**：需要注册 Formspree 并创建表单获取 Form ID
2. **隐私安全**：如有敏感信息需求，请咨询专业人士配置后端
3. **律师资质**：确保网站内容符合当地律师执业规范

## 📄 许可证

Copyright © 2026 钱澄律师事务所. All rights reserved.
