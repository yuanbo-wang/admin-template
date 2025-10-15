import type { RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'index',
    meta: { title: '首页', auth: true },
    component: () => import('@/views/home/index.vue'),
    children: []
  }
]

export default routes
