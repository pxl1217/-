<script setup>
import { computed, reactive, ref } from "vue";

import { talks } from "@/data/blog.js";

const params = reactive({
  currentPage: 1,
  pageSize: 3,
});

const visibleTalks = computed(() => talks.slice(0, params.currentPage * params.pageSize));
const hasMore = computed(() => visibleTalks.value.length < talks.length);
const previewList = ref([]);

const loadMore = () => {
  if (hasMore.value) {
    params.currentPage += 1;
  }
};

const openPreview = (images) => {
  previewList.value = images;
};
</script>

<template>
  <el-card class="talk-panel">
    <div class="talk-list">
      <article v-for="talk in visibleTalks" :key="talk.id" class="talk-item">
        <el-avatar :size="54">{{ talk.nickName }}</el-avatar>
        <div class="talk-body">
          <div class="talk-header">
            <strong>{{ talk.nickName }}</strong>
            <span>{{ talk.createTime }}</span>
          </div>
          <p>{{ talk.content }}</p>
          <div v-if="talk.imageList.length" :class="['image-grid', talk.imageList.length === 1 ? 'single' : '']">
            <button
              v-for="image in talk.imageList"
              :key="image"
              type="button"
              @click="openPreview(talk.imageList)"
            >
              <el-image :src="image" fit="cover" />
            </button>
          </div>
        </div>
      </article>
    </div>

    <div class="load-more">
      <el-button v-if="hasMore" type="primary" plain @click="loadMore">加载更多</el-button>
      <span v-else>已经到底了</span>
    </div>
  </el-card>

  <el-image-viewer v-if="previewList.length" :url-list="previewList" @close="previewList = []" />
</template>

<style scoped>
.talk-panel {
  overflow: hidden;
}

.talk-list {
  padding: 1.4rem;
}

.talk-item {
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 1rem;
  padding: 1.2rem 0;
  border-bottom: 1px solid var(--el-border-color-lighter);
}

.talk-item:first-child {
  padding-top: 0;
}

.talk-item:last-child {
  border-bottom: 0;
}

.talk-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
}

.talk-header span {
  color: var(--el-text-color-secondary);
  font-size: 0.86rem;
}

.talk-body p {
  margin: 0.65rem 0 0.85rem;
  color: var(--el-text-color-regular);
  line-height: 1.8;
}

.image-grid {
  display: grid;
  grid-template-columns: repeat(3, 100px);
  gap: 0.35rem;
}

.image-grid.single {
  grid-template-columns: 260px;
}

.image-grid button {
  width: 100px;
  height: 100px;
  overflow: hidden;
  border: 0;
  border-radius: 6px;
  background: transparent;
  cursor: pointer;
}

.image-grid.single button {
  width: 260px;
  height: 180px;
}

.image-grid .el-image {
  width: 100%;
  height: 100%;
}

.load-more {
  display: flex;
  justify-content: center;
  padding: 1rem 1.4rem 1.4rem;
  color: var(--el-text-color-secondary);
}

@media (max-width: 640px) {
  .talk-item {
    grid-template-columns: 1fr;
  }

  .image-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  .image-grid button {
    width: 100%;
    aspect-ratio: 1;
    height: auto;
  }
}
</style>
