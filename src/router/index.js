import { createRouter, createWebHashHistory } from 'vue-router'
import Novels from '../views/Novels.vue'

const routes = [
  { path: '/', name: 'home', component: { template: '<div></div>' } },
  { path: '/novels', name: 'novels', component: Novels },
  { path: '/hscode', name: 'hscode', component: () => import('../views/Hscode.vue') },
]

const router = createRouter({
  history: createWebHashHistory(),
  routes,
})

export default router
