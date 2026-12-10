import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import "./App.css";
import { supabase } from "./supabase";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Investments from "./pages/Investments";
import AddInvestment from "./pages/AddInvestment";
import InvestmentHistory from "./pages/InvestmentHistory";
import Analytics from "./pages/Analytics";
import Login from "./pages/Login";
import Signup from "./pages/Signup";

function App() {
  // session = the logged-in user's info (null when logged out)
  const [session, setSession] = useState(null);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    // 1. When the page loads/refreshes, check if the user is already logged in
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setChecking(false);
    });

    // 2. Listen for login / logout events
    const { data: listener } = supabase.auth.onAuthStateChange(
      (_event, newSession) => {
        setSession(newSession);
      }
    );

    return () => listener.subscription.unsubscribe();
  }, []);

  if (checking) {
    return <p className="status-text">Loading...</p>;
  }

  return (
    <BrowserRouter>
      {session ? (
        <>
          <Navbar email={session.user.email} />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/investments" element={<Investments />} />
            <Route path="/add" element={<AddInvestment />} />
            <Route path="/edit/:id" element={<AddInvestment />} />
            <Route path="/history" element={<InvestmentHistory />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </>
      ) : (
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="*" element={<Navigate to="/login" />} />
        </Routes>
      )}
    </BrowserRouter>
  );
}

export default App;