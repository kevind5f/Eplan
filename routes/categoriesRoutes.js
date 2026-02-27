import { Router } from 'express';
import { getAll, create, remove, addCategoryTag, removeCategoryTag } from '../controllers/categoriesController.js';

const router = Router();
router.get('/', getAll);
router.post('/', create);
router.delete('/:id', remove);
router.post('/:id/tags', addCategoryTag);
router.delete('/:id/tags/:tag', removeCategoryTag);
export default router;
