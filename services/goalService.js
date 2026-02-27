import db from '../models/db.js';

export function listGoals() {
  return db.goals;
}

export function createGoal({ title, targetAmount, saved }) {
  if (!title || !targetAmount) return null;
  const goal = { id: `g${db.goals.length + 1}`, title, targetAmount, saved: saved || 0 };
  db.goals.push(goal);
  return goal;
}

export function updateGoal(id, data) {
  const goal = db.goals.find(g => g.id === id);
  if (!goal) return null;
  Object.assign(goal, data);
  return goal;
}

export function deleteGoal(id) {
  const index = db.goals.findIndex(g => g.id === id);
  if (index === -1) return false;
  db.goals.splice(index, 1);
  return true;
}
