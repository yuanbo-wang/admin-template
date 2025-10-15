import { createRouter, createWebHashHistory, type RouteLocationNormalized, type NavigationGuardNext } from 'vue-router'
import routes from './routes'
const isDev = process.env.NODE_ENV === 'development'
import axios from 'axios';
import { baseUrl } from '@/utils/baseConfig'

const router = createRouter({
  history: createWebHashHistory(),
  routes
})

// 获取url参数
function getQueryVariable(variable: string): string | null {
  const params = new URLSearchParams(window.location.search);
  return params.get(variable)
}

// router.beforeEach(async (to: RouteLocationNormalized, from: RouteLocationNormalized, next: NavigationGuardNext) => {
//     document.title = (to.meta.title as string) || 'vue3+ts+vite后台管理模板'
//     next()
// })

export default router
