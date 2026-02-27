<template>
  <div class="container-fluid p-4" id="report-content">
    <div class="d-flex justify-content-between align-items-center mb-4">
      <h2>Reportes</h2>
      <div class="btn-group">
        <button class="btn btn-primary" @click="exportReport">
          <i class="bi bi-file-earmark-spreadsheet me-2"></i> CSV
        </button>
        <button class="btn btn-danger" @click="exportToPDF">
          <i class="bi bi-file-pdf me-2"></i> PDF
        </button>
        <button class="btn btn-info text-white" @click="exportToImage">
          <i class="bi bi-image me-2"></i> Imagen
        </button>
      </div>
    </div>
    <div class="row mb-4">
      <div class="col-md-6 mb-4">
        <div class="card shadow-sm h-100">
            <div class="card-body">
                <div id="chart-trend" style="height: 300px;"></div>
            </div>
        </div>
      </div>
      <div class="col-md-6 mb-4">
        <div class="card shadow-sm h-100">
            <div class="card-body">
                <div id="chart-comparison" style="height: 300px;"></div>
            </div>
        </div>
      </div>
    </div>
    
    <div class="row">
        <div class="col-md-4 mb-4">
            <div class="card shadow-sm h-100">
                <div class="card-header bg-white fw-bold">Presupuestos Superados</div>
                <ul class="list-group list-group-flush">
                    <li v-for="budget in exceededBudgets" :key="budget.id" class="list-group-item d-flex justify-content-between align-items-center">
                        {{ budget.category }}
                        <span class="badge bg-danger rounded-pill">{{ formatCurrency(budget.spent) }} / {{ formatCurrency(budget.limit) }}</span>
                    </li>
                    <li v-if="exceededBudgets.length === 0" class="list-group-item text-muted text-center">
                        Todo en orden
                    </li>
                </ul>
            </div>
        </div>
        
        <div class="col-md-4 mb-4">
            <div class="card shadow-sm h-100">
                <div class="card-header bg-white fw-bold">Metas de Ahorro</div>
                <ul class="list-group list-group-flush">
                    <li v-for="goal in goals" :key="goal.id" class="list-group-item">
                        <div class="d-flex justify-content-between mb-1">
                            <span>{{ goal.title }}</span>
                            <small>{{ formatCurrency(goal.saved) }} / {{ formatCurrency(goal.targetAmount) }}</small>
                        </div>
                        <div class="progress" style="height: 5px;">
                            <div class="progress-bar bg-success" :style="{ width: (goal.saved / goal.targetAmount * 100) + '%' }"></div>
                        </div>
                    </li>
                     <li v-if="goals.length === 0" class="list-group-item text-muted text-center">
                        Sin metas
                    </li>
                </ul>
            </div>
        </div>
        
        <div class="col-md-4 mb-4">
             <div class="card shadow-sm h-100">
                <div class="card-header bg-white fw-bold">Resumen de Deudas</div>
                <ul class="list-group list-group-flush">
                    <li v-for="debt in debts" :key="debt.id" class="list-group-item">
                        <div class="fw-bold">{{ debt.creditor }}</div>
                        <div class="small text-muted">Total: {{ formatCurrency(debt.amount) }}</div>
                        <div class="small text-muted">Mensual: {{ formatCurrency(debt.monthlyPayment) }}</div>
                    </li>
                     <li v-if="debts.length === 0" class="list-group-item text-muted text-center">
                        Sin deudas
                    </li>
                </ul>
            </div>
        </div>
    </div>
  </div>
</template>

<script>
import * as echarts from 'echarts';
import axios from 'axios';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

export default {
  name: 'Reports',
  data() {
    return {
      budgets: [],
      goals: [],
      debts: [],
      movements: []
    };
  },
  computed: {
    exceededBudgets() {
        return this.budgets.filter(b => b.spent > b.limit);
    }
  },
  async mounted() {
    await this.fetchData();
    this.renderTrendChart();
    this.renderComparisonChart();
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
        const [budgetsRes, goalsRes, debtsRes, totalsRes] = await Promise.all([
             axios.get('/api/budgets'),
             axios.get('/api/goals'),
             axios.get('/api/debts'),
             axios.get('/api/totals')
        ]);
        
        this.budgets = budgetsRes.data;
        this.goals = goalsRes.data;
        this.debts = debtsRes.data;
        this.movements = totalsRes.data.movements;
      } catch (error) {
        console.error('Error al obtener datos del backend:', error);
      }
    },
    renderTrendChart() {
      const chartDom = document.getElementById('chart-trend');
      if(!chartDom) return;
      const chart = echarts.init(chartDom);
      
      // Basic mock logic for trend based on movements if available, otherwise mock
      const option = {
        title: { text: 'Tendencia Mensual' },
        tooltip: { trigger: 'axis' },
        legend: { bottom: 0 },
        xAxis: { data: ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun'] },
        yAxis: {},
        grid: { left: '3%', right: '4%', bottom: '10%', containLabel: true },
        series: [
          { name: 'Ingresos', type: 'line', data: [300, 400, 500, 600, 550, 700], smooth: true, itemStyle: { color: '#28a745' } },
          { name: 'Egresos', type: 'line', data: [200, 300, 400, 350, 450, 400], smooth: true, itemStyle: { color: '#dc3545' } }
        ]
      };
      chart.setOption(option);
      this.charts = { ...this.charts, trend: chart };
    },
    renderComparisonChart() {
      const chartDom = document.getElementById('chart-comparison');
      if(!chartDom) return;
      const chart = echarts.init(chartDom);
      const option = {
        title: { text: 'Comparativo de Periodos' },
        tooltip: { trigger: 'axis' },
        legend: { bottom: 0 },
        xAxis: { data: ['Periodo Anterior', 'Periodo Actual'] },
        yAxis: {},
        grid: { left: '3%', right: '4%', bottom: '10%', containLabel: true },
        series: [
          { name: 'Ingresos', type: 'bar', data: [700, 800], itemStyle: { color: '#28a745' } },
          { name: 'Egresos', type: 'bar', data: [600, 700], itemStyle: { color: '#dc3545' } }
        ]
      };
      chart.setOption(option);
      this.charts = { ...this.charts, comparison: chart };
    },
    exportReport() {
      const headers = ['Tipo', 'Descripción', 'Monto Total', 'Estado/Progreso'];
      const rows = [];

      // Presupuestos
      this.budgets.forEach(b => {
        const status = b.spent > b.limit ? 'Excedido' : 'OK';
        rows.push(['Presupuesto', b.category, `${b.spent}/${b.limit}`, status]);
      });

      // Metas
      this.goals.forEach(g => {
        rows.push(['Meta', g.title, `${g.saved}/${g.targetAmount}`, `${((g.saved/g.targetAmount)*100).toFixed(1)}%`]);
      });

      // Deudas
      this.debts.forEach(d => {
        rows.push(['Deuda', d.creditor, d.amount, `Pago mensual: ${d.monthlyPayment}`]);
      });

      let csvContent = "data:text/csv;charset=utf-8,";
      csvContent += headers.join(",") + "\n";
      rows.forEach(row => {
        csvContent += row.join(",") + "\n";
      });

      const encodedUri = encodeURI(csvContent);
      const link = document.createElement("a");
      link.setAttribute("href", encodedUri);
      link.setAttribute("download", "reporte_financiero.csv");
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    },
    async exportToPDF() {
      const element = document.getElementById('report-content');
      const canvas = await html2canvas(element);
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      const imgProps = pdf.getImageProperties(imgData);
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
      
      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
      pdf.save('reporte_financiero.pdf');
    },
    async exportToImage() {
      const element = document.getElementById('report-content');
      const canvas = await html2canvas(element);
      const link = document.createElement('a');
      link.download = 'reporte_financiero.png';
      link.href = canvas.toDataURL();
      link.click();
    },
    handleResize() {
         if (this.charts) {
            Object.values(this.charts).forEach(chart => chart && chart.resize());
        }
    }
  }
};
</script>
