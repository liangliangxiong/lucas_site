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
    {
      // 关于我
      path: '/about',
      name: 'about',
      component: () => import('@/views/About.vue'),
    },
    {
      // 项目列表页
      path: '/projects',
      name: 'projects',
      component: () => import('@/views/Projects.vue'),
    },
    {
      // 项目详情页：根据路由参数 slug 匹配对应项目
      path: '/projects/:slug',
      name: 'project-detail',
      component: () => import('@/views/ProjectDetail.vue'),
    },
    {
      // 博客列表页
      path: '/blog',
      name: 'blog',
      component: () => import('@/views/Blog.vue'),
    },
    {
      // 博客详情页：根据路由参数 slug 匹配对应文章
      path: '/blog/:slug',
      name: 'blog-detail',
      component: () => import('@/views/BlogDetail.vue'),
    },
    {
      // 404 页面：匹配所有未命中的路径，放在最后
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      component: () => import('@/views/NotFound.vue'),
    },
  ],
})

export default router
