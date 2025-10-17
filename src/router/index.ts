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

// 

/**
 * 路由钩子相关代码   可以在这里写  以后需要再加上
 * 
 * token校验
 * 权限校验
 * 页面title设置
 * 页面loading效果
 * 
 * 
 * 
 */



// router.beforeEach(async (to: RouteLocationNormalized, from: RouteLocationNormalized, next: NavigationGuardNext) => {
//     document.title = (to.meta.title as string) || 'vue3+ts+vite后台管理模板'
//     next()
// })

export default router
