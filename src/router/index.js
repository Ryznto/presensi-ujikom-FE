import { createRouter, createWebHistory } from 'vue-router'
import LoginPage from '../pages/login/LoginPage.vue'
import HomePage from '../pages/home/HomePage.vue'
import SelfiePage from '../pages/selfie/SelfiePage.vue'

const routes = [
  {
    path: '/login',
    name: 'login',
    component: LoginPage,
  },

  {
    path: '/home',
    name: 'home',
    component: HomePage,
  },

  {
    path: '/selfie',
    name: 'selfie',
    component: SelfiePage,
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
