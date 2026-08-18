<template>
  <Cursor>
    <Card pattern="brown">
      <!-- 全站固定骨架：导航、当前路由页面、页脚。不要在这里写首页业务内容。 -->
      <div class="layout">
        <AppHeader />

        <main class="main">
          <RouterView />
        </main>

        <AppFooter />
      </div>
    </Card>
  </Cursor>
</template>

<script setup lang="ts">
import { RouterView } from "vue-router";
import AppHeader from "@/components/AppHeader.vue";
import AppFooter from "@/components/AppFooter.vue";
import { Card } from "animal-island-vue";
</script>

<style scoped>
.layout {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.main {
  flex: 1;
}
</style>
