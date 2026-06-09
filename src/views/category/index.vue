<script setup>
import { useRouter } from "vue-router";

import { categories, tags } from "@/data/blog.js";

import FaRegularCalendar from "~icons/fa-regular/calendar";
import FaRegularEye from "~icons/fa-regular/eye";
import MdiArrowRight from "~icons/mdi/arrow-right";

const router = useRouter();

const gotoArticle = (id) => {
  router.push({ path: "/article", query: { id } });
};

const gotoHomeByCategory = (category) => {
  router.push({ path: "/home", query: { category } });
};

const gotoHomeByTag = (tag) => {
  router.push({ path: "/home", query: { tag } });
};
</script>

<template>
  <div class="category-page">
    <section class="summary-band">
      <div>
        <strong>{{ categories.length }}</strong>
        <span>分类</span>
      </div>
      <div>
        <strong>{{ tags.length }}</strong>
        <span>标签</span>
      </div>
      <div>
        <strong>{{ categories.reduce((sum, category) => sum + category.count, 0) }}</strong>
        <span>文章</span>
      </div>
    </section>

    <section class="tag-section">
      <h2>标签索引</h2>
      <div class="tag-list">
        <button v-for="tag in tags" :key="tag.name" type="button" @click="gotoHomeByTag(tag.name)">
          {{ tag.name }}
          <span>{{ tag.count }}</span>
        </button>
      </div>
    </section>

    <section class="category-list">
      <el-card v-for="category in categories" :key="category.name" class="category-card" shadow="hover">
        <div class="category-header">
          <div>
            <h2>{{ category.name }}</h2>
            <p>共 {{ category.count }} 篇文章</p>
          </div>
          <el-button type="primary" text @click="gotoHomeByCategory(category.name)">
            查看全部
            <MdiArrowRight class="button-icon" />
          </el-button>
        </div>

        <div class="article-list">
          <button
            v-for="article in category.articles"
            :key="article.id"
            class="article-row"
            type="button"
            @click="gotoArticle(article.id)"
          >
            <span class="article-title">{{ article.title }}</span>
            <span class="article-desc">{{ article.desc }}</span>
            <span class="article-meta">
              <span><FaRegularCalendar />{{ article.createTime }}</span>
              <span><FaRegularEye />{{ article.views }}</span>
            </span>
          </button>
        </div>
      </el-card>
    </section>
  </div>
</template>

<style lang="scss" scoped>
.category-page {
  display: flex;
  flex-direction: column;
  gap: 1.2rem;
}

.summary-band {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1px;
  overflow: hidden;
  border: 1px solid var(--el-border-color-lighter);
  border-radius: 8px;
  background: var(--el-border-color-lighter);
}

.summary-band div {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.35rem;
  padding: 1.2rem;
  background: var(--el-bg-color);
}

.summary-band strong {
  font-size: 1.8rem;
}

.summary-band span {
  color: var(--el-text-color-secondary);
}

.tag-section {
  padding: 1.2rem;
  border-radius: 8px;
  background: var(--el-bg-color);
}

.tag-section h2 {
  margin-bottom: 0.9rem;
  font-size: 1.15rem;
}

.tag-list {
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
}

.tag-list button {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  border: 0;
  border-radius: 6px;
  background: var(--el-fill-color-light);
  padding: 0.42rem 0.7rem;
  color: var(--el-text-color-regular);
  cursor: pointer;
}

.tag-list span {
  color: var(--el-text-color-secondary);
  font-size: 0.85rem;
}

.category-list {
  display: flex;
  flex-direction: column;
  gap: 1.2rem;
}

.category-card {
  overflow: hidden;
}

.category-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  padding: 1.2rem;
  border-bottom: 1px solid var(--el-border-color-lighter);
}

.category-header h2 {
  margin: 0;
  font-size: 1.25rem;
}

.category-header p {
  margin-top: 0.35rem;
  color: var(--el-text-color-secondary);
}

.button-icon {
  width: 1rem;
  height: 1rem;
  margin-left: 0.25rem;
}

.article-list {
  display: flex;
  flex-direction: column;
}

.article-row {
  display: grid;
  grid-template-columns: minmax(160px, 0.9fr) minmax(220px, 1.3fr) auto;
  align-items: center;
  gap: 1rem;
  width: 100%;
  padding: 1rem 1.2rem;
  border: 0;
  border-bottom: 1px solid var(--el-border-color-lighter);
  background: transparent;
  color: var(--el-text-color-primary);
  cursor: pointer;
  text-align: left;
}

.article-row:last-child {
  border-bottom: 0;
}

.article-row:hover {
  background: var(--el-fill-color-lighter);
}

.article-title {
  font-weight: 700;
}

.article-desc {
  overflow: hidden;
  color: var(--el-text-color-regular);
  text-overflow: ellipsis;
  white-space: nowrap;
}

.article-meta,
.article-meta span {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
}

.article-meta {
  color: var(--el-text-color-secondary);
  font-size: 0.86rem;
}

@media (max-width: 768px) {
  .article-row {
    grid-template-columns: 1fr;
    gap: 0.45rem;
  }

  .article-meta {
    justify-content: flex-start;
  }
}
</style>
