import { createRouter, createWebHashHistory } from 'vue-router'
import Novels from '../views/Novels.vue'

const routes = [
  { path: '/', name: 'home', component: { template: '<div></div>' } },
  { path: '/novels', name: 'novels', component: Novels },
  { path: '/my-projects', name: 'my-projects', component: () => import('../views/MyProjects.vue') },
  { path: '/my-projects/hscode', name: 'hscode', component: () => import('../views/Hscode.vue') },
  { path: '/hscode', redirect: to => ({ path: '/my-projects/hscode', query: to.query }) },
]

const router = createRouter({
  history: createWebHashHistory(),
  routes,
})

export default router
