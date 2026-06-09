<script setup>
import { profile } from "@/data/blog.js";

import SimpleIconsWechat from "~icons/simple-icons/wechat";
import SimpleIconsQq from "~icons/simple-icons/qq";
import SimpleIconsGithub from "~icons/simple-icons/github";
import SimpleIconsBilibili from "~icons/simple-icons/bilibili";

const iconMap = {
  github: SimpleIconsGithub,
  bilibili: SimpleIconsBilibili,
  qq: SimpleIconsQq,
  wechat: SimpleIconsWechat,
};
</script>

<template>
  <div class="contact-page">
    <section class="intro">
      <el-avatar :size="86" :src="profile.avatar">{{ profile.name }}</el-avatar>
      <div>
        <h2>{{ profile.siteName }}</h2>
        <p>{{ profile.description }}</p>
      </div>
    </section>

    <section class="contact-grid">
      <el-card v-for="social in profile.socials" :key="social.name" class="contact-card" shadow="hover">
        <component :is="iconMap[social.icon]" class="contact-icon" />
        <div>
          <h3>{{ social.name }}</h3>
          <a v-if="social.value.startsWith('http')" :href="social.value" target="_blank" rel="noreferrer">
            {{ social.value }}
          </a>
          <span v-else>{{ social.value }}</span>
        </div>
      </el-card>
    </section>
  </div>
</template>

<style scoped>
.contact-page {
  display: flex;
  flex-direction: column;
  gap: 1.2rem;
}

.intro {
  display: flex;
  align-items: center;
  gap: 1.2rem;
  padding: 1.4rem;
  border-radius: 8px;
  background: var(--el-bg-color);
}

.intro h2 {
  margin-bottom: 0.45rem;
  font-size: 1.35rem;
}

.intro p {
  color: var(--el-text-color-regular);
  line-height: 1.8;
}

.contact-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(230px, 1fr));
  gap: 1rem;
}

.contact-card :deep(.el-card__body) {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem !important;
}

.contact-icon {
  flex: 0 0 auto;
  width: 2rem;
  height: 2rem;
}

.contact-card h3 {
  margin-bottom: 0.35rem;
  font-size: 1rem;
}

.contact-card a,
.contact-card span {
  color: var(--el-text-color-regular);
  overflow-wrap: anywhere;
}

.contact-card a:hover {
  color: var(--el-color-primary);
}
</style>
