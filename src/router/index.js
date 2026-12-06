import { createRouter, createWebHistory } from 'vue-router';
import HomePage from '../pages/HomePage.vue';
import ProductPage from '../pages/ProductPage.vue';
import SolutionsPage from '../pages/SolutionsPage.vue';
import PricingPage from '../pages/PricingPage.vue';
import AboutPage from '../pages/AboutPage.vue';

const routes = [
  { path: '/', name: 'home', component: HomePage },
  { path: '/products', name: 'products', component: ProductPage },
  { path: '/solutions', name: 'solutions', component: SolutionsPage },
  { path: '/pricing', name: 'pricing', component: PricingPage },
  { path: '/about', name: 'about', component: AboutPage },
  { path: '/:pathMatch(.*)*', redirect: '/' }
];

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, _from, savedPosition) {
    if (savedPosition) return savedPosition;
    if (to.hash) {
      return {
        el: to.hash,
        behavior: 'smooth',
        top: 80
      };
    }
    return { top: 0, behavior: 'smooth' };
  }
});

export default router;