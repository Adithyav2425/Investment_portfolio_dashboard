import { formatMoney, getProfit, getReturnPercent, profitClass } from "../helpers";

function InvestmentCard(props) {
  const inv = props.investment;
  const profit = getProfit(inv);
  const returnPercent = getReturnPercent(inv);

  return (
    <div className="investment-card">
      <span className="category-badge">{inv.category}</span>
      <h3>{inv.name}</h3>

      <div className="investment-row">
        <span>Invested</span>
        <strong>{formatMoney(inv.amount_invested)}</strong>
      </div>
      <div className="investment-row">
        <span>Current Value</span>
        <strong>{formatMoney(inv.current_value)}</strong>
      </div>
      <div className="investment-row">
        <span>Quantity</span>
        <strong>{Number(inv.quantity)}</strong>
      </div>
      <div className="investment-row">
        <span>Purchased</span>
        <strong>{inv.purchase_date}</strong>
      </div>
      <div className="investment-row">
        <span>Profit / Loss</span>
        <strong className={profitClass(profit)}>
          {formatMoney(profit)} ({returnPercent.toFixed(2)}%)
        </strong>
      </div>

      <div className="card-buttons">
        <button className="btn-small" onClick={() => props.onEdit(inv.id)}>
          Edit
        </button>
        <button className="btn-small btn-danger" onClick={() => props.onDelete(inv.id)}>
          Delete
        </button>
      </div>
    </div>
  );
}

export default InvestmentCard;