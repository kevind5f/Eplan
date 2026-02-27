<template>
  <div class="sidebar shadow-sm border-end">
    <div class="profile text-center mb-4">
      <div class="avatar mb-2">
        <div class="avatar-circle bg-primary text-white d-flex align-items-center justify-content-center mx-auto shadow-sm">
           <span class="fs-2">👤</span>
        </div>
      </div>
      <div class="username fw-bold fs-5 text-dark">Usuario Demo</div>
      <div class="text-muted small">demo@example.com</div>
    </div>
    <nav class="nav flex-column gap-2">
      <router-link to="/dashboard" class="nav-btn" active-class="active">
        <i class="bi bi-speedometer2 me-2"></i> Dashboard
      </router-link>
      <router-link to="/movements" class="nav-btn" active-class="active">
        <i class="bi bi-list-ul me-2"></i> Movimientos
      </router-link>
      <router-link to="/accounts" class="nav-btn" active-class="active">
        <i class="bi bi-wallet2 me-2"></i> Cuentas
      </router-link>
      <router-link to="/budgets" class="nav-btn" active-class="active">
        <i class="bi bi-piggy-bank me-2"></i> Presupuestos
      </router-link>
      <router-link to="/goals" class="nav-btn" active-class="active">
        <i class="bi bi-flag me-2"></i> Metas
      </router-link>
      <router-link to="/debts" class="nav-btn" active-class="active">
        <i class="bi bi-credit-card me-2"></i> Deudas
      </router-link>
      <router-link to="/reports" class="nav-btn" active-class="active">
        <i class="bi bi-graph-up me-2"></i> Reportes
      </router-link>
      <router-link to="/settings" class="nav-btn" active-class="active">
        <i class="bi bi-gear me-2"></i> Configuración
      </router-link>
    </nav>
    
    <div class="mt-auto pt-4 border-top">
       <button class="btn btn-outline-danger w-100 d-flex align-items-center justify-content-center" @click="logout">
          <i class="bi bi-box-arrow-right me-2"></i> Cerrar Sesión
       </button>
    </div>
  </div>
</template>

<script setup>
import { useAuthStore } from '../stores/auth';
import { useRouter } from 'vue-router';

const authStore = useAuthStore();
const router = useRouter();

const logout = () => {
  authStore.logout();
  router.push('/login');
};
</script>

<style scoped>
.sidebar {
  width: 260px;
  flex-shrink: 0;
  background: #ffffff;
  padding: 24px;
  height: 100vh;
  display: flex;
  flex-direction: column;
}

.avatar-circle {
    width: 64px;
    height: 64px;
    border-radius: 50%;
}

.nav-btn {
  display: flex;
  align-items: center;
  padding: 12px 16px;
  text-decoration: none;
  color: #495057;
  border-radius: 8px;
  font-weight: 500;
  transition: all 0.2s ease;
}

.nav-btn:hover {
  background-color: #f8f9fa;
  color: #0d6efd;
}

.nav-btn.active {
  background-color: #e7f1ff;
  color: #0d6efd;
  font-weight: 600;
}

.nav-btn i {
    font-size: 1.1rem;
}
</style>