import { createRouter, createWebHistory } from 'vue-router'
import PolicyListView from '../views/PolicyListView.vue'

const routes = [
  { path: '/', name: 'PolicyList', component: PolicyListView },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
