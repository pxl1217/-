<script setup>
import { computed, defineAsyncComponent } from "vue";
import { useRoute, useRouter } from "vue-router";
import { storeToRefs } from "pinia";

import MdiAbjadHebrew from "~icons/mdi/abjad-hebrew";
import { configStore } from "@/store/index.js";
import { profile } from "@/data/blog.js";

const route = useRoute();
const router = useRouter();
const config = configStore();
const { getIsDark } = storeToRefs(config);

const menuList = [
  {
    title: "首页",
    icon: defineAsyncComponent(() => import("~icons/mdi/home")),
    path: "/home",
  },
  {
    title: "分类",
    icon: defineAsyncComponent(() => import("~icons/mdi/shape-outline")),
    path: "/category",
  },
  {
    title: "说说",
    icon: defineAsyncComponent(() => import("~icons/mdi/chat-outline")),
    path: "/talk",
  },
  {
    title: "相册",
    icon: defineAsyncComponent(() => import("~icons/mdi/image-album")),
    path: "/album",
  },
  {
    title: "留言",
    icon: defineAsyncComponent(() => import("~icons/mdi/message-text")),
    path: "/message",
  },
  {
    title: "联系",
    icon: defineAsyncComponent(() => import("~icons/mdi/account-box")),
    path: "/contact",
  },
];

const activePath = computed(() => route.path);

const handleSelect = (path) => {
  if (path && path !== route.path) {
    router.push(path);
  }
};
</script>

<template>
  <header class="header-container backdrop-blur">
    <button class="brand" type="button" @click="handleSelect('/home')">
      <MdiAbjadHebrew class="logo" />
      <span>{{ profile.siteName }}</span>
    </button>

    <div class="right">
      <el-menu
        :default-active="activePath"
        :ellipsis="false"
        mode="horizontal"
        @select="handleSelect"
      >
        <el-menu-item v-for="menu in menuList" :key="menu.path" :index="menu.path">
          <component :is="menu.icon" class="menu-icon" />
          <span>{{ menu.title }}</span>
        </el-menu-item>
      </el-menu>

      <el-avatar :size="34" :src="profile.avatar">{{ profile.name }}</el-avatar>
      <el-switch
        :model-value="getIsDark"
        class="theme-switch"
        style="--el-switch-on-color: #2f855a; --el-switch-off-color: #64748b"
        @change="config.setToggleDark()"
      />
    </div>
  </header>
</template>

<style lang="scss" scoped>
.header-container {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  background: rgba(255, 255, 255, 0.5);
}

.brand {
  display: inline-flex;
  align-items: center;
  flex: 0 0 auto;
  gap: 0.5rem;
  border: 0;
  background: transparent;
  color: var(--el-text-color-primary);
  cursor: pointer;
  font-size: 1rem;
  font-weight: 700;
  white-space: nowrap;
}

.logo {
  width: 2.4rem;
  height: 2.4rem;
  transition: transform 0.35s ease;
}

.brand:hover .logo {
  transform: rotate(180deg);
}

.right {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  min-width: 0;
  gap: 0.75rem;
}

.menu-icon {
  width: 1.1rem;
  height: 1.1rem;
  margin-right: 0.25rem;
}

.theme-switch {
  flex: 0 0 auto;
}

@media (max-width: 860px) {
  .header-container {
    padding-right: 0.75rem;
  }

  .brand span {
    display: none;
  }

  .right {
    overflow-x: auto;
  }
}
</style>
