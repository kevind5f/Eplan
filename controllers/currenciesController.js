import { listCurrencies, createCurrency, deleteCurrency } from '../services/currencyService.js';

export function getAll(req, res) {
  res.json(listCurrencies());
}

export function create(req, res) {
  const created = createCurrency(req.body || {});
  if (!created) return res.status(400).json({ message: 'Code and symbol are required' });
  res.status(201).json(created);
}

export function remove(req, res) {
  const ok = deleteCurrency(req.params.id);
  if (!ok) return res.status(404).json({ message: 'Currency not found' });
  res.status(204).send();
}
