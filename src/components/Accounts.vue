<template>
  <div class="container-fluid">
    <div class="d-flex justify-content-between align-items-center mb-4">
      <h2>Cuentas</h2>
      <button class="btn btn-success" @click="openModal">Nueva Cuenta</button>
    </div>

    <div class="row">
      <div class="col-md-4 mb-4" v-for="account in accounts" :key="account.id">
        <div class="card h-100 shadow-sm" :class="{'border-success': account.isSavings}">
          <div class="card-body">
            <h5 class="card-title text-primary">{{ account.name }}</h5>
            <h6 class="card-subtitle mb-2 text-muted">{{ account.type }}</h6>
            <h3 class="my-3">${{ account.balance }}</h3>
            <p class="card-text">
              Estado: 
              <span :class="account.active ? 'badge bg-success' : 'badge bg-secondary'">
                {{ account.active ? 'Activo' : 'Inactivo' }}
              </span>
            </p>
            <div class="d-grid gap-2 d-md-block">
              <button class="btn btn-warning btn-sm me-2">Editar</button>
              <button class="btn btn-danger btn-sm">Desactivar</button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Modal Nueva Cuenta -->
    <div class="modal fade" id="accountModal" tabindex="-1" aria-hidden="true" ref="accountModalRef">
      <div class="modal-dialog">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title">Nueva Cuenta</h5>
            <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
          </div>
          <div class="modal-body">
            <form @submit.prevent="createAccount">
              <div class="mb-3">
                <label for="name" class="form-label">Nombre de la Cuenta</label>
                <input type="text" class="form-control" id="name" v-model="newAccount.name" required>
              </div>
              <div class="mb-3">
                <label for="type" class="form-label">Tipo</label>
                <select class="form-select" id="type" v-model="newAccount.type" required>
                  <option value="Efectivo">Efectivo</option>
                  <option value="Corriente">Corriente</option>
                  <option value="Ahorro">Ahorro</option>
                  <option value="Crédito">Tarjeta de Crédito</option>
                  <option value="Inversión">Inversión</option>
                </select>
              </div>
              <div class="mb-3">
                <label for="initialBalance" class="form-label">Saldo Inicial</label>
                <input type="number" class="form-control" id="initialBalance" v-model.number="newAccount.initialBalance" required>
              </div>
              <div class="mb-3 form-check">
                <input type="checkbox" class="form-check-input" id="isSavings" v-model="newAccount.isSavings">
                <label class="form-check-label" for="isSavings">¿Es cuenta de ahorros?</label>
              </div>
              <div class="modal-footer">
                <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cancelar</button>
                <button type="submit" class="btn btn-primary">Guardar</button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import axios from 'axios';
import { Modal } from 'bootstrap';

const accounts = ref([]);
const accountModalRef = ref(null);
let accountModalInstance = null;

const newAccount = ref({
  name: '',
  type: 'Efectivo',
  initialBalance: 0,
  isSavings: false,
  active: true
});

const fetchAccounts = async () => {
  try {
    const res = await axios.get('/api/accounts');
    accounts.value = res.data;
  } catch (e) {
    console.error(e);
  }
};

const openModal = () => {
  newAccount.value = {
    name: '',
    type: 'Efectivo',
    initialBalance: 0,
    isSavings: false,
    active: true
  };
  accountModalInstance.show();
};

const createAccount = async () => {
  try {
    const accountData = {
      ...newAccount.value,
      balance: newAccount.value.initialBalance // Set current balance to initial balance
    };
    await axios.post('/api/accounts', accountData);
    accountModalInstance.hide();
    fetchAccounts();
  } catch (e) {
    console.error(e);
    alert('Error al crear la cuenta');
  }
};

onMounted(() => {
  accountModalInstance = new Modal(accountModalRef.value);
  fetchAccounts();
});
</script>
