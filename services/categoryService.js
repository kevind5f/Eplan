import db from '../models/db.js';

export function listCategories() {
  return db.categories;
}

export function createCategory({ type, name }) {
  if (!type || !name) return null;
  const category = { id: `c${Date.now()}`, name, type, tags: [] };
  db.categories.push(category);
  return category;
}

export function deleteCategory(id) {
  const index = db.categories.findIndex(c => c.id === id);
  if (index === -1) return false;
  db.categories.splice(index, 1);
  return true;
}

export function addTag(id, tag) {
  const category = db.categories.find(c => c.id === id);
  if (!category) return null;
  category.tags.push(tag);
  return category;
}

export function removeTag(id, tag) {
  const category = db.categories.find(c => c.id === id);
  if (!category) return null;
  const idx = category.tags.indexOf(tag);
  if (idx === -1) return undefined;
  category.tags.splice(idx, 1);
  return true;
}
