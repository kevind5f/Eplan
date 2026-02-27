import { Router } from 'express';
import { getTotals } from '../controllers/totalsController.js';

const router = Router();
router.get('/', getTotals);
export default router;
