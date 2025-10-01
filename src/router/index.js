import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/layout',
      component: () => import('@/views/layout/layoutIndex.vue')
    },
    {
      path: '/',
      component: () => import('@/views/main/mainIndex.vue'),
      redirect: '/main/story', // 修改为相对于 /main 的路径
      children: [
        {
          path: '/main/story', // 去掉前导斜杠
          component: () => import('@/views/story/storyIndex.vue')
        },
        {
          path: '/main/storyline', // 同上
          component: () => import('@/views/storyline/lineIndex.vue'),
        },
        {
          path: '/main/write', // 同上
          component: () => import('@/views/write/writeIndex.vue')
        },
        {
          path: '/main/end', // 同上
          component: () => import('@/views/end/endIndex.vue')
        }
      ]
    },
    {
      path: '/main/storyline/line', // 同上
      component: () => import('@/views/gotopage/goToNextPage.vue'),
    }
  ]
})

export default router
