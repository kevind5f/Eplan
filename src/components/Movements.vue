<template>
  <div class="container-fluid">
    <div class="d-flex justify-content-between align-items-center mb-4">
      <h2>Movimientos</h2>
      <div>
        <button class="btn btn-outline-primary me-2" @click="exportCSV">
          <i class="bi bi-download me-2"></i> Exportar CSV
        </button>
        <button class="btn btn-success" @click="openModal()">
          Nuevo Movimiento
        </button>
      </div>
    </div>

    <!-- Filters -->
    <div class="card mb-4">
      <div class="card-body">
        <div class="row g-3">
          <div class="col-md-3">
            <label class="form-label">Inicio</label>
            <input type="date" class="form-control" v-model="filters.startDate">
          </div>
          <div class="col-md-3">
            <label class="form-label">Fin</label>
            <input type="date" class="form-control" v-model="filters.endDate">
          </div>
          <div class="col-md-3">
            <label class="form-label">Cuenta</label>
            <select class="form-select" v-model="filters.accountId">
              <option value="">Todas</option>
              <option v-for="acc in accounts" :key="acc.id" :value="acc.id">{{ acc.name }}</option>
            </select>
          </div>
          <div class="col-md-3">
            <label class="form-label">Tipo</label>
            <select class="form-select" v-model="filters.type">
              <option value="">Todos</option>
              <option value="INGRESO">Ingreso</option>
              <option value="EGRESO">Egreso</option>
            </select>
          </div>
        </div>
      </div>
    </div>

    <!-- Table -->
    <div class="table-responsive">
      <table class="table table-hover table-bordered">
        <thead class="table-light">
          <tr>
            <th>Fecha</th>
            <th>Descripción</th>
            <th>Categoría</th>
            <th>Cuenta</th>
            <th>Monto</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="movement in filteredMovements" :key="movement.id">
            <td>{{ movement.date }}</td>
            <td>{{ movement.description }}</td>
            <td>{{ movement.category }}</td>
            <td>{{ getAccountName(movement.accountId) }}</td>
            <td :class="movement.type === 'INGRESO' ? 'text-success' : 'text-danger'">
              {{ movement.type === 'INGRESO' ? '+' : '-' }} ${{ movement.amount }}
            </td>
            <td>
              <button class="btn btn-sm btn-warning me-2" @click="openModal(movement)">
                Editar
              </button>
              <button class="btn btn-sm btn-danger" @click="deleteMovement(movement.id)">
                Eliminar
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Modal -->
    <div class="modal fade" id="movementModal" tabindex="-1" aria-hidden="true" ref="modalRef">
      <div class="modal-dialog">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title">{{ isEditing ? 'Editar Movimiento' : 'Nuevo Movimiento' }}</h5>
            <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
          </div>
          <div class="modal-body">
            <form @submit.prevent="saveMovement">
              <div class="mb-3">
                <label class="form-label">Tipo</label>
                <select class="form-select" v-model="form.type" required>
                  <option value="INGRESO">Ingreso</option>
                  <option value="EGRESO">Egreso</option>
                </select>
              </div>
              <div class="mb-3">
                <label class="form-label">Fecha</label>
                <input type="date" class="form-control" v-model="form.date" required>
              </div>
              <div class="mb-3">
                <label class="form-label">Monto</label>
                <input type="number" class="form-control" v-model="form.amount" required min="0.01" step="0.01">
              </div>
              <div class="mb-3">
                <label class="form-label">Categoría</label>
                <input type="text" class="form-control" v-model="form.category" required>
              </div>
              <div class="mb-3">
                <label class="form-label">Cuenta</label>
                <select class="form-select" v-model="form.accountId" required>
                  <option v-for="acc in accounts" :key="acc.id" :value="acc.id">{{ acc.name }}</option>
                </select>
              </div>
              <div class="mb-3">
                <label class="form-label">Descripción</label>
                <textarea class="form-control" v-model="form.description" required></textarea>
              </div>
              <div class="d-grid">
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
import { ref, onMounted, computed } from 'vue';
import axios from 'axios';
import { Modal } from 'bootstrap';

const movements = ref([]);
const accounts = ref([]);
const filters = ref({
  startDate: '',
  endDate: '',
  accountId: '',
  type: ''
});

const modalRef = ref(null);
let modalInstance = null;

const isEditing = ref(false);
const form = ref({
  id: null,
  type: 'EGRESO',
  date: new Date().toISOString().split('T')[0],
  amount: '',
  category: '',
  accountId: '',
  description: ''
});

const fetchMovements = async () => {
  try {
    const res = await axios.get('/api/movements');
    movements.value = res.data;
  } catch (e) {
    console.error(e);
  }
};

const fetchAccounts = async () => {
  try {
    const res = await axios.get('/api/accounts');
    accounts.value = res.data;
  } catch (e) {
    console.error(e);
  }
};

const exportCSV = () => {
  const headers = ['Fecha', 'Descripción', 'Categoría', 'Cuenta', 'Tipo', 'Monto'];
  const rows = filteredMovements.value.map(m => [
    m.date,
    `"${m.description}"`, // Escape quotes for CSV
    m.category,
    getAccountName(m.accountId),
    m.type,
    m.amount
  ]);

  let csvContent = "data:text/csv;charset=utf-8,";
  csvContent += headers.join(",") + "\n";
  rows.forEach(row => {
    csvContent += row.join(",") + "\n";
  });

  const encodedUri = encodeURI(csvContent);
  const link = document.createElement("a");
  link.setAttribute("href", encodedUri);
  link.setAttribute("download", "movimientos.csv");
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

const formatCurrency = (value) => {
  return new Intl.NumberFormat('es-PE', { style: 'currency', currency: 'PEN' }).format(value);
};

const getAccountName = (id) => {
  const acc = accounts.value.find(a => a.id === id);
  return acc ? acc.name : 'Desconocida';
};

const filteredMovements = computed(() => {
    return movements.value
      .filter(m => {
        if (filters.value.startDate && m.date < filters.value.startDate) return false;
        if (filters.value.endDate && m.date > filters.value.endDate) return false;
        if (filters.value.accountId && m.accountId !== filters.value.accountId) return false;
        if (filters.value.type && m.type !== filters.value.type) return false;
        return true;
      })
      .sort((a, b) => new Date(b.date) - new Date(a.date));
  });

const deleteMovement = async (id) => {
  if (!confirm('¿Estás seguro de eliminar este movimiento?')) return;
  try {
    await axios.delete(`/api/movements/${id}`);
    fetchMovements();
  } catch (e) {
    console.error(e);
  }
};

const openModal = (movement = null) => {
  if (movement) {
    isEditing.value = true;
    form.value = { ...movement };
  } else {
    isEditing.value = false;
    form.value = {
      id: null,
      type: 'EGRESO',
      date: new Date().toISOString().split('T')[0],
      amount: '',
      category: '',
      accountId: accounts.value.length > 0 ? accounts.value[0].id : '',
      description: ''
    };
  }
  modalInstance.show();
};

const saveMovement = async () => {
  try {
    const payload = { ...form.value, amount: Number(form.value.amount) };
    if (isEditing.value) {
      await axios.put(`/api/movements/${form.value.id}`, payload);
    } else {
      await axios.post('/api/movements', payload);
    }
    modalInstance.hide();
    fetchMovements();
  } catch (e) {
    console.error(e);
    alert('Error al guardar el movimiento');
  }
};

onMounted(async () => {
  await fetchAccounts();
  await fetchMovements();
  modalInstance = new Modal(modalRef.value);
});
</script>
