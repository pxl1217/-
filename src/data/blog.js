import HomeBanner from "@/assets/image/home-banner.jpg";
import SceneryImage from "@/assets/image/b3.png";
import FoodImage from "@/assets/image/b4.png";
import DailyImage from "@/assets/image/bg6.jpg";
import AvatarImage from "@/assets/image/dw.jpeg";

export const profile = {
  name: "M",
  siteName: "M 的个人博客",
  slogan: "风遇山止，船到岸停。",
  description: "记录前端学习、项目复盘、生活碎片和长期成长。",
  avatar: AvatarImage,
  cover: HomeBanner,
  socials: [
    { name: "GitHub", value: "https://github.com/", icon: "github" },
    { name: "Bilibili", value: "https://www.bilibili.com/", icon: "bilibili" },
    { name: "QQ", value: "保留中", icon: "qq" },
    { name: "WeChat", value: "保留中", icon: "wechat" },
  ],
};

export const articles = [
  {
    id: 1,
    title: "我的博客搭建记录",
    desc: "从 Vue 3、Vite、Element Plus 开始，整理一次个人博客的前端搭建思路。",
    cover: HomeBanner,
    createTime: "2025-09-18 12:59:32",
    updateTime: "2026-06-09 10:20:00",
    likes: 128,
    views: 3250,
    category: "博客建设",
    tags: ["Vue", "Vite", "Element Plus"],
    content: `
# 我的博客搭建记录

这个博客最初是为了给自己留一个长期写作的空间。它不只是作品展示，也是一块可以沉淀学习、项目复盘和生活片段的地方。

## 技术选择

- Vue 3 负责页面组织和组件化开发
- Vite 提供轻量快速的开发体验
- Element Plus 承担基础交互组件
- Tailwind CSS 用来快速处理局部布局

## 当前重点

第一步不是追求复杂功能，而是把阅读链路打通：文章列表、文章详情、分类、标签、目录和响应式布局都要稳定可用。

## 后续方向

后续可以逐步接入后端 API、Markdown 文件系统或 Nuxt 静态生成，让博客既方便维护，也更利于搜索引擎收录。
`,
  },
  {
    id: 2,
    title: "前端项目如何做阶段性重构",
    desc: "重构不是推倒重来，而是用清晰边界把混乱慢慢收束。",
    cover: SceneryImage,
    createTime: "2025-10-03 20:12:00",
    updateTime: "2026-06-09 10:25:00",
    likes: 92,
    views: 2180,
    category: "前端工程",
    tags: ["JavaScript", "Vue", "工程化"],
    content: `
# 前端项目如何做阶段性重构

一个项目进入可维护状态，通常不是靠一次大爆发，而是靠一轮一轮边界清晰的小改造。

## 先稳定，再优化

重构前先确认项目能正常构建、主要页面能打开、核心数据链路没有断。否则优化越多，越难判断问题来自哪里。

## 抽离数据

当页面里堆满静态对象、重复字段和临时文案时，最适合先抽一层数据文件。这样页面只负责展示，数据结构也更容易被 API 替换。

## 收口组件

文章卡片、页面头图、侧边栏、标签等模块可以逐步组件化。组件不需要一开始就很多，但要让重复的结构有地方沉淀。
`,
  },
  {
    id: 3,
    title: "写给自己的阅读体验清单",
    desc: "一个博客好不好读，往往取决于字号、行距、宽度和信息节奏。",
    cover: DailyImage,
    createTime: "2025-11-12 09:40:00",
    updateTime: "2026-06-09 10:30:00",
    likes: 75,
    views: 1670,
    category: "阅读体验",
    tags: ["CSS", "设计", "体验"],
    content: `
# 写给自己的阅读体验清单

个人博客最重要的不是装饰，而是让人愿意读下去。

## 文章宽度

正文区域不宜太宽。宽屏下保持一个舒服的阅读宽度，目录和侧边信息可以辅助阅读，但不能抢走正文注意力。

## 信息层级

标题、摘要、时间、分类、标签、阅读量这些信息都重要，但它们应该有主次。读者第一眼要知道文章讲什么，第二眼再看到元信息。

## 深色模式

深色模式不能只是反转颜色。正文、代码块、卡片边框和背景层级都要重新检查，避免对比度过强或过弱。
`,
  },
  {
    id: 4,
    title: "从组件库开始理解产品界面",
    desc: "组件库解决的是基础一致性，真正的界面质量来自信息组织。",
    cover: FoodImage,
    createTime: "2026-01-08 18:30:00",
    updateTime: "2026-06-09 10:35:00",
    likes: 61,
    views: 1435,
    category: "前端工程",
    tags: ["Element Plus", "UI", "Vue"],
    content: `
# 从组件库开始理解产品界面

Element Plus 这样的组件库能快速解决按钮、表单、卡片、菜单等基础问题，但它不会自动带来好的页面。

## 组件只是材料

一个页面是否专业，关键在信息密度、布局节奏、状态设计和交互反馈。

## 控制卡片数量

博客页面不适合到处嵌套卡片。卡片应该用于文章项、相册项、留言项这类重复内容，而不是把每个区域都框起来。

## 让操作可预期

导航、筛选、分页、返回顶部、图片预览这些常见操作都应该有稳定的行为，不让读者猜。
`,
  },
];

export const talks = [
  {
    id: 1,
    nickName: "M",
    content: "把博客重新整理了一遍。能稳定写文章之后，很多想法就有地方慢慢长出来。",
    createTime: "2026-06-09 11:00:00",
    imageList: [HomeBanner, SceneryImage, DailyImage],
  },
  {
    id: 2,
    nickName: "M",
    content: "今天继续看 Vue 和工程化，顺便把之前项目里的重复逻辑记下来。",
    createTime: "2026-05-28 22:10:00",
    imageList: [SceneryImage],
  },
  {
    id: 3,
    nickName: "M",
    content: "阅读体验真的很吃细节：字号、行距、宽度和留白，差一点都不舒服。",
    createTime: "2026-05-16 09:30:00",
    imageList: [DailyImage, FoodImage],
  },
];

export const albums = [
  {
    id: 1,
    title: "沿途风景",
    desc: "记录路上的光线、天空和偶然遇见的画面。",
    cover: SceneryImage,
    count: 12,
  },
  {
    id: 2,
    title: "美食片刻",
    desc: "一些认真吃饭的证据。",
    cover: FoodImage,
    count: 8,
  },
  {
    id: 3,
    title: "日常碎片",
    desc: "普通日子里值得保存的小片段。",
    cover: DailyImage,
    count: 15,
  },
  {
    id: 4,
    title: "生活伙伴",
    desc: "陪伴感让很多瞬间变得柔软。",
    cover: AvatarImage,
    count: 6,
  },
];

export const getArticleById = (id) => articles.find((article) => article.id === Number(id));

export const categories = articles.reduce((result, article) => {
  const item = result.find((category) => category.name === article.category);
  if (item) {
    item.count += 1;
    item.articles.push(article);
  } else {
    result.push({ name: article.category, count: 1, articles: [article] });
  }
  return result;
}, []);

export const tags = articles.reduce((result, article) => {
  article.tags.forEach((tag) => {
    const item = result.find((currentTag) => currentTag.name === tag);
    if (item) {
      item.count += 1;
    } else {
      result.push({ name: tag, count: 1 });
    }
  });
  return result;
}, []);
