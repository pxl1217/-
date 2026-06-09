<script setup>
import { reactive, ref } from "vue";
import { ElMessage } from "element-plus";

const form = reactive({
  nickname: "",
  content: "",
});

const messages = ref([
  {
    id: 1,
    nickname: "访客",
    content: "博客整理得越来越完整了，期待后续更多文章。",
    createTime: "2026-06-01 20:18:00",
  },
  {
    id: 2,
    nickname: "M",
    content: "留言功能目前是前端静态演示，后续可以接入后端或第三方评论系统。",
    createTime: "2026-06-09 11:30:00",
  },
]);

const submitMessage = () => {
  if (!form.nickname.trim() || !form.content.trim()) {
    ElMessage.warning("请先填写昵称和留言内容");
    return;
  }

  messages.value.unshift({
    id: Date.now(),
    nickname: form.nickname.trim(),
    content: form.content.trim(),
    createTime: new Date().toLocaleString("zh-CN", { hour12: false }),
  });
  form.nickname = "";
  form.content = "";
  ElMessage.success("留言已添加到当前页面");
};
</script>

<template>
  <div class="message-page">
    <el-card class="message-form">
      <div class="form-inner">
        <el-input v-model="form.nickname" maxlength="20" placeholder="昵称" show-word-limit />
        <el-input
          v-model="form.content"
          maxlength="200"
          placeholder="想说点什么"
          :rows="4"
          show-word-limit
          type="textarea"
        />
        <div class="form-actions">
          <el-button type="primary" @click="submitMessage">发布留言</el-button>
        </div>
      </div>
    </el-card>

    <el-card class="message-list">
      <article v-for="message in messages" :key="message.id" class="message-item">
        <el-avatar>{{ message.nickname.slice(0, 1) }}</el-avatar>
        <div>
          <div class="message-meta">
            <strong>{{ message.nickname }}</strong>
            <span>{{ message.createTime }}</span>
          </div>
          <p>{{ message.content }}</p>
        </div>
      </article>
    </el-card>
  </div>
</template>

<style scoped>
.message-page {
  display: flex;
  flex-direction: column;
  gap: 1.2rem;
}

.form-inner {
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: 1.2rem;
}

.form-actions {
  display: flex;
  justify-content: flex-end;
}

.message-list {
  overflow: hidden;
}

.message-item {
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 0.85rem;
  padding: 1rem 1.2rem;
  border-bottom: 1px solid var(--el-border-color-lighter);
}

.message-item:last-child {
  border-bottom: 0;
}

.message-meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
}

.message-meta span {
  color: var(--el-text-color-secondary);
  font-size: 0.86rem;
}

.message-item p {
  margin-top: 0.45rem;
  color: var(--el-text-color-regular);
  line-height: 1.8;
}
</style>
