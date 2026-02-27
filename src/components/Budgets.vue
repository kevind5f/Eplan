<template>
  <div class="container-fluid p-4">
    <div class="d-flex justify-content-between align-items-center mb-4">
      <h2>Presupuestos</h2>
      <button class="btn btn-success" @click="openModal()">
        Nuevo Presupuesto
      </button>
    </div>

    <div class="row">
      <div class="col-md-6 col-lg-4 mb-4" v-for="budget in budgets" :key="budget.id">
        <div class="card h-100 shadow-sm border-0">
          <div class="card-body">
            <div class="d-flex justify-content-between align-items-center mb-3">
              <h5 class="card-title text-primary fw-bold mb-0">{{ budget.category }}</h5>
              <div class="dropdown">
                <button class="btn btn-link text-muted p-0" type="button" data-bs-toggle="dropdown" aria-expanded="false">
                  <i class="bi bi-three-dots-vertical">...</i>
                </button>
                <ul class="dropdown-menu dropdown-menu-end">
                  <li><a class="dropdown-item" href="#" @click.prevent="openModal(budget)">Editar</a></li>
                  <li><a class="dropdown-item text-danger" href="#" @click.prevent="deleteBudget(budget.id)">Eliminar</a></li>
                </ul>
              </div>
            </div>
            
            <div class="mb-3">
              <div class="d-flex justify-content-between text-muted small mb-1">
                <span>Gastado: {{ formatCurrency(budget.spent) }}</span>
                <span>Límite: {{ formatCurrency(budget.limit) }}</span>
              </div>
              <div class="progress" style="height: 10px;">
                <div 
                  class="progress-bar" 
                  :class="getProgressBarColor(budget.spent, budget.limit)"
                  role="progressbar" 
                  :style="{ width: getProgressPercentage(budget.spent, budget.limit) + '%' }"
                ></div>
              </div>
            </div>
            
            <div class="d-flex justify-content-between align-items-center">
               <span class="badge bg-light text-dark border">{{ budget.period }}</span>
               <span class="text-danger small fw-bold" v-if="budget.spent > budget.limit">Excedido</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Modal -->
    <div class="modal fade" id="budgetModal" tabindex="-1" aria-hidden="true" ref="modalRef">
      <div class="modal-dialog">
        <div class="modal-content">
          <div class="modal-header border-0">
            <h5 class="modal-title fw-bold" :class="isEditing ? 'text-warning' : 'text-success'">
              {{ isEditing ? 'Editar' : 'Agregar' }}
            </h5>
            <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
          </div>
          <div class="modal-body">
            <form @submit.prevent="saveBudget">
              <div class="mb-3">
                <label class="form-label">Categoría</label>
                <input type="text" class="form-control" v-model="form.category" required>
              </div>
              <div class="mb-3">
                <label class="form-label">Periodo</label>
                <select class="form-select" v-model="form.period" required>
                  <option value="monthly">Mensual</option>
                  <option value="weekly">Semanal</option>
                  <option value="yearly">Anual</option>
                </select>
              </div>
              <div class="mb-3">
                <label class="form-label">Monto máximo</label>
                <input type="number" class="form-control" v-model="form.limit" required min="0.01" step="0.01">
              </div>
              <div class="d-grid mt-4">
                <button type="submit" class="btn" :class="isEditing ? 'btn-warning' : 'btn-success'">
                  Save
                </button>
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

const budgets = ref([]);
const modalRef = ref(null);
let modalInstance = null;
const isEditing = ref(false);

const form = ref({
  id: null,
  category: '',
  period: 'monthly',
  limit: ''
});

const fetchBudgets = async () => {
  try {
    const response = await axios.get('/api/budgets');
    budgets.value = response.data;
  } catch (error) {
    console.error('Error fetching budgets:', error);
  }
};

const formatCurrency = (value) => {
  return new Intl.NumberFormat('es-PE', { style: 'currency', currency: 'PEN' }).format(value);
};

const getProgressPercentage = (spent, limit) => {
  return Math.min((spent / limit) * 100, 100);
};

const getProgressBarColor = (spent, limit) => {
  const percentage = (spent / limit) * 100;
  if (percentage >= 100) return 'bg-danger';
  if (percentage >= 80) return 'bg-warning';
  return 'bg-success';
};

const openModal = (budget = null) => {
  if (budget) {
    isEditing.value = true;
    form.value = { ...budget };
  } else {
    isEditing.value = false;
    form.value = { id: null, category: '', period: 'monthly', limit: '' };
  }
  modalInstance.show();
};

const saveBudget = async () => {
  try {
    const payload = { ...form.value, limit: Number(form.value.limit) };
    if (isEditing.value) {
      await axios.put(`/api/budgets/${form.value.id}`, payload);
    } else {
      await axios.post('/api/budgets', payload);
    }
    modalInstance.hide();
    fetchBudgets();
  } catch (error) {
    console.error(error);
  }
};

const deleteBudget = async (id) => {
  if (!confirm('¿Eliminar presupuesto?')) return;
  try {
    await axios.delete(`/api/budgets/${id}`);
    fetchBudgets();
  } catch (error) {
    console.error(error);
  }
};

onMounted(async () => {
  modalInstance = new Modal(modalRef.value);
  await fetchBudgets();
});
</script>

<style scoped>
.card {
  transition: transform 0.2s;
}
.card:hover {
  transform: translateY(-5px);
}
</style>
