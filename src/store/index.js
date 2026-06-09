import { defineStore } from "pinia";
import { useDark, useToggle } from "@vueuse/core";

import { profile } from "@/data/blog.js";

const isDark = useDark();
const toggleDark = useToggle(isDark);

export const configStore = defineStore("config", {
  persist: {
    enabled: true,
    strategies: [
      {
        key: "configState",
        storage: localStorage,
      },
    ],
  },
  state: () => ({
    isDark: isDark.value,
  }),
  getters: {
    getIsDark() {
      return this.isDark;
    },
  },
  actions: {
    setToggleDark() {
      toggleDark();
      this.isDark = isDark.value;
    },
  },
});

export const articleStore = defineStore("article", {
  state: () => ({
    article: {
      id: "",
      title: "",
      desc: "",
      cover: profile.cover,
      createTime: "",
      updateTime: "",
      likes: 0,
      views: 0,
      category: "",
      tags: [],
    },
  }),
  getters: {
    getArticle() {
      return this.article;
    },
  },
  actions: {
    setArticle(value) {
      Object.assign(this.article, value);
    },
  },
});
