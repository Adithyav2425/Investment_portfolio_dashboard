import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { supabase } from "../supabase";
import { formatMoney, profitClass } from "../helpers";
import SummaryCard from "../components/SummaryCard";
import { AllocationPie, PerformanceLine } from "../components/Charts";

function Home() {
  const [investments, setInvestments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadInvestments() {
      const { data, error } = await supabase.from("investments").select("*");

      if (error) {
        console.error(error);
        setError("Failed to load data: " + error.message);
      } else {
        setInvestments(data);
      }
      setLoading(false);
    }
    loadInvestments();
  }, []);

  if (loading) return <p className="status-text">Loading dashboard...</p>;
  if (error) return <p className="status-text message error">{error}</p>;

  // ----- Calculations from the database records -----
  const totalInvested = investments.reduce((sum, i) => sum + Number(i.amount_invested), 0);
  const totalValue = investments.reduce((sum, i) => sum + Number(i.current_value), 0);
  const totalProfit = totalValue - totalInvested;
  const returnPercent = totalInvested === 0 ? 0 : (totalProfit / totalInvested) * 100;

  return (
    <main className="page">
      <h1 className="page-title">Dashboard</h1>

      {investments.length === 0 ? (
        <div className="empty-box">
          <h3>No investments yet</h3>
          <p>Add your first investment to see your portfolio summary.</p>
          <Link to="/add" className="btn-primary link-button">+ Add Investment</Link>
        </div>
      ) : (
        <>
          <div className="summary-grid">
            <SummaryCard title="Total Invested" value={formatMoney(totalInvested)} />
            <SummaryCard title="Current Portfolio Value" value={formatMoney(totalValue)} />
            <SummaryCard
              title="Total Profit / Loss"
              value={formatMoney(totalProfit)}
              tone={profitClass(totalProfit)}
            />
            <SummaryCard
              title="Overall Return"
              value={returnPercent.toFixed(2) + "%"}
              tone={profitClass(returnPercent)}
            />
            <SummaryCard title="Total Investments" value={investments.length} />
          </div>

          <div className="chart-grid">
            <section className="panel">
              <h3>Investment Distribution</h3>
              <AllocationPie investments={investments} />
            </section>

            <section className="panel">
              <h3>Portfolio Performance</h3>
              <PerformanceLine investments={investments} />
              <p className="note">
                Based on your recorded purchase dates and manually entered current values.
              </p>
            </section>
          </div>
        </>
      )}
    </main>
  );
}

export default Home;