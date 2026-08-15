// Mirrors backend/src/services/commissionService.js for instant client-side
// estimates (e.g. showing "you'd earn ~₹X" before a sale is finalized).
export function estimateCommission(salePrice, rate = 1.5) {
  return Math.round((salePrice * rate) / 100);
}
