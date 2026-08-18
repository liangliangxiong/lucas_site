import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  // 使用浏览器 History 路由；部署时服务器需要把未知路径回退到 index.html。
  history: createWebHistory(),

  routes: [
    {
      // 首页负责组合 Hero、About、Projects、Notes、Contact 等区块。
      path: '/',
      name: 'home',
      component: () => import('@/views/Home.vue'),
    },
    // 项目列表页：完成 Projects.vue 后取消注释。
    // { path: '/projects', name: 'projects', component: () => import('@/views/Projects.vue') },
    // 项目详情页：完成 ProjectDetail.vue 后取消注释。
    // { path: '/projects/:slug', name: 'project-detail', component: () => import('@/views/ProjectDetail.vue') },
    // 最后启用 404，避免开发阶段的未完成路由直接跳转错误页。
    // { path: '/:pathMatch(.*)*', name: 'not-found', component: () => import('@/views/NotFound.vue') },
  ],
})

export default router
