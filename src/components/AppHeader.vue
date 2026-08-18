<template>
  <header class="header">
    <!-- Logo -->
      <Title size="middle" weight="700">🌴 Lucas</Title>

    <!-- 导航 -->
    <nav class="nav">
      <Button
        type="primary"
        @click="goTo('/')"
      >
        首页
      </Button>

      <Button
        type="primary"
        @click="goTo('/about')"
      >
        关于我
      </Button>

      <Button
        type="primary"
        @click="goTo('/projects')"
      >
        项目
      </Button>

      <Button
        type="primary"
        @click="goTo('/blog')"
      >
        博客
      </Button>
    </nav>
  </header>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
import { Button, Title } from 'animal-island-vue'

const router = useRouter()

const goTo = (path: string) => {
  router.push(path)
}
</script>

<style scoped>
.header {
  width: 100%;
  padding: 16px 24px;
  box-sizing: border-box;

  display: flex;
  align-items: center;
  justify-content: space-between;
}


.nav {
  display: flex;
  align-items: center;
  gap: 10px;
}
</style>