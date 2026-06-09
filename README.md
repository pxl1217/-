# M 的个人博客

基于 Vue 3、Vite、Element Plus、Pinia 和 Tailwind CSS 搭建的个人博客前端。当前版本以静态数据驱动，适合继续扩展为后端 API、Markdown 文件博客或 Nuxt/SSG 博客。

## 功能

- 首页文章列表、分页、分类筛选、标签筛选
- 文章详情、Markdown 预览、文章目录、版权信息、上一篇/下一篇
- 分类页、标签索引、分类文章列表
- 说说页、相册页、留言页、联系页
- 深色模式、页面标题、响应式布局

## 目录

```text
src/data/blog.js          博客静态数据入口
src/views/home.vue        首页文章列表
src/views/article         文章详情页
src/views/category        分类与标签页
src/components/layout     全局布局
src/components/page-header 页面头图
```

## 开发

```bash
npm install
npm run dev
```

## 构建

```bash
npm run build
```

## 本次阶段性整理记录

- 修复页面中文乱码，替换导航、页头、页脚、首页、文章页、分类页、说说页、相册页、留言页、联系页文案。
- 新增 `src/data/blog.js`，集中维护个人信息、文章、分类、标签、说说和相册数据。
- 首页改为真实数据渲染，支持分类和标签筛选。
- 文章详情根据路由 `?id=` 加载文章，并补充目录、版权信息、上一篇/下一篇。
- 分类页展示分类统计、标签索引和分类文章列表。
- 清理入口文件、请求封装、Vite 配置和全局样式中的乱码注释。
