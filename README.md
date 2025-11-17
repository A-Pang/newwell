# 新威尔电池 B2B 电商平台

这是一个使用 Next.js 15、TypeScript、Tailwind CSS 和 Supabase 构建的专业锂电池 B2B 电商平台。

## 🚀 项目特性

-   **现代化技术栈**: Next.js 15 App Router + TypeScript + Tailwind CSS
-   **数据库**: Supabase (PostgreSQL)
-   **SSR/CSR 混合渲染**: 首页和产品页使用 SSR，联系表单使用 CSR
-   **响应式设计**: 完全适配桌面端和移动端
-   **SEO 优化**: 每个页面都有完整的 meta 标签和语义化 HTML
-   **表单处理**: 集成 Supabase 的 leads 表管理客户线索

## 📦 项目结构

```
newwell-battery-platform/
├── src/
│   ├── app/                    # Next.js App Router 页面
│   │   ├── globals.css         # 全局样式
│   │   ├── layout.tsx          # 根布局
│   │   ├── page.tsx            # 首页 (/)
│   │   ├── contact/
│   │   │   └── page.tsx        # 联系页面 (/contact)
│   │   └── products/
│   │       ├── page.tsx        # 产品列表页 (/products)
│   │       └── [id]/
│   │           └── page.tsx    # 产品详情页 (/products/[id])
│   ├── components/
│   │   ├── Header.tsx          # 页面头部组件
│   │   └── Footer.tsx          # 页面底部组件
│   └── lib/
│       └── supabase.ts         # Supabase客户端配置
├── database/
│   └── init.sql                # 数据库初始化脚本
├── package.json
├── tailwind.config.js
├── tsconfig.json
├── next.config.js
├── vercel.json
└── .env.example
```

## 🛠️ 技术栈

-   **框架**: Next.js 15 (App Router)
-   **语言**: TypeScript
-   **样式**: Tailwind CSS
-   **数据库**: Supabase (PostgreSQL)
-   **部署**: Vercel
-   **图标**: Heroicons

## 🚦 快速开始

### 1. 环境准备

```bash
# 克隆项目
git clone <repository-url>
cd newwell-battery-platform

# 安装依赖
npm install
```

### 2. 环境变量配置

```bash
# 复制环境变量模板
cp .env.example .env.local

# 编辑 .env.local 文件，填入您的Supabase配置
NEXT_PUBLIC_SUPABASE_URL=your-supabase-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
```

### 3. 数据库设置

1. 在 [Supabase](https://supabase.com) 创建新项目
2. 执行 `database/init.sql` 脚本初始化数据库
3. 配置 Row Level Security (RLS) 策略（可选）

### 4. 本地开发

```bash
# 启动开发服务器
npm run dev

# 构建生产版本
npm run build

# 启动生产服务器
npm start
```

## 📄 页面功能

### 🏠 首页 (/)

-   **渲染方式**: SSR
-   **功能**:
    -   公司介绍和产品优势展示
    -   精选产品展示（从 Supabase 获取）
    -   应用领域介绍
    -   关于我们和企业数据
    -   多个 CTA 按钮引导用户联系

### 📦 产品中心 (/products)

-   **渲染方式**: SSR
-   **功能**:
    -   产品列表展示（支持分类筛选）
    -   产品卡片展示（图片、规格、价格按钮）
    -   侧边栏分类导航
    -   产品数量统计

### 📋 产品详情 (/products/[id])

-   **渲染方式**: SSR
-   **功能**:
    -   产品详细信息展示
    -   技术规格参数
    -   产品特点和用途介绍
    -   相关产品推荐
    -   面包屑导航
    -   联系咨询表单

### 📞 联系我们 (/contact)

-   **渲染方式**: CSR
-   **功能**:
    -   详细的联系信息展示
    -   在线咨询表单（姓名、公司、电话、产品兴趣、详细需求）
    -   表单验证和错误处理
    -   提交状态反馈
    -   隐私保护说明

## 🎨 设计特色

-   **专业蓝色主题**: 主色调为蓝色系，体现科技感和可靠性
-   **现代化布局**: 卡片式设计，清晰的视觉层次
-   **响应式设计**: 完美适配各种屏幕尺寸
-   **交互体验**: 丰富的 hover 效果和动画
-   **无障碍访问**: 语义化 HTML 和适当的对比度

## 🔧 配置说明

### Supabase 配置

-   `NEXT_PUBLIC_SUPABASE_URL`: Supabase 项目 URL
-   `NEXT_PUBLIC_SUPABASE_ANON_KEY`: Supabase 匿名密钥

### Vercel 部署

项目已配置 vercel.json，支持一键部署到 Vercel 平台。

### SEO 优化

-   每个页面都有完整的 title 和 meta description
-   使用 Open Graph 标签优化社交分享
-   语义化 HTML 结构
-   适当的 heading 层级

## 📊 数据库设计

### products 表

```sql
- id: UUID (主键)
- name: VARCHAR(255) (产品名称)
- slug: VARCHAR(255) (URL友好标识)
- description: TEXT (产品描述)
- specifications: JSONB (技术规格)
- image_url: TEXT (产品图片)
- category: VARCHAR(100) (产品分类)
- created_at: TIMESTAMP
```

### leads 表

```sql
- id: UUID (主键)
- name: VARCHAR(255) (姓名)
- company: VARCHAR(255) (公司名称)
- phone: VARCHAR(50) (联系电话)
- product_interest: VARCHAR(255) (感兴趣的产品)
- message: TEXT (详细需求)
- created_at: TIMESTAMP
```

## 🚀 部署指南

### Vercel 部署

1. 将项目推送到 GitHub
2. 在 Vercel 中导入 GitHub 仓库
3. 配置环境变量：
    - `NEXT_PUBLIC_SUPABASE_URL`
    - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
4. 点击部署

### 其他平台部署

项目也支持部署到 Netlify、AWS Amplify 等其他平台。

## 📝 开发规范

-   使用 TypeScript 确保类型安全
-   遵循 Next.js 15 App Router 最佳实践
-   使用 Tailwind CSS 进行样式开发
-   组件化开发，提高代码复用性
-   保持代码简洁和可维护性

## 🔮 未来扩展

-   添加产品搜索功能
-   实现多语言支持
-   集成在线聊天工具
-   添加产品比较功能
-   实现客户账户系统
-   集成第三方 CMS 系统

## 📞 技术支持

如有问题或需要技术支持，请联系开发团队。

---

**新威尔电池平台** - 专业的锂电池 B2B 电商解决方案
