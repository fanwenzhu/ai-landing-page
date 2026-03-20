# 智获客 - AI 获客服务 Landing Page

基于 Next.js 14 + Tailwind CSS 构建的官网，展示 AI 获客服务的套餐、案例和联系方式。

## 🛠 技术栈

- **框架**：Next.js 14（App Router）
- **样式**：Tailwind CSS
- **部署**：Cloudflare Pages

## 📁 项目结构

```
src/
├── app/
│   ├── layout.tsx      # 根布局
│   ├── page.tsx        # 首页
│   └── globals.css     # 全局样式
└── components/
    ├── Navbar.tsx      # 顶部导航
    ├── Hero.tsx        # Hero 区域
    ├── PainPoints.tsx  # 痛点共鸣
    ├── Pricing.tsx     # 服务套餐
    ├── CaseStudies.tsx # 成功案例
    ├── Booking.tsx     # 预约咨询
    ├── Contact.tsx     # 联系方式
    └── Footer.tsx      # 页脚

docs/
└── MVP需求文档.md       # 需求文档
```

## 🚀 开发

```bash
npm install
npm run dev
```

## 📦 部署

推送到 GitHub 后，连接 Cloudflare Pages 即可自动部署。
