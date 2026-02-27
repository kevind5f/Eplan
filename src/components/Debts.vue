<template>
  <div class="container-fluid p-4">
    <div class="d-flex justify-content-between align-items-center mb-4">
      <h2>Deudas</h2>
      <button class="btn btn-success" @click="openModal()">
        Nueva Deuda
      </button>
    </div>

    <div class="row">
      <div class="col-md-6 col-lg-4 mb-4" v-for="debt in debts" :key="debt.id">
        <div class="card h-100 shadow-sm border-0">
          <div class="card-body p-4">
             <div class="text-center mb-4">
                 <h5 class="text-primary fw-bold">{{ debt.creditor }}</h5>
             </div>
             
             <div class="d-flex justify-content-between mb-2">
                 <span class="text-muted">Monto:</span>
                 <span class="fw-bold text-danger">{{ formatCurrency(debt.amount) }}</span>
             </div>
              <div class="d-flex justify-content-between mb-4">
                 <span class="text-muted">Plazo:</span>
                 <span class="fw-bold">{{ debt.termMonths }} meses</span>
             </div>
             
             <div class="d-grid">
                 <button class="btn btn-warning mb-2" @click="openModal(debt)">Ver más / Editar</button>
             </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Modal -->
    <div class="modal fade" id="debtModal" tabindex="-1" aria-hidden="true" ref="modalRef">
      <div class="modal-dialog">
        <div class="modal-content">
          <div class="modal-header border-0">
            <h5 class="modal-title fw-bold" :class="isEditing ? 'text-warning' : 'text-success'">
              {{ isEditing ? 'Editar' : 'Agregar' }}
            </h5>
            <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
          </div>
          <div class="modal-body">
            <form @submit.prevent="saveDebt">
              <div class="mb-3">
                <label class="form-label">Acreedor</label>
                <input type="text" class="form-control" v-model="form.creditor" required>
              </div>
              <div class="mb-3">
                <label class="form-label">Monto Total</label>
                <input type="number" class="form-control" v-model="form.amount" required min="0.01">
              </div>
              <div class="mb-3">
                <label class="form-label">Pago Mensual</label>
                <input type="number" class="form-control" v-model="form.monthlyPayment" required min="0.01">
              </div>
              <div class="mb-3">
                <label class="form-label">Plazo (Meses)</label>
                <input type="number" class="form-control" v-model="form.termMonths" required min="1">
              </div>
              
              <div class="d-grid gap-2 mt-4">
                <button type="submit" class="btn" :class="isEditing ? 'btn-warning' : 'btn-success'">
                  Save
                </button>
                 <button type="button" class="btn btn-outline-danger" v-if="isEditing" @click="deleteDebt(form.id)">
                  Eliminar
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

const debts = ref([]);
const modalRef = ref(null);
let modalInstance = null;
const isEditing = ref(false);

const form = ref({
  id: null,
  creditor: '',
  amount: '',
  monthlyPayment: '',
  termMonths: ''
});

const fetchDebts = async () => {
  try {
    const response = await axios.get('/api/debts');
    debts.value = response.data;
  } catch (error) {
    console.error('Error fetching debts:', error);
  }
};

const formatCurrency = (value) => {
  return new Intl.NumberFormat('es-PE', { style: 'currency', currency: 'PEN' }).format(value);
};

const openModal = (debt = null) => {
  if (debt) {
    isEditing.value = true;
    form.value = { ...debt };
  } else {
    isEditing.value = false;
    form.value = { id: null, creditor: '', amount: '', monthlyPayment: '', termMonths: '' };
  }
  modalInstance.show();
};

const saveDebt = async () => {
  try {
    const payload = { 
        ...form.value,
        amount: Number(form.value.amount),
        monthlyPayment: Number(form.value.monthlyPayment),
        termMonths: Number(form.value.termMonths)
    };
    
    if (isEditing.value) {
      await axios.put(`/api/debts/${form.value.id}`, payload);
    } else {
      await axios.post('/api/debts', payload);
    }
    modalInstance.hide();
    fetchDebts();
  } catch (error) {
    console.error(error);
  }
};

const deleteDebt = async (id) => {
  if (!confirm('¿Eliminar deuda?')) return;
  try {
    await axios.delete(`/api/debts/${id}`);
    modalInstance.hide();
    fetchDebts();
  } catch (error) {
    console.error(error);
  }
};

onMounted(async () => {
  modalInstance = new Modal(modalRef.value);
  await fetchDebts();
});
</script>
