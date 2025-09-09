import { createRouter, createWebHistory } from 'vue-router'
import WorkFlowPage from '@/views/WorkFlowPage.vue'
// 微前端子应用路由
const microRoutes = [
  {
    // 👇 非严格匹配，/work-flow/* 都指向 WorkFlowPage 页面
    path: '/work-flow/:page*',
    name: 'work-flow',
    component: WorkFlowPage,
  },
]

const routes = []

const router = createRouter({
  history: createWebHistory('/'),
  routes: [...microRoutes, ...routes],
})

export default router
