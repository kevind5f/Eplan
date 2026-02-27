<template>
  <div class="container-fluid p-4">
    <div class="d-flex justify-content-between align-items-center mb-4">
      <h2>Metas de Ahorro</h2>
      <button class="btn btn-success" @click="openModal()">
        Nueva Meta
      </button>
    </div>

    <div class="row">
      <div class="col-md-6 col-lg-3 mb-4" v-for="goal in goals" :key="goal.id">
        <div class="card h-100 shadow-sm border-0 text-center p-3">
          <div class="card-body">
            <div class="position-relative d-inline-block mb-3">
              <!-- Circular Progress Placeholder (using border radius trick or SVG) -->
               <svg viewBox="0 0 36 36" class="circular-chart" :class="getGoalColorClass(goal)">
                <path class="circle-bg"
                  d="M18 2.0845
                    a 15.9155 15.9155 0 0 1 0 31.831
                    a 15.9155 15.9155 0 0 1 0 -31.831"
                />
                <path class="circle"
                  :stroke-dasharray="getStrokeDashArray(goal)"
                  d="M18 2.0845
                    a 15.9155 15.9155 0 0 1 0 31.831
                    a 15.9155 15.9155 0 0 1 0 -31.831"
                />
              </svg>
              <div class="goal-icon position-absolute top-50 start-50 translate-middle">
                 💡 
              </div>
            </div>
            
            <h5 class="card-title fw-bold">{{ goal.title }}</h5>
            <p class="text-muted small mb-3">
              {{ formatCurrency(goal.saved) }} / {{ formatCurrency(goal.targetAmount) }}
            </p>
            
             <div class="d-flex justify-content-center gap-2">
                <button class="btn btn-sm btn-outline-warning" @click="openModal(goal)">Editar</button>
                <button class="btn btn-sm btn-outline-danger" @click="deleteGoal(goal.id)">Eliminar</button>
             </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Modal -->
    <div class="modal fade" id="goalModal" tabindex="-1" aria-hidden="true" ref="modalRef">
      <div class="modal-dialog">
        <div class="modal-content">
          <div class="modal-header border-0">
             <h5 class="modal-title fw-bold" :class="isEditing ? 'text-warning' : 'text-success'">
              {{ isEditing ? 'Editar' : 'Agregar' }}
            </h5>
            <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
          </div>
          <div class="modal-body">
            <form @submit.prevent="saveGoal">
              <div class="mb-3">
                <label class="form-label">Nombre</label>
                <input type="text" class="form-control" v-model="form.title" required>
              </div>
              <div class="mb-3">
                <label class="form-label">Monto objetivo</label>
                <input type="number" class="form-control" v-model="form.targetAmount" required min="1">
              </div>
              <div class="mb-3">
                <label class="form-label">Ahorrado actualmente</label>
                <input type="number" class="form-control" v-model="form.saved" required min="0">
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

const goals = ref([]);
const modalRef = ref(null);
let modalInstance = null;
const isEditing = ref(false);

const form = ref({
  id: null,
  title: '',
  targetAmount: '',
  saved: 0
});

const fetchGoals = async () => {
  try {
    const response = await axios.get('/api/goals');
    goals.value = response.data;
  } catch (error) {
    console.error('Error fetching goals:', error);
  }
};

const formatCurrency = (value) => {
  return new Intl.NumberFormat('es-PE', { style: 'currency', currency: 'PEN' }).format(value);
};

const getStrokeDashArray = (goal) => {
  const percentage = Math.min((goal.saved / goal.targetAmount) * 100, 100);
  return `${percentage}, 100`;
};

const getGoalColorClass = (goal) => {
    const percentage = (goal.saved / goal.targetAmount) * 100;
    if (percentage >= 100) return 'success';
    return 'primary';
}

const openModal = (goal = null) => {
  if (goal) {
    isEditing.value = true;
    form.value = { ...goal };
  } else {
    isEditing.value = false;
    form.value = { id: null, title: '', targetAmount: '', saved: 0 };
  }
  modalInstance.show();
};

const saveGoal = async () => {
  try {
    const payload = { 
        ...form.value, 
        targetAmount: Number(form.value.targetAmount),
        saved: Number(form.value.saved)
    };
    if (isEditing.value) {
      await axios.put(`/api/goals/${form.value.id}`, payload);
    } else {
      await axios.post('/api/goals', payload);
    }
    modalInstance.hide();
    fetchGoals();
  } catch (error) {
    console.error(error);
  }
};

const deleteGoal = async (id) => {
  if (!confirm('¿Eliminar meta?')) return;
  try {
    await axios.delete(`/api/goals/${id}`);
    fetchGoals();
  } catch (error) {
    console.error(error);
  }
};

onMounted(async () => {
  modalInstance = new Modal(modalRef.value);
  await fetchGoals();
});
</script>

<style scoped>
.circular-chart {
  display: block;
  margin: 0 auto;
  max-width: 80px;
  max-height: 80px;
}
.circle-bg {
  fill: none;
  stroke: #eee;
  stroke-width: 3.8;
}
.circle {
  fill: none;
  stroke-width: 2.8;
  stroke-linecap: round;
  animation: progress 1s ease-out forwards;
}
@keyframes progress {
  0% { stroke-dasharray: 0 100; }
}
.success .circle { stroke: #28a745; }
.primary .circle { stroke: #0d6efd; }
.goal-icon {
    font-size: 1.5rem;
}
</style>
