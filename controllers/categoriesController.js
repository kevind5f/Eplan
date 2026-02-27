import { listCategories, createCategory, deleteCategory, addTag, removeTag } from '../services/categoryService.js';

export function getAll(req, res) {
  res.json(listCategories());
}

export function create(req, res) {
  const created = createCategory(req.body || {});
  if (!created) return res.status(400).json({ message: 'Invalid category type or name' });
  res.status(201).json(created);
}

export function remove(req, res) {
  const ok = deleteCategory(req.params.id);
  if (!ok) return res.status(404).json({ message: 'Category not found' });
  res.status(204).send();
}

export function addCategoryTag(req, res) {
  const category = addTag(req.params.id, req.body.tag);
  if (!category) return res.status(404).json({ message: 'Category not found' });
  res.status(201).json(category);
}

export function removeCategoryTag(req, res) {
  const ok = removeTag(req.params.id, req.params.tag);
  if (ok === null) return res.status(404).json({ message: 'Category not found' });
  if (ok === undefined) return res.status(404).json({ message: 'Tag not found' });
  res.status(204).send();
}
