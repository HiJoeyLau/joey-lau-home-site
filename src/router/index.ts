/**
 * 文件名：index.ts
 * 所属模块：路由
 * 作用：定义空间首页、房间详情、关于、经历、联系五个页面路由，并在切换后更新标题与滚动位置。
 */
import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'
import SpaceGalleryView from '@/views/SpaceGalleryView.vue'

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'space-home',
    component: SpaceGalleryView,
    meta: { title: 'Joey Lau · 空间' }
  },
  {
    path: '/space/:id',
    name: 'room',
    component: () => import('@/views/RoomDetailView.vue'),
    meta: { title: 'Joey Lau · 空间' }
  },
  {
    path: '/about',
    name: 'about',
    component: () => import('@/views/AboutView.vue'),
    meta: { title: 'Joey Lau · 关于' }
  },
  {
    path: '/journey',
    name: 'journey',
    component: () => import('@/views/JourneyTimelineView.vue'),
    meta: { title: 'Joey Lau · 经历' }
  },
  {
    path: '/contact',
    name: 'contact',
    component: () => import('@/views/ContactFormView.vue'),
    meta: { title: 'Joey Lau · 联系' }
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: '/'
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 }
  }
})

router.afterEach((to) => {
  document.title = (to.meta.title as string | undefined) ?? 'Joey Lau'
})

export default router
