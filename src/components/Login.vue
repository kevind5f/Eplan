<template>
  <div class="login-container">
    <div class="login-card p-4 shadow-lg">
      <h2 class="text-center mb-4 fw-bold text-primary">EPlan Login</h2>
      <form @submit.prevent="handleLogin">
        <div class="mb-3">
          <label for="email" class="form-label text-muted">Usuario</label>
          <div class="input-group">
            <span class="input-group-text bg-light border-end-0"><i class="bi bi-person"></i></span>
            <input type="email" id="email" v-model="email" class="form-control border-start-0 ps-0" placeholder="usuario" required />
          </div>
        </div>
        <div class="mb-4">
          <label for="password" class="form-label text-muted">Contraseña</label>
          <div class="input-group">
            <span class="input-group-text bg-light border-end-0"><i class="bi bi-lock"></i></span>
            <input type="password" id="password" v-model="password" class="form-control border-start-0 ps-0" placeholder="contraseña" required />
          </div>
        </div>
        <div v-if="errorMsg" class="alert alert-danger mb-3" role="alert">
          {{ errorMsg }}
        </div>
        <button type="submit" class="btn btn-primary w-100 py-2 fw-bold" :disabled="loading">
          {{ loading ? 'Iniciando...' : 'Iniciar Sesión' }}
        </button>
      </form>
    </div>
  </div>
</template>

<script setup>
import { useAuthStore } from '../stores/auth';
import { useRouter } from 'vue-router';
import { ref } from 'vue';

const authStore = useAuthStore();
const router = useRouter();

const email = ref('demo@example.com');
const password = ref('password');
const errorMsg = ref('');
const loading = ref(false);

const handleLogin = async () => {
  errorMsg.value = '';
  loading.value = true;
  
  try {
    const success = await authStore.login(email.value, password.value);
    if (success) {
      router.push('/dashboard');
    } else {
      errorMsg.value = 'Credenciales incorrectas o error de servidor';
    }
  } catch (e) {
    console.error('Login error:', e);
    errorMsg.value = 'Ocurrió un error inesperado';
  } finally {
    loading.value = false;
  }
};
</script>

<style scoped>
.login-container {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  width: 100vw; /* Ensure full width */
  background: #f8f9fa;
  position: absolute; /* Fix potential layout shifts */
  top: 0;
  left: 0;
  z-index: 1000; /* Ensure it's on top if something else renders */
}
.login-card {
  width: 100%;
  max-width: 400px;
  background: #fff;
  border-radius: 12px;
  border: 1px solid #ddd; /* Softer border */
}
.input-group-text {
    background-color: #fff !important;
}
</style>