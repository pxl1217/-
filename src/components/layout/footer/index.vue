<script setup>
import { computed } from "vue";

import { profile } from "@/data/blog.js";

const currentYear = computed(() => new Date().getFullYear());
</script>

<template>
  <footer class="footer-container">
    <div class="footer-inner">
      <strong>{{ profile.siteName }}</strong>
      <span>© {{ currentYear }} {{ profile.name }}. 记录、复盘、继续向前。</span>
    </div>
  </footer>
</template>

<style lang="scss" scoped>
.footer-inner {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  height: 100%;
  gap: 0.4rem;
  color: var(--el-text-color-regular);
  font-size: 0.95rem;
}
</style>
