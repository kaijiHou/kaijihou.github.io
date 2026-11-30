import { createRouter, createWebHashHistory } from 'vue-router'
import Novels from '../views/Novels.vue'

const routes = [
  { path: '/', name: 'home', component: { template: '<div></div>' } },
  { path: '/novels', name: 'novels', component: Novels },
  { path: '/my-projects', name: 'my-projects', component: () => import('../views/MyProjects.vue') },
  { path: '/my-projects/hscode', name: 'hscode', component: () => import('../views/Hscode.vue') },
  { path: '/my-projects/desktop-assistant', name: 'desktop-assistant', component: () => import('../views/DesktopAssistant.vue'), meta: { contentId: 'desktop-assistant-main' } },
  { path: '/hscode', redirect: to => ({ path: '/my-projects/hscode', query: to.query }) },
]

const router = createRouter({
  history: createWebHashHistory(),
  routes,
})

export default router
