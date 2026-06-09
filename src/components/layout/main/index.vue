<script setup>
import { computed } from "vue";
import { useRoute } from "vue-router";

import PageHeader from "@/components/page-header/index.vue";

const route = useRoute();
const widePaths = ["/home", "/article"];

const contentClass = computed(() => [
  widePaths.includes(route.path) ? "max-w-[1280px]" : "max-w-[960px]",
  "mx-auto",
  "md:px-[40px]",
  "md:pt-[60px]",
  "px-[12px]",
  "pt-[40px]",
  "pb-[60px]",
]);
</script>

<template>
  <main class="main-container">
    <PageHeader />
    <div :class="contentClass">
      <router-view />
    </div>
  </main>
</template>
