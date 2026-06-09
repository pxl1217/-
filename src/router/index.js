import { createRouter, createWebHashHistory } from "vue-router";

import Layout from "@/components/layout/index.vue";
import { getArticleById, profile } from "@/data/blog.js";

const routes = [
  {
    path: "/",
    name: "Layout",
    component: Layout,
    redirect: "/home",
    children: [
      {
        path: "/home",
        name: "Home",
        meta: { title: "首页" },
        component: () => import("@/views/home.vue"),
      },
      {
        path: "/category",
        name: "Category",
        meta: { title: "分类" },
        component: () => import("@/views/category/index.vue"),
      },
      {
        path: "/article",
        name: "Article",
        meta: { title: "文章" },
        component: () => import("@/views/article/index.vue"),
      },
      {
        path: "/talk",
        name: "Talk",
        meta: { title: "说说" },
        component: () => import("@/views/talk/index.vue"),
      },
      {
        path: "/album",
        name: "Album",
        meta: { title: "相册" },
        component: () => import("@/views/album/index.vue"),
      },
      {
        path: "/message",
        name: "Message",
        meta: { title: "留言" },
        component: () => import("@/views/message/index.vue"),
      },
      {
        path: "/contact",
        name: "Contact",
        meta: { title: "联系" },
        component: () => import("@/views/contact/index.vue"),
      },
    ],
  },
];

const router = createRouter({
  history: createWebHashHistory(),
  routes,
});

router.afterEach((to) => {
  const article = to.path === "/article" ? getArticleById(to.query.id) : null;
  const pageTitle = article?.title || to.meta.title || "博客";
  document.title = `${pageTitle} - ${profile.siteName}`;
});

export default router;
