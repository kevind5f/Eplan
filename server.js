import app from './config/app.js';
import authMiddleware from './middleware/auth.js';
import authRoutes from './routes/authRoutes.js';
import userRoutes from './routes/userRoutes.js';
import accountsRoutes from './routes/accountsRoutes.js';
import movementsRoutes from './routes/movementsRoutes.js';
import budgetsRoutes from './routes/budgetsRoutes.js';
import goalsRoutes from './routes/goalsRoutes.js';
import debtsRoutes from './routes/debtsRoutes.js';
import categoriesRoutes from './routes/categoriesRoutes.js';
import currenciesRoutes from './routes/currenciesRoutes.js';
import totalsRoutes from './routes/totalsRoutes.js';

const PORT = 3000;

app.use(authMiddleware);

app.use('/api', authRoutes);
app.use('/api/user', userRoutes);
app.use('/api/accounts', accountsRoutes);
app.use('/api/movements', movementsRoutes);
app.use('/api/budgets', budgetsRoutes);
app.use('/api/goals', goalsRoutes);
app.use('/api/debts', debtsRoutes);
app.use('/api/categories', categoriesRoutes);
app.use('/api/currencies', currenciesRoutes);
app.use('/api/totals', totalsRoutes);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
