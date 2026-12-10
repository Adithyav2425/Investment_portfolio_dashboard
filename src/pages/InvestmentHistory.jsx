import { useState, useEffect } from "react";
import { supabase } from "../supabase";
import { formatMoney, getProfit, getReturnPercent, profitClass } from "../helpers";

const categories = [
  "Stocks",
  "Mutual Funds",
  "Fixed Deposits",
  "Gold",
  "Bonds",
  "Cryptocurrency",
];

function InvestmentHistory() {
  const [investments, setInvestments] = useState([]);
  const [category, setCategory] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadInvestments() {
      setLoading(true);
      setError("");

      let query = supabase
        .from("investments")
        .select("*")
        .order("purchase_date", { ascending: false });

      // Retrieve records based on the selected category
      if (category) {
        query = query.eq("category", category);
      }

      const { data, error } = await query;

      if (error) {
        console.error(error);
        setError("Failed to load history: " + error.message);
        setInvestments([]);
      } else {
        setInvestments(data);
      }
      setLoading(false);
    }
    loadInvestments();
  }, [category]);

  return (
    <main className="page">
      <div className="page-header">
        <h1 className="page-title">Investment History</h1>

        <select
          className="filter-select"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="">All Categories</option>
          {categories.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </div>

      {loading && <p className="status-text">Loading history...</p>}
      {error && <p className="message error">{error}</p>}

      {!loading && !error && investments.length === 0 && (
        <div className="empty-box">
          <h3>No records found</h3>
          <p>Add an investment or change the category filter.</p>
        </div>
      )}

      {investments.length > 0 && (
        <div className="table-wrapper">
          <table className="data-table">
            <thead>
              <tr>
                <th>Investment Name</th>
                <th>Category</th>
                <th>Amount Invested</th>
                <th>Current Value</th>
                <th>Profit / Loss</th>
                <th>Purchase Date</th>
              </tr>
            </thead>
            <tbody>
              {investments.map((inv) => {
                const profit = getProfit(inv);
                return (
                  <tr key={inv.id}>
                    <td>{inv.name}</td>
                    <td>{inv.category}</td>
                    <td>{formatMoney(inv.amount_invested)}</td>
                    <td>{formatMoney(inv.current_value)}</td>
                    <td className={profitClass(profit)}>
                      {formatMoney(profit)} ({getReturnPercent(inv).toFixed(2)}%)
                    </td>
                    <td>{inv.purchase_date}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </main>
  );
}

export default InvestmentHistory;