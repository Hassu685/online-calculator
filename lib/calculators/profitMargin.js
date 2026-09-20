// Profit, profit margin and markup.
import { roundTo } from '../format.js';
import { fail, readFields } from './shared.js';

export function calculateProfitMargin({ revenue, cost }) {
  const { values, errors, hasErrors } = readFields({
    revenue: [revenue, { label: 'revenue or selling price', positive: true }],
    cost: [cost, { label: 'cost', min: 0 }],
  });
  if (hasErrors) return fail(errors);

  const profit = values.revenue - values.cost;
  const margin = (profit / values.revenue) * 100;
  const markup = values.cost > 0 ? (profit / values.cost) * 100 : null; // undefined when cost is zero

  return {
    ok: true,
    revenue: values.revenue,
    cost: values.cost,
    profit: roundTo(profit, 2),
    isLoss: profit < 0,
    isBreakEven: profit === 0,
    marginPercent: roundTo(margin, 2),
    markupPercent: markup === null ? null : roundTo(markup, 2),
  };
}
