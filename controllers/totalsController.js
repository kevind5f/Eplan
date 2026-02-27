import { computeTotals } from '../services/totalsService.js';

export function getTotals(req, res) {
  const totals = computeTotals();
  res.json(totals);
}
