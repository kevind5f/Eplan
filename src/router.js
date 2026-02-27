import { createRouter, createWebHistory } from 'vue-router';
import { useAuthStore } from './stores/auth';

import Dashboard from './components/Dashboard.vue';
import Movements from './components/Movements.vue'; // Placeholder if not exists
import Accounts from './components/Accounts.vue'; // Placeholder if not exists
import Budgets from './components/Budgets.vue';
import Debts from './components/Debts.vue';
import Goals from './components/Goals.vue';
import Login from './components/Login.vue';
import Reports from './components/Reports.vue';
import Settings from './components/Settings.vue';

const routes = [
  { path: '/', redirect: '/login' },
  { path: '/login', name: 'Login', component: Login, meta: { hideSidebar: true } },
  { path: '/dashboard', name: 'Dashboard', component: Dashboard },
  { path: '/movements', name: 'Movements', component: Movements },
  { path: '/accounts', name: 'Accounts', component: Accounts },
  { path: '/budgets', name: 'Budgets', component: Budgets },
  { path: '/debts', name: 'Debts', component: Debts },
  { path: '/goals', name: 'Goals', component: Goals },
  { path: '/reports', name: 'Reports', component: Reports },
  { path: '/settings', name: 'Settings', component: Settings },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

// Navigation guard
router.beforeEach((to, from, next) => {
  const authStore = useAuthStore();

  if (to.name !== 'Login' && !authStore.token) {
    next({ name: 'Login' });
  } else if (to.name === 'Login' && authStore.token) {
    next({ name: 'Dashboard' }); // Redirect authenticated users to Dashboard
  } else {
    next();
  }
});

export default router;