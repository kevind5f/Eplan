import bcrypt from 'bcrypt';

// Simulated database
const db = {
  users: [
    {
      id: 'u1',
      name: 'Usuario Demo',
      email: 'demo@example.com',
      cci: '12345678901234567890',
      phone: '1234567890',
      passwordHash: await bcrypt.hash('password', 10),
    },
  ],
  accounts: [
    { id: 'a1', name: 'Cuenta Corriente', type: 'Corriente', initialBalance: 1200, active: true, isSavings: false, balance: 1200 },
    { id: 'a2', name: 'Ahorros', type: 'Ahorro', initialBalance: 800, active: true, isSavings: true, balance: 800 },
    { id: 'a3', name: 'Billetera', type: 'Efectivo', initialBalance: 200, active: true, isSavings: false, balance: 150 },
    { id: 'a4', name: 'Tarjeta Crédito Gold', type: 'Crédito', initialBalance: 0, active: true, isSavings: false, balance: -450 }
  ],
  movements: [
    { id: 'm1', date: '2025-06-01', amount: 2000, type: 'INGRESO', category: 'Sueldo', accountId: 'a1', description: 'Sueldo junio', tags: ['Trabajo'] },
    { id: 'm2', date: '2025-06-05', amount: 120, type: 'EGRESO', category: 'Comida', accountId: 'a1', description: 'Supermercado', tags: ['Supermercado'] },
    { id: 'm3', date: '2025-06-12', amount: 60, type: 'EGRESO', category: 'Transporte', accountId: 'a3', description: 'Taxi al centro', tags: ['Taxi'] },
    { id: 'm4', date: '2025-07-01', amount: 2000, type: 'INGRESO', category: 'Sueldo', accountId: 'a1', description: 'Sueldo julio', tags: ['Trabajo'] },
    { id: 'm5', date: '2025-07-03', amount: 300, type: 'EGRESO', category: 'Renta', accountId: 'a1', description: 'Renta vivienda', tags: [] },
    { id: 'm6', date: '2025-08-01', amount: 2000, type: 'INGRESO', category: 'Sueldo', accountId: 'a1', description: 'Sueldo agosto', tags: ['Trabajo'] },
    { id: 'm7', date: '2025-08-10', amount: 150, type: 'EGRESO', category: 'Comida', accountId: 'a4', description: 'Cena con amigos', tags: ['Restaurante'] },
    { id: 'm8', date: '2025-08-15', amount: 200, type: 'INGRESO', category: 'Intereses', accountId: 'a2', description: 'Intereses ahorros', tags: ['Banco'] },
    { id: 'm9', date: '2025-08-20', amount: 50, type: 'EGRESO', category: 'Entretenimiento', accountId: 'a3', description: 'Cine', tags: [] },
    { id: 'm10', date: '2025-08-25', amount: 300, type: 'EGRESO', category: 'Comida', accountId: 'a4', description: 'Compra semanal', tags: ['Supermercado'] },
    { id: 'm11', date: '2025-09-01', amount: 2000, type: 'INGRESO', category: 'Sueldo', accountId: 'a1', description: 'Sueldo septiembre', tags: ['Trabajo'] },
    { id: 'm12', date: '2025-09-05', amount: 80, type: 'EGRESO', category: 'Transporte', accountId: 'a3', description: 'Recarga tarjeta bus', tags: ['Bus'] },
    { id: 'm13', date: '2025-09-15', amount: 1200, type: 'EGRESO', category: 'Renta', accountId: 'a1', description: 'Renta vivienda', tags: [] },
    { id: 'm14', date: '2025-09-20', amount: 100, type: 'INGRESO', category: 'Sueldo', accountId: 'a3', description: 'Venta de garage', tags: ['Extra'] }
  ],
  budgets: [
    { id: 'b1', category: 'Comida', limit: 400, period: 'monthly', spent: 450 },
    { id: 'b2', category: 'Transporte', limit: 150, period: 'monthly', spent: 140 },
    { id: 'b3', category: 'Entretenimiento', limit: 200, period: 'monthly', spent: 220 },
    { id: 'b4', category: 'Renta', limit: 1200, period: 'monthly', spent: 1200 }
  ],
  goals: [
    { id: 'g1', title: 'Vacaciones 2026', targetAmount: 2000, saved: 450 },
    { id: 'g2', title: 'Fondo emergencia', targetAmount: 5000, saved: 800 },
    { id: 'g3', title: 'Comprar Laptop', targetAmount: 3000, saved: 1500 }
  ],
  debts: [
    { id: 'd1', creditor: 'Banco X', amount: 1200, monthlyPayment: 100, termMonths: 12 },
    { id: 'd2', creditor: 'Tarjeta Y', amount: 450, monthlyPayment: 75, termMonths: 6 },
    { id: 'd3', creditor: 'Préstamo Familiar', amount: 1000, monthlyPayment: 50, termMonths: 20 }
  ],
  categories: [
    { id: 'c1', name: 'Sueldo', type: 'income', tags: ['Trabajo', 'Extra'] },
    { id: 'c2', name: 'Intereses', type: 'income', tags: ['Banco'] },
    { id: 'c3', name: 'Comida', type: 'expense', tags: ['Supermercado', 'Restaurante'] },
    { id: 'c4', name: 'Transporte', type: 'expense', tags: ['Taxi', 'Bus'] },
    { id: 'c5', name: 'Renta', type: 'expense', tags: [] },
    { id: 'c6', name: 'Entretenimiento', type: 'expense', tags: [] }
  ],
  currencies: [
    { id: 'cur1', code: 'PEN', symbol: 'S/' },
    { id: 'cur2', code: 'USD', symbol: '$' }
  ]
};

export default db;