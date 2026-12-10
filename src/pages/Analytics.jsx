import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { supabase } from "../supabase";
import { AllocationPie, ComparisonBar, PerformanceLine } from "../components/Charts";

function Analytics() {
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

  if (loading) return <p className="status-text">Loading analytics...</p>;
  if (error) return <p className="status-text message error">{error}</p>;

  if (investments.length === 0) {
    return (
      <main className="page">
        <h1 className="page-title">Portfolio Analytics</h1>
        <div className="empty-box">
          <h3>No data to analyse</h3>
          <p>Add some investments to see charts.</p>
          <Link to="/add" className="btn-primary link-button">+ Add Investment</Link>
        </div>
      </main>
    );
  }

  return (
    <main className="page">
      <h1 className="page-title">Portfolio Analytics</h1>

      <div className="chart-grid">
        <section className="panel">
          <h3>Asset Allocation (by current value)</h3>
          <AllocationPie investments={investments} />
        </section>

        <section className="panel">
          <h3>Invested vs Current Value</h3>
          <ComparisonBar investments={investments} />
        </section>
      </div>

      <section className="panel">
        <h3>Portfolio Performance Over Time</h3>
        <PerformanceLine investments={investments} />
        <p className="note">
          Based on purchase dates and the current values you entered manually.
          This is not live market data.
        </p>
      </section>
    </main>
  );
}

export default Analytics;