import { Router } from 'express';
import { getCurrentUser, updateCurrentUser } from '../controllers/userController.js';

const router = Router();
router.get('/', getCurrentUser);
router.put('/', updateCurrentUser);
export default router;
