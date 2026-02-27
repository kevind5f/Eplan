import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import router from './router';
import { createPinia } from 'pinia';
import { useAuthStore } from './stores/auth';

const pinia = createPinia();

const app = createApp(App);
app.use(pinia);

// Initialize auth store
const authStore = useAuthStore();
// authStore.initializeAuth(); // Temporarily disabled for testing login
localStorage.removeItem('authToken'); // Force logout

app.use(router);
app.mount('#app');
