import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { supabase } from "../supabase";
import InvestmentCard from "../components/InvestmentCard";

function Investments() {
  const [investments, setInvestments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  async function loadInvestments() {
    const { data, error } = await supabase
      .from("investments")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      console.error(error);
      setError("Failed to load investments: " + error.message);
    } else {
      setInvestments(data);
    }
    setLoading(false);
  }

  useEffect(() => {
    loadInvestments();
  }, []);

  async function handleDelete(id) {
    const sure = window.confirm("Are you sure you want to delete this investment?");
    if (!sure) return;

    const { error } = await supabase.from("investments").delete().eq("id", id);

    if (error) {
      console.error(error);
      alert("Delete failed: " + error.message);
      return;
    }
    loadInvestments(); // reload the list
  }

  function handleEdit(id) {
    navigate("/edit/" + id);
  }

  return (
    <main className="page">
      <div className="page-header">
        <h1 className="page-title">My Investments</h1>
        <Link to="/add" className="btn-primary link-button">+ Add Investment</Link>
      </div>

      {loading && <p className="status-text">Loading investments...</p>}
      {error && <p className="message error">{error}</p>}

      {!loading && !error && investments.length === 0 && (
        <div className="empty-box">
          <h3>No investments yet</h3>
          <p>Click "Add Investment" to record your first one.</p>
        </div>
      )}

      <div className="investment-grid">
        {investments.map((inv) => (
          <InvestmentCard
            key={inv.id}
            investment={inv}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        ))}
      </div>
    </main>
  );
}

export default Investments;