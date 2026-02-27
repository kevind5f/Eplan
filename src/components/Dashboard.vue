<template>
  <div class="container-fluid p-4">
    <div class="d-flex justify-content-between align-items-center mb-4">
      <h2>Dashboard</h2>
      <button class="btn btn-primary">Exportar</button>
    </div>

    <div class="row mb-4">
      <div class="col-12 text-center">
        <h3>Saldo Total: {{ formattedTotalBalance }}</h3>
      </div>
    </div>

    <div class="row mb-4">
      <div class="col-md-6 mb-4">
        <div class="card h-100 shadow-sm">
          <div class="card-body">
             <div id="chart-income-expense" style="height: 350px;"></div>
          </div>
        </div>
      </div>
      <div class="col-md-6 mb-4">
        <div class="card h-100 shadow-sm">
          <div class="card-body">
             <div id="chart-budgets" style="height: 350px;"></div>
          </div>
        </div>
      </div>
    </div>

    <div class="row mb-4">
      <div class="col-12">
        <div class="card shadow-sm">
          <div class="card-body">
            <h4 class="card-title mb-4">Metas de Ahorro</h4>
            <div id="chart-goals" style="height: 300px;"></div>
          </div>
        </div>
      </div>
    </div>

    <div class="row">
      <div class="col-12">
        <div class="card shadow-sm">
          <div class="card-body">
            <h4 class="card-title mb-4">Deudas</h4>
            <div class="table-responsive">
              <table class="table table-hover">
                <thead class="table-light">
                  <tr>
                    <th>Acreedor</th>
                    <th>Monto Total</th>
                    <th>Pago Mensual</th>
                    <th>Plazo (Meses)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="debt in debts" :key="debt.id">
                    <td>{{ debt.creditor }}</td>
                    <td>{{ formatCurrency(debt.amount) }}</td>
                    <td>{{ formatCurrency(debt.monthlyPayment) }}</td>
                    <td>{{ debt.termMonths }}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import * as echarts from 'echarts';
import axios from 'axios';

export default {
  name: 'Dashboard',
  data() {
    return {
      totalBalance: 0,
      movements: [],
      budgets: [],
      goals: [],
      debts: [],
    };
  },
  computed: {
    formattedTotalBalance() {
      return this.formatCurrency(this.totalBalance);
    }
  },
  async mounted() {
    await this.fetchData();
    window.addEventListener('resize', this.handleResize);
  },
  beforeUnmount() {
    window.removeEventListener('resize', this.handleResize);
  },
  methods: {
    formatCurrency(value) {
      return new Intl.NumberFormat('es-PE', { style: 'currency', currency: 'PEN' }).format(value);
    },
    async fetchData() {
      try {
        const [totalsRes, budgetsRes, goalsRes, debtsRes] = await Promise.all([
          axios.get('/api/totals'),
          axios.get('/api/budgets'),
          axios.get('/api/goals'),
          axios.get('/api/debts')
        ]);

        this.totalBalance = totalsRes.data.balance;
        this.movements = totalsRes.data.movements;
        this.budgets = budgetsRes.data;
        this.goals = goalsRes.data;
        this.debts = debtsRes.data;

        this.renderIncomeExpenseChart();
        this.renderBudgetsChart();
        this.renderGoalsChart();

      } catch (error) {
        console.error('Error al obtener datos del backend:', error);
      }
    },
    renderIncomeExpenseChart() {
      const chartDom = document.getElementById('chart-income-expense');
      if (!chartDom) return;
      const chart = echarts.init(chartDom);
      
      // Process movements to get monthly income/expense
      const monthlyData = {};
      this.movements.forEach(m => {
        const date = new Date(m.date);
        const monthKey = `${date.getFullYear()}-${date.getMonth() + 1}`; // YYYY-M
        if (!monthlyData[monthKey]) {
          monthlyData[monthKey] = { income: 0, expense: 0, label: date.toLocaleString('default', { month: 'short' }) };
        }
        if (m.type === 'INGRESO') {
          monthlyData[monthKey].income += m.amount;
        } else {
          monthlyData[monthKey].expense += m.amount;
        }
      });

      const months = Object.keys(monthlyData).sort();
      const labels = months.map(k => monthlyData[k].label);
      const incomeData = months.map(k => monthlyData[k].income);
      const expenseData = months.map(k => monthlyData[k].expense);

      const option = {
        title: { text: 'Ingresos vs Egresos' },
        tooltip: { trigger: 'axis' },
        legend: { data: ['Ingresos', 'Egresos'], bottom: 0 },
        grid: { left: '3%', right: '4%', bottom: '10%', containLabel: true },
        xAxis: { type: 'category', data: labels.length ? labels : ['Sin datos'] },
        yAxis: { type: 'value' },
        series: [
          { name: 'Ingresos', type: 'bar', data: incomeData.length ? incomeData : [0], color: '#28a745' },
          { name: 'Egresos', type: 'bar', data: expenseData.length ? expenseData : [0], color: '#dc3545' },
        ],
      };
      chart.setOption(option);
      this.charts = { ...this.charts, incomeExpense: chart };
    },
    renderBudgetsChart() {
      const chartDom = document.getElementById('chart-budgets');
      if (!chartDom) return;
      const chart = echarts.init(chartDom);
      
      const data = this.budgets.map(b => ({ value: b.limit, name: b.category }));

      const option = {
        title: { text: 'Distribución de Presupuestos' },
        tooltip: { trigger: 'item', formatter: '{b}: {c} ({d}%)' },
        legend: { bottom: 0 },
        series: [
          {
            name: 'Presupuesto',
            type: 'pie',
            radius: ['40%', '70%'],
            avoidLabelOverlap: false,
            itemStyle: {
              borderRadius: 10,
              borderColor: '#fff',
              borderWidth: 2
            },
            label: { show: false, position: 'center' },
            emphasis: {
              label: { show: true, fontSize: '20', fontWeight: 'bold' }
            },
            labelLine: { show: false },
            data: data.length ? data : [{ value: 0, name: 'Sin presupuestos' }],
          },
        ],
      };
      chart.setOption(option);
      this.charts = { ...this.charts, budgets: chart };
    },
    renderGoalsChart() {
      const chartDom = document.getElementById('chart-goals');
      if (!chartDom) return;
      const chart = echarts.init(chartDom);
      
      const categories = this.goals.map(g => g.title);
      const savedData = this.goals.map(g => g.saved);
      const targetData = this.goals.map(g => g.targetAmount);
      const percentageData = this.goals.map(g => Math.min((g.saved / g.targetAmount) * 100, 100).toFixed(1));

      const option = {
        title: { text: 'Progreso de Metas' },
        tooltip: {
            trigger: 'axis',
            axisPointer: { type: 'shadow' },
            formatter: (params) => {
                let res = params[0].name + '<br/>';
                params.forEach(p => {
                    if (p.seriesName === 'Porcentaje') {
                        res += `${p.seriesName}: ${p.value}%<br/>`;
                    } else {
                        res += `${p.seriesName}: ${this.formatCurrency(p.value)}<br/>`;
                    }
                });
                return res;
            }
        },
        legend: { bottom: 0 },
        grid: { left: '3%', right: '4%', bottom: '10%', containLabel: true },
        xAxis: { type: 'value', boundaryGap: [0, 0.01] },
        yAxis: { type: 'category', data: categories },
        series: [
          {
            name: 'Guardado',
            type: 'bar',
            data: savedData,
            itemStyle: { color: '#28a745' },
            stack: 'total'
          },
          {
             name: 'Faltante',
             type: 'bar',
             data: targetData.map((t, i) => t - savedData[i]),
             itemStyle: { color: '#e9ecef' },
             stack: 'total'
          },
           {
            name: 'Porcentaje',
            type: 'line', // Dummy series for tooltip
            data: percentageData,
            showSymbol: false,
            lineStyle: { opacity: 0 } 
          }
        ],
      };
      chart.setOption(option);
      this.charts = { ...this.charts, goals: chart };
    },
    handleResize() {
        if (this.charts) {
            Object.values(this.charts).forEach(chart => chart && chart.resize());
        }
    }
  },
};
</script>

<style scoped>
/* Removed .container style to allow container-fluid to work properly with Bootstrap */
.card {
    border: none;
}
</style>
