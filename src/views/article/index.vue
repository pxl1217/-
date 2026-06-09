<script setup>
import { computed, onMounted, watch } from "vue";
import { useRoute, useRouter } from "vue-router";
import { storeToRefs } from "pinia";
import { MdCatalog, MdPreview } from "md-editor-v3";
import "md-editor-v3/lib/preview.css";

import { articleStore, configStore } from "@/store/index.js";
import { articles, getArticleById, profile } from "@/data/blog.js";

const route = useRoute();
const router = useRouter();
const store = articleStore();
const { getIsDark } = storeToRefs(configStore());

const editorId = "article-preview";
const scrollElement = document.body;

const article = computed(() => getArticleById(route.query.id) || articles[0]);
const currentIndex = computed(() => articles.findIndex((item) => item.id === article.value.id));
const previousArticle = computed(() => articles[currentIndex.value - 1] || null);
const nextArticle = computed(() => articles[currentIndex.value + 1] || null);

const syncArticle = () => {
  if (article.value) {
    store.setArticle(article.value);
  }
};

const gotoArticle = (id) => {
  router.push({ path: "/article", query: { id } });
};

watch(() => route.query.id, syncArticle, { immediate: true });

onMounted(syncArticle);
</script>

<template>
  <el-row :gutter="20">
    <el-col :sm="18" :xs="24">
      <el-card class="article-panel">
        <MdPreview
          :editor-id="editorId"
          :model-value="article.content"
          :theme="getIsDark ? 'dark' : 'light'"
          class="article-markdown"
        />

        <section class="copyright-info">
          <div class="info-row">
            <span>文章作者</span>
            <strong>{{ profile.name }}</strong>
          </div>
          <div class="info-row">
            <span>文章类型</span>
            <strong>原创</strong>
          </div>
          <div class="info-row">
            <span>本文链接</span>
            <strong>{{ `${location.origin}${location.pathname}#/article?id=${article.id}` }}</strong>
          </div>
          <div class="info-row">
            <span>版权声明</span>
            <strong>本文版权归 {{ profile.siteName }} 所有，转载请注明出处。</strong>
          </div>
        </section>

        <nav class="article-nav">
          <button :disabled="!previousArticle" type="button" @click="previousArticle && gotoArticle(previousArticle.id)">
            <span>上一篇</span>
            <strong>{{ previousArticle?.title || "没有了" }}</strong>
          </button>
          <button :disabled="!nextArticle" type="button" @click="nextArticle && gotoArticle(nextArticle.id)">
            <span>下一篇</span>
            <strong>{{ nextArticle?.title || "没有了" }}</strong>
          </button>
        </nav>
      </el-card>
    </el-col>

    <el-col :sm="6" :xs="24">
      <el-affix :offset="72">
        <el-card class="catalog-card">
          <template #header>
            <strong>文章目录</strong>
          </template>
          <MdCatalog :editor-id="editorId" :scroll-element="scrollElement" :scroll-element-offset-top="80" />
        </el-card>
      </el-affix>
    </el-col>
  </el-row>
</template>

<style scoped>
.article-panel {
  overflow: hidden;
}

.article-markdown {
  padding: 1.5rem;
}

.copyright-info {
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
  margin: 0 1.5rem 1.5rem;
  padding: 1rem;
  border: 1px solid var(--el-border-color);
  border-radius: 8px;
  background: var(--el-fill-color-lighter);
}

.info-row {
  display: grid;
  grid-template-columns: 5rem 1fr;
  gap: 0.75rem;
  color: var(--el-text-color-regular);
  line-height: 1.6;
}

.info-row span {
  color: var(--el-text-color-secondary);
}

.info-row strong {
  min-width: 0;
  overflow-wrap: anywhere;
  font-weight: 500;
}

.article-nav {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.8rem;
  padding: 0 1.5rem 1.5rem;
}

.article-nav button {
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
  min-height: 5rem;
  padding: 0.85rem;
  border: 1px solid var(--el-border-color);
  border-radius: 8px;
  background: var(--el-bg-color);
  color: var(--el-text-color-primary);
  cursor: pointer;
  text-align: left;
}

.article-nav button:disabled {
  cursor: not-allowed;
  opacity: 0.55;
}

.article-nav span {
  color: var(--el-text-color-secondary);
  font-size: 0.86rem;
}

.catalog-card {
  overflow: hidden;
}

.catalog-card :deep(.el-card__body) {
  max-height: 60vh;
  overflow: auto;
  padding: 1rem !important;
}

@media (max-width: 768px) {
  .article-markdown {
    padding: 1rem;
  }

  .article-nav {
    grid-template-columns: 1fr;
  }
}
</style>
