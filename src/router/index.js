import { createRouter, createWebHistory } from 'vue-router';
import { initAuth } from '../composables/useAuth';
import HomePage from '../pages/HomePage.vue';
import ProductPage from '../pages/ProductPage.vue';
import SolutionsPage from '../pages/SolutionsPage.vue';
import SolutionDetailPage from '../pages/SolutionDetailPage.vue';
import PricingPage from '../pages/PricingPage.vue';
import AboutPage from '../pages/AboutPage.vue';

const routes = [
  { path: '/', name: 'home', component: HomePage },
  { path: '/products', name: 'products', component: ProductPage },
  { path: '/solutions', name: 'solutions', component: SolutionsPage },
  { path: '/solutions/:slug', name: 'solution-detail', component: SolutionDetailPage },
  { path: '/pricing', name: 'pricing', component: PricingPage },
  { path: '/about', name: 'about', component: AboutPage },

  // Lazy-loaded Admin CMS routes
  {
    path: '/admin/login',
    name: 'admin-login',
    component: () => import('../pages/admin/AdminLoginPage.vue'),
  },
  {
    path: '/admin/solutions',
    name: 'admin-solutions',
    meta: { requiresAuth: true },
    component: () => import('../pages/admin/AdminSolutionsPage.vue'),
  },
  {
    path: '/admin/solutions/new',
    name: 'admin-solution-new',
    meta: { requiresAuth: true },
    component: () => import('../pages/admin/AdminSolutionEditorPage.vue'),
  },
  {
    path: '/admin/solutions/:id/edit',
    name: 'admin-solution-edit',
    meta: { requiresAuth: true },
    component: () => import('../pages/admin/AdminSolutionEditorPage.vue'),
  },
  { path: '/admin', redirect: '/admin/solutions' },
  { path: '/:pathMatch(.*)*', redirect: '/' },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, _from, savedPosition) {
    if (savedPosition) return savedPosition;
    if (to.hash) {
      return { el: to.hash, behavior: 'smooth', top: 80 };
    }
    return { top: 0, behavior: 'smooth' };
  },
});

router.beforeEach(async (to) => {
  if (to.meta.requiresAuth) {
    const user = await initAuth();
    if (!user) return { path: '/admin/login' };
  }
});

export default router;