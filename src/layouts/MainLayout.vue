<template>
  <Cursor>
    <Card pattern="brown">
      <!-- 全站固定骨架：导航、当前路由页面、页脚。不要在这里写首页业务内容。 -->
      <div class="layout">
        <AppHeader />

        <main class="main">
          <RouterView />
        </main>
      </div>
    </Card>
  </Cursor>
</template>

<script setup lang="ts">
import { RouterView } from "vue-router";
import AppHeader from "@/components/AppHeader.vue";
import { Card, Cursor } from "animal-island-vue";
</script>

<style scoped>
.layout {
  height: 100vh;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.main {
  flex: 1;
  overflow-y: auto;
  /* 隐藏滚动条 - Firefox */
  scrollbar-width: none;
  /* 隐藏滚动条 - IE/Edge */
  -ms-overflow-style: none;
}

/* 隐藏滚动条 - Chrome/Safari/Edge */
.main::-webkit-scrollbar {
  display: none;
}
</style>
