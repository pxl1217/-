<script setup>
import { computed, reactive, watch } from "vue";
import { useRoute, useRouter } from "vue-router";

import BlogImage from "@/components/blog-image/index.vue";
import { articles, categories, profile, tags } from "@/data/blog.js";

import FaRegularListAlt from "~icons/fa-regular/list-alt";
import FaRegularBookmark from "~icons/fa-regular/bookmark";
import FaRegularThumbsUp from "~icons/fa-regular/thumbs-up";
import FaRegularEye from "~icons/fa-regular/eye";
import FaRegularCalendar from "~icons/fa-regular/calendar";
import FaRegularClock from "~icons/fa-regular/clock";
import MdiBullhornOutline from "~icons/mdi/bullhorn-outline";
import MdiTagMultipleOutline from "~icons/mdi/tag-multiple-outline";

const route = useRoute();
const router = useRouter();

const params = reactive({
  currentPage: 1,
  pageSize: 5,
});

const activeCategory = computed(() => route.query.category || "");
const activeTag = computed(() => route.query.tag || "");

const filteredArticles = computed(() =>
  articles.filter((article) => {
    const matchCategory = activeCategory.value ? article.category === activeCategory.value : true;
    const matchTag = activeTag.value ? article.tags.includes(activeTag.value) : true;
    return matchCategory && matchTag;
  }),
);

const articleList = computed(() => {
  const start = (params.currentPage - 1) * params.pageSize;
  return filteredArticles.value.slice(start, start + params.pageSize);
});

const stats = computed(() => ({
  articleCount: articles.length,
  categoryCount: categories.length,
  tagCount: tags.length,
}));

watch(
  () => [route.query.category, route.query.tag],
  () => {
    params.currentPage = 1;
  },
);

const gotoArticle = (id) => {
  router.push({ path: "/article", query: { id } });
};

const applyFilter = (query) => {
  router.push({ path: "/home", query });
};

const clearFilter = () => {
  router.push({ path: "/home" });
};
</script>

<template>
  <el-row :gutter="20">
    <el-col :sm="18" :xs="24">
      <div v-if="activeCategory || activeTag" class="filter-bar">
        <span>当前筛选：</span>
        <el-tag v-if="activeCategory" type="success">分类：{{ activeCategory }}</el-tag>
        <el-tag v-if="activeTag" type="info">标签：{{ activeTag }}</el-tag>
        <el-button text type="primary" @click="clearFilter">清除筛选</el-button>
      </div>

      <el-empty v-if="!articleList.length" description="暂时没有匹配的文章" />

      <el-card v-for="article in articleList" :key="article.id" class="article-card" shadow="hover">
        <article class="article-item">
          <button class="article-cover" type="button" @click="gotoArticle(article.id)">
            <BlogImage :src="article.cover" animate />
          </button>

          <div class="article-content">
            <button class="article-title" type="button" @click="gotoArticle(article.id)">
              {{ article.title }}
            </button>

            <div class="article-meta">
              <span><FaRegularCalendar />发表于 {{ article.createTime }}</span>
              <span><FaRegularClock />更新于 {{ article.updateTime }}</span>
              <button type="button" @click="applyFilter({ category: article.category })">
                <FaRegularListAlt />{{ article.category }}
              </button>
            </div>

            <p class="article-desc">{{ article.desc }}</p>

            <div class="article-footer">
              <div class="tag-list">
                <button
                  v-for="tag in article.tags"
                  :key="tag"
                  type="button"
                  @click="applyFilter({ tag })"
                >
                  <FaRegularBookmark />{{ tag }}
                </button>
              </div>

              <div class="count-list">
                <span><FaRegularThumbsUp />{{ article.likes }}</span>
                <span><FaRegularEye />{{ article.views }}</span>
              </div>
            </div>
          </div>
        </article>
      </el-card>

      <div v-if="filteredArticles.length > params.pageSize" class="pagination">
        <el-pagination
          v-model:current-page="params.currentPage"
          v-model:page-size="params.pageSize"
          background
          layout="prev, pager, next"
          :total="filteredArticles.length"
        />
      </div>
    </el-col>

    <el-col :sm="6" :xs="24">
      <aside class="sidebar">
        <el-card class="side-card profile-card">
          <div class="profile-cover">
            <el-image :src="profile.cover" fit="cover" />
          </div>
          <div class="profile-info">
            <el-avatar :size="58" :src="profile.avatar">{{ profile.name }}</el-avatar>
            <h2>{{ profile.siteName }}</h2>
            <p>{{ profile.description }}</p>
          </div>
          <div class="site-stats">
            <div>
              <strong>{{ stats.articleCount }}</strong>
              <span>文章</span>
            </div>
            <div>
              <strong>{{ stats.categoryCount }}</strong>
              <span>分类</span>
            </div>
            <div>
              <strong>{{ stats.tagCount }}</strong>
              <span>标签</span>
            </div>
          </div>
        </el-card>

        <el-card class="side-card">
          <template #header>
            <div class="side-title"><MdiBullhornOutline />公告</div>
          </template>
          <p class="side-text">欢迎来到我的博客。这里会持续整理前端学习、项目复盘和生活记录。</p>
        </el-card>

        <el-card class="side-card">
          <template #header>
            <div class="side-title"><FaRegularListAlt />分类</div>
          </template>
          <div class="category-list">
            <button
              v-for="category in categories"
              :key="category.name"
              type="button"
              @click="applyFilter({ category: category.name })"
            >
              <span>{{ category.name }}</span>
              <strong>{{ category.count }}</strong>
            </button>
          </div>
        </el-card>

        <el-affix :offset="72">
          <el-card class="side-card">
            <template #header>
              <div class="side-title"><MdiTagMultipleOutline />标签</div>
            </template>
            <div class="tag-cloud">
              <button v-for="tag in tags" :key="tag.name" type="button" @click="applyFilter({ tag: tag.name })">
                {{ tag.name }}
              </button>
            </div>
          </el-card>
        </el-affix>
      </aside>
    </el-col>
  </el-row>
</template>

<style lang="scss" scoped>
.filter-bar {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.6rem;
  margin-bottom: 1rem;
  color: var(--el-text-color-regular);
}

.article-card {
  margin-bottom: 1.1rem;
  overflow: hidden;
}

.article-item {
  display: grid;
  grid-template-columns: minmax(220px, 42%) 1fr;
  min-height: 16rem;
}

.article-cover {
  display: block;
  width: 100%;
  height: 100%;
  min-height: 16rem;
  overflow: hidden;
  border: 0;
  background: transparent;
  cursor: pointer;
}

.article-content {
  display: flex;
  flex-direction: column;
  justify-content: center;
  min-width: 0;
  padding: 1.35rem;
}

.article-title {
  border: 0;
  background: transparent;
  color: var(--el-text-color-primary);
  cursor: pointer;
  font-size: 1.55rem;
  font-weight: 800;
  line-height: 1.35;
  text-align: left;
}

.article-title:hover {
  color: var(--el-color-primary);
}

.article-meta,
.article-footer,
.tag-list,
.count-list {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.55rem 0.8rem;
}

.article-meta {
  margin-top: 0.85rem;
  color: var(--el-text-color-secondary);
  font-size: 0.86rem;
}

.article-meta span,
.article-meta button,
.tag-list button,
.count-list span {
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
}

.article-meta button,
.tag-list button,
.category-list button,
.tag-cloud button {
  border: 0;
  background: transparent;
  color: inherit;
  cursor: pointer;
}

.article-desc {
  margin: 1rem 0 1.2rem;
  color: var(--el-text-color-regular);
  font-size: 1rem;
  line-height: 1.8;
}

.article-footer {
  justify-content: space-between;
}

.tag-list button,
.tag-cloud button {
  border-radius: 6px;
  background: var(--el-fill-color-light);
  padding: 0.3rem 0.55rem;
  color: var(--el-text-color-regular);
  font-size: 0.86rem;
}

.count-list {
  color: var(--el-text-color-secondary);
  font-size: 0.9rem;
}

.pagination {
  display: flex;
  justify-content: center;
  margin: 2rem 0;
}

.sidebar {
  display: flex;
  flex-direction: column;
  gap: 1.1rem;
}

.side-card {
  overflow: hidden;
}

.profile-cover {
  height: 9rem;
  overflow: hidden;
}

.profile-cover .el-image {
  width: 100%;
  height: 100%;
}

.profile-info {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 1rem 1rem 0.8rem;
  text-align: center;
}

.profile-info h2 {
  margin-top: 0.65rem;
  font-size: 1.1rem;
}

.profile-info p,
.side-text {
  margin-top: 0.45rem;
  color: var(--el-text-color-regular);
  line-height: 1.7;
}

.site-stats {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  border-top: 1px solid var(--el-border-color-lighter);
}

.site-stats div {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.25rem;
  padding: 0.85rem 0;
}

.site-stats span {
  color: var(--el-text-color-secondary);
  font-size: 0.85rem;
}

.side-title {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  font-size: 1rem;
  font-weight: 700;
}

.side-title svg {
  width: 1.15rem;
  height: 1.15rem;
}

.side-text,
.category-list,
.tag-cloud {
  padding: 1rem;
}

.category-list {
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
}

.category-list button {
  display: flex;
  justify-content: space-between;
  width: 100%;
  color: var(--el-text-color-regular);
}

.tag-cloud {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

@media (max-width: 768px) {
  .article-item {
    grid-template-columns: 1fr;
  }

  .article-cover {
    height: 12rem;
    min-height: 12rem;
  }

  .article-title {
    font-size: 1.3rem;
  }

  .sidebar {
    margin-top: 1.2rem;
  }
}
</style>
