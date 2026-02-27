<template>
  <div class="container-fluid p-4">
    <h2>Configuración</h2>
    
      <!-- User Info Section -->
      <div class="card mb-4 shadow-sm">
        <div class="card-body">
          <div class="d-flex justify-content-between align-items-start">
            <div class="d-flex align-items-center">
              <div class="avatar-circle me-4 bg-light d-flex align-items-center justify-content-center">
                 <span class="fs-1">👤</span>
              </div>
              <div>
                 <div class="row mb-1">
                    <div class="col-auto text-muted" style="min-width: 80px;">Correo:</div>
                    <div class="col">{{ user.email }}</div>
                 </div>
                 <div class="row mb-1">
                    <div class="col-auto text-muted" style="min-width: 80px;">Telefono:</div>
                    <div class="col">{{ user.phone }}</div>
                 </div>
                 <div class="row">
                    <div class="col-auto text-muted" style="min-width: 80px;">CCI:</div>
                    <div class="col">{{ user.cci }}</div>
                 </div>
              </div>
            </div>
            <button class="btn btn-warning" @click="editUser">EDITAR</button>
          </div>
        </div>
      </div>

    <div class="row">
      <!-- Income Categories -->
      <div class="col-md-4 mb-4">
         <h5 class="text-primary mb-3">Categorías de ingresos</h5>
         <div v-for="cat in incomeCategories" :key="cat.id" class="mb-3">
             <div class="d-flex align-items-center mb-2">
                 <div class="flex-grow-1 border rounded p-2 bg-white">{{ cat.name }}</div>
                 <button class="btn btn-outline-danger ms-2" @click="deleteCategory('income', cat.id)">-</button>
             </div>
             <!-- Tags -->
             <div class="ms-4">
                 <div v-for="tag in cat.tags" :key="tag" class="d-flex align-items-center mb-1">
                      <div class="border rounded px-2 py-1 bg-light small me-2">{{ tag }}</div>
                      <button class="btn btn-sm btn-outline-danger py-0 px-1" @click="deleteTag('income', cat.id, tag)">-</button>
                 </div>
                 <button class="btn btn-sm btn-success w-100 mt-1" @click="addTag('income', cat.id)">+</button>
             </div>
         </div>
         <button class="btn btn-success w-100 py-2 mt-2" @click="addCategory('income')">+</button>
      </div>

      <!-- Expense Categories -->
      <div class="col-md-4 mb-4">
         <h5 class="text-primary mb-3">Categorías de egresos</h5>
         <div v-for="cat in expenseCategories" :key="cat.id" class="mb-3">
             <div class="d-flex align-items-center mb-2">
                 <div class="flex-grow-1 border rounded p-2 bg-white">{{ cat.name }}</div>
                 <button class="btn btn-outline-danger ms-2" @click="deleteCategory('expense', cat.id)">-</button>
             </div>
             <!-- Tags -->
             <div class="ms-4">
                 <div v-for="tag in cat.tags" :key="tag" class="d-flex align-items-center mb-1">
                      <div class="border rounded px-2 py-1 bg-light small me-2">{{ tag }}</div>
                      <button class="btn btn-sm btn-outline-danger py-0 px-1" @click="deleteTag('expense', cat.id, tag)">-</button>
                 </div>
                 <button class="btn btn-sm btn-success w-100 mt-1" @click="addTag('expense', cat.id)">+</button>
             </div>
         </div>
         <button class="btn btn-success w-100 py-2 mt-2" @click="addCategory('expense')">+</button>
      </div>

      <!-- Settings -->
      <div class="col-md-4 mb-4">
         <h5 class="text-primary mb-3">Tipo de Moneda</h5>
         <div v-for="currency in currencies" :key="currency.id" class="d-flex align-items-center mb-3">
             <div class="flex-grow-1 border rounded p-2 bg-white text-center">{{ currency.code }} ({{ currency.symbol }})</div>
             <button class="btn btn-sm btn-outline-danger ms-2" @click="deleteCurrency(currency.id)">-</button>
         </div>
         <button class="btn btn-success w-100 py-2 mb-4" @click="addCurrency">+</button>

         <h5 class="text-primary mb-2">Formato de fecha:</h5>
         <select class="form-select mb-2" v-model="dateFormat">
             <option value="dd/mm/yyyy">dd/mm/yyyy</option>
             <option value="yyyy-mm-dd">yyyy-mm-dd</option>
             <option value="mm/dd/yyyy">mm/dd/yyyy</option>
         </select>
         <div class="text-end text-muted small">_/_/_</div>
      </div>
    </div>
    
    <!-- User Edit Modal -->
    <div class="modal fade" id="userModal" tabindex="-1" aria-hidden="true" ref="userModalRef">
      <div class="modal-dialog">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title">Editar Información</h5>
            <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
          </div>
          <div class="modal-body">
             <div class="mb-3">
                 <label class="form-label">Nombre</label>
                 <input type="text" class="form-control" v-model="userForm.name">
             </div>
             <div class="mb-3">
                 <label class="form-label">Correo</label>
                 <input type="email" class="form-control" v-model="userForm.email" readonly>
             </div>
             <div class="mb-3">
                 <label class="form-label">Teléfono</label>
                 <input type="text" class="form-control" v-model="userForm.phone">
             </div>
             <div class="mb-3">
                 <label class="form-label">CCI</label>
                 <input type="text" class="form-control" v-model="userForm.cci">
             </div>
          </div>
          <div class="modal-footer">
             <button class="btn btn-primary" @click="saveUser">Guardar</button>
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

const user = ref({});
const incomeCategories = ref([]);
const expenseCategories = ref([]);
const currencies = ref([]);
const dateFormat = ref('dd/mm/yyyy');

const userModalRef = ref(null);
let userModalInstance = null;
const userForm = ref({});

const fetchUser = async () => {
    try {
        const res = await axios.get('/api/user');
        console.log('User data retrieved:', res.data);
        user.value = res.data;
    } catch (e) {
        console.error('Error fetching user:', e);
    }
};

const fetchCategories = async () => {
    try {
        const res = await axios.get('/api/categories');
        const categories = res.data;
        incomeCategories.value = categories.filter(c => c.type === 'income');
        expenseCategories.value = categories.filter(c => c.type === 'expense');
    } catch (e) {
        console.error(e);
    }
};

const fetchCurrencies = async () => {
    try {
        const res = await axios.get('/api/currencies');
        currencies.value = res.data;
    } catch (e) {
        console.error(e);
    }
};

const editUser = () => {
    userForm.value = { ...user.value };
    userModalInstance.show();
};

const saveUser = async () => {
    try {
        await axios.put('/api/user', userForm.value);
        userModalInstance.hide();
        fetchUser();
    } catch (e) {
        console.error(e);
    }
};

const addCategory = async (type) => {
    const name = prompt('Nombre de la categoría:');
    if (!name) return;
    try {
        await axios.post('/api/categories', { type, name });
        fetchCategories();
    } catch (e) {
        console.error(e);
    }
};

const deleteCategory = async (type, id) => {
    if (!confirm('¿Eliminar categoría?')) return;
    try {
        await axios.delete(`/api/categories/${id}`);
        fetchCategories();
    } catch (e) {
        console.error(e);
    }
};

const addTag = async (type, categoryId) => {
    const tag = prompt('Nombre del tag:');
    if (!tag) return;
    try {
        await axios.post(`/api/categories/${categoryId}/tags`, { tag });
        fetchCategories();
    } catch (e) {
        console.error(e);
    }
};

const deleteTag = async (type, categoryId, tag) => {
    if (!confirm('¿Eliminar tag?')) return;
    try {
        await axios.delete(`/api/categories/${categoryId}/tags/${tag}`);
        fetchCategories();
    } catch (e) {
        console.error(e);
    }
};

const addCurrency = async () => {
    const code = prompt('Código (ej. USD):');
    if (!code) return;
    const symbol = prompt('Símbolo (ej. $):');
    if (!symbol) return;
    
    try {
        await axios.post('/api/currencies', { code, symbol });
        fetchCurrencies();
    } catch (e) {
        console.error(e);
    }
};

const deleteCurrency = async (id) => {
    if (!confirm('¿Eliminar moneda?')) return;
    try {
        await axios.delete(`/api/currencies/${id}`);
        fetchCurrencies();
    } catch (e) {
        console.error(e);
    }
};

onMounted(async () => {
    userModalInstance = new Modal(userModalRef.value);
    await fetchUser();
    await fetchCategories();
    await fetchCurrencies();
});
</script>

<style scoped>
.avatar-circle {
    width: 80px;
    height: 80px;
    border-radius: 50%;
    border: 2px solid #eee;
}
</style>
