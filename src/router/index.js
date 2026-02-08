import { createRouter, createWebHistory } from "vue-router";
import LoginPage from "../pages/login/LoginPage.vue";
import HomePage from "../pages/home/HomePage.vue";
import SelfiePage from "../pages/selfie/SelfiePage.vue";
import LeavePage from "../pages/leave/LeavePage.vue";
import ProfilePage from "../pages/profile/ProfilePage.vue";
import HistoryPage from "../pages/riwayat/HistoryPage.vue";


const routes = [
  {
    path: "/",
    redirect: "/login",
  },

  {
    path: "/login",
    name: "login",
    component: LoginPage,
  },

  {
    path: "/home",
    name: "home",
    component: HomePage,
  },

  {
    path: "/selfie",
    name: "selfie",
    component: SelfiePage,
  },
  {
    path: "/leave",
    name: "leave",
    component: LeavePage,
  },
  {
    path: "/profile",
    name: "profile",
    component: ProfilePage,
  },
  {
    path: "/history",
    name: "history",
    component: HistoryPage,
  },

];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
