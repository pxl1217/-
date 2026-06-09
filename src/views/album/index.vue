<script setup>
import { albums } from "@/data/blog.js";
</script>

<template>
  <div class="album-grid">
    <el-card v-for="album in albums" :key="album.id" class="album-card" shadow="hover">
      <div class="album-cover">
        <el-image :src="album.cover" :alt="album.title" fit="cover" />
      </div>
      <div class="album-content">
        <div>
          <h2>{{ album.title }}</h2>
          <p>{{ album.desc }}</p>
        </div>
        <el-tag type="info">{{ album.count }} 张</el-tag>
      </div>
    </el-card>
  </div>
</template>

<style lang="scss" scoped>
.album-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 1.2rem;
}

.album-card {
  overflow: hidden;
}

.album-cover {
  height: 190px;
  overflow: hidden;
}

.album-cover .el-image {
  width: 100%;
  height: 100%;
  transition: transform 0.35s ease;
}

.album-card:hover .album-cover .el-image {
  transform: scale(1.05);
}

.album-content {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 1rem;
  padding: 1rem;
}

.album-content h2 {
  margin: 0 0 0.45rem;
  font-size: 1.15rem;
}

.album-content p {
  color: var(--el-text-color-regular);
  line-height: 1.7;
}
</style>
