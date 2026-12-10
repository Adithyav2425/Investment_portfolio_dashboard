// Shows a number as Indian Rupees, e.g. ₹12,500.50
export function formatMoney(value) {
  return "₹" + Number(value).toLocaleString("en-IN", { maximumFractionDigits: 2 });
}

// Profit/Loss = Current Value - Amount Invested
export function getProfit(investment) {
  return Number(investment.current_value) - Number(investment.amount_invested);
}

// Return % = (Profit/Loss / Amount Invested) x 100
export function getReturnPercent(investment) {
  const invested = Number(investment.amount_invested);
  if (invested === 0) return 0;
  return (getProfit(investment) / invested) * 100;
}

// Returns a CSS class name: green for profit, red for loss
export function profitClass(value) {
  if (value > 0) return "positive";
  if (value < 0) return "negative";
  return "";
}