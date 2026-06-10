<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from "vue";
import { useRoute } from "vue-router";
import { storeToRefs } from "pinia";

import MdiChevronDoubleDown from "~icons/mdi/chevron-double-down";
import FaRegularListAlt from "~icons/fa-regular/list-alt";
import FaRegularBookmark from "~icons/fa-regular/bookmark";
import FaRegularThumbsUp from "~icons/fa-regular/thumbs-up";
import FaRegularEye from "~icons/fa-regular/eye";
import FaRegularCalendar from "~icons/fa-regular/calendar";
import FaRegularClock from "~icons/fa-regular/clock";

import { articleStore } from "@/store/index.js";
import { profile } from "@/data/blog.js";
import { debounce } from "@/utils/tool";

const route = useRoute();
const { getArticle } = storeToRefs(articleStore());
const showScrollBottom = ref(true);

const pageDescriptions = {
  Category: "按主题梳理文章，快速找到同一方向的记录。",
  Talk: "一些短句、近况和灵感碎片。",
  Album: "把生活里的画面分门别类地收起来。",
  Message: "留下想说的话，也欢迎交换想法。",
  Contact: "找到我，或者看看我正在关注什么。",
};

const currentMeta = computed(() => ({
  title: route.meta.title || route.name,
  desc: pageDescriptions[route.name] || profile.description,
}));

const scrollToContent = () => {
  const homeElement = document.querySelector("#home");
  if (!homeElement) return;

  document.body.scrollTo({
    top: homeElement.clientHeight,
    behavior: "smooth",
  });
};

const handleScroll = debounce(() => {
  showScrollBottom.value = document.body.scrollTop < 100;
}, 100);

onMounted(() => {
  document.body.addEventListener("scroll", handleScroll);
});

onBeforeUnmount(() => {
  document.body.removeEventListener("scroll", handleScroll);
});
</script>

<template>
  <section class="page-header">
    <div v-if="route.path === '/home'" id="home" class="hero hero-home">
      <el-image :src="profile.cover" class="banner" fit="cover" />
      <div class="mask"></div>
      <div class="content">
        <h1>{{ profile.siteName }}</h1>
        <p>{{ profile.slogan }}</p>
      </div>
      <button v-if="showScrollBottom" class="scroll-bottom" type="button" @click="scrollToContent">
        <MdiChevronDoubleDown class="scroll-icon" />
      </button>
    </div>

    <div v-else-if="route.path === '/article'" class="hero hero-article">
      <el-image :src="getArticle.cover || profile.cover" class="banner" fit="cover" />
      <div class="mask"></div>
      <div class="content article-content">
        <h1>{{ getArticle.title || "文章详情" }}</h1>
        <div v-if="getArticle.id" class="article-meta">
          <span><FaRegularCalendar />发表于 {{ getArticle.createTime }}</span>
          <span><FaRegularClock />更新于 {{ getArticle.updateTime }}</span>
          <span><FaRegularListAlt />{{ getArticle.category }}</span>
          <span><FaRegularBookmark />{{ getArticle.tags.join(", ") }}</span>
          <span><FaRegularThumbsUp />{{ getArticle.likes }}</span>
          <span><FaRegularEye />{{ getArticle.views }}</span>
        </div>
      </div>
    </div>

    <div v-else class="hero hero-other">
      <el-image :src="profile.cover" class="banner" fit="cover" />
      <div class="mask"></div>
      <div class="content">
        <h1>{{ currentMeta.title }}</h1>
        <p>{{ currentMeta.desc }}</p>
      </div>
    </div>
  </section>
</template>

<style lang="scss" scoped>
.page-header {
  width: 100%;
}

.hero {
  position: relative;
  width: 100%;
  overflow: hidden;
}

.hero-home {
  height: 100vh;
}

.hero-article {
  height: 24rem;
}

.hero-other {
  height: 18rem;
}

.banner {
  width: 100%;
  height: 100%;
}

.mask {
  position: absolute;
  inset: 0;
  z-index: 1;
  background: rgba(15, 23, 42, 0.38);
}

.content {
  position: absolute;
  top: 50%;
  left: 50%;
  z-index: 2;
  width: min(760px, calc(100% - 2rem));
  color: #fff;
  text-align: center;
  transform: translate(-50%, -50%);
}

.content h1 {
  margin: 0;
  font-size: 2.4rem;
  font-weight: 800;
  line-height: 1.2;
}

.content p {
  margin-top: 0.85rem;
  font-size: 1.1rem;
  line-height: 1.8;
}

.article-meta {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 0.55rem 1rem;
  margin-top: 1rem;
  font-size: 0.9rem;
}

.article-meta span {
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
}

.scroll-bottom {
  position: absolute;
  bottom: 1rem;
  left: 50%;
  z-index: 2;
  display: grid;
  place-items: center;
  border: 0;
  background: transparent;
  color: #fff;
  cursor: pointer;
  transform: translateX(-50%);
}

.scroll-icon {
  width: 2rem;
  height: 2rem;
  animation: bounce 1.6s infinite;
}

@keyframes bounce {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(8px);
  }
}

@media (max-width: 640px) {
  .hero-home {
    height: 78vh;
  }

  .content h1 {
    font-size: 2rem;
  }

  .article-meta {
    font-size: 0.8rem;
  }
}
</style>
