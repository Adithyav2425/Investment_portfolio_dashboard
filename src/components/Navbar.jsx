import { NavLink } from "react-router-dom";
import { supabase } from "../supabase";

function Navbar(props) {
  async function handleLogout() {
    await supabase.auth.signOut();
  }

  return (
    <nav className="navbar">
      <h2>📈 PortfolioTracker</h2>

      <div className="navbar-links">
        <NavLink to="/" end>Dashboard</NavLink>
        <NavLink to="/investments">Investments</NavLink>
        <NavLink to="/add">Add Investment</NavLink>
        <NavLink to="/history">History</NavLink>
        <NavLink to="/analytics">Analytics</NavLink>
      </div>

      <div className="navbar-user">
        <span>{props.email}</span>
        <button onClick={handleLogout}>Logout</button>
      </div>
    </nav>
  );
}

export default Navbar;