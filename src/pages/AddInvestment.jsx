import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { supabase } from "../supabase";

const categories = [
  "Stocks",
  "Mutual Funds",
  "Fixed Deposits",
  "Gold",
  "Bonds",
  "Cryptocurrency",
];

const emptyForm = {
  name: "",
  category: "",
  amount_invested: "",
  current_value: "",
  quantity: "",
  purchase_date: "",
};

function AddInvestment() {
  const { id } = useParams(); // has a value only on the /edit/:id page
  const navigate = useNavigate();
  const isEdit = Boolean(id);

  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [saving, setSaving] = useState(false);

  const today = new Date().toISOString().split("T")[0];

  // When editing, load the existing record into the form
  useEffect(() => {
    if (!isEdit) return;

    async function loadInvestment() {
      const { data, error } = await supabase
        .from("investments")
        .select("*")
        .eq("id", id)
        .single();

      if (error) {
        setError("Could not load investment: " + error.message);
        return;
      }
      setForm({
        name: data.name,
        category: data.category,
        amount_invested: data.amount_invested,
        current_value: data.current_value,
        quantity: data.quantity,
        purchase_date: data.purchase_date,
      });
    }
    loadInvestment();
  }, [id, isEdit]);

  // One function updates whichever field the user is typing in
  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  // Returns an error message, or "" if everything is valid
  function validate() {
    if (!form.name.trim()) return "Please enter the investment name";
    if (!form.category) return "Please select a category";
    if (form.amount_invested === "" || Number(form.amount_invested) <= 0)
      return "Amount invested must be greater than 0";
    if (form.current_value === "" || Number(form.current_value) < 0)
      return "Current value cannot be negative";
    if (form.quantity === "" || Number(form.quantity) <= 0)
      return "Quantity must be greater than 0";
    if (!form.purchase_date) return "Please select the purchase date";
    if (form.purchase_date > today) return "Purchase date cannot be in the future";
    return "";
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setSuccess("");

    const problem = validate();
    if (problem) {
      setError(problem);
      return;
    }

    const record = {
      name: form.name.trim(),
      category: form.category,
      amount_invested: Number(form.amount_invested),
      current_value: Number(form.current_value),
      quantity: Number(form.quantity),
      purchase_date: form.purchase_date,
    };

    setSaving(true);

    if (isEdit) {
      const { error } = await supabase.from("investments").update(record).eq("id", id);
      setSaving(false);
      if (error) {
        console.error(error);
        setError("Update failed: " + error.message);
        return;
      }
      navigate("/investments");
    } else {
      // user_id is filled in automatically by the database
      const { error } = await supabase.from("investments").insert([record]);
      setSaving(false);
      if (error) {
        console.error(error);
        setError("Could not save: " + error.message);
        return;
      }
      setSuccess("Investment added successfully!");
      setForm(emptyForm);
    }
  }

  return (
    <main className="page narrow">
      <h1 className="page-title">{isEdit ? "Edit Investment" : "Add Investment"}</h1>

      <form className="form panel" onSubmit={handleSubmit}>
        <label htmlFor="name">Investment Name</label>
        <input
          id="name"
          name="name"
          type="text"
          value={form.name}
          onChange={handleChange}
          placeholder="e.g. Reliance Industries"
        />

        <label htmlFor="category">Category</label>
        <select id="category" name="category" value={form.category} onChange={handleChange}>
          <option value="">-- Select Category --</option>
          {categories.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>

        <label htmlFor="amount_invested">Amount Invested (₹)</label>
        <input
          id="amount_invested"
          name="amount_invested"
          type="number"
          min="0"
          step="0.01"
          value={form.amount_invested}
          onChange={handleChange}
          placeholder="Total amount you invested"
        />

        <label htmlFor="current_value">Current Market Value (₹)</label>
        <input
          id="current_value"
          name="current_value"
          type="number"
          min="0"
          step="0.01"
          value={form.current_value}
          onChange={handleChange}
          placeholder="Value you enter manually"
        />

        <label htmlFor="quantity">Quantity / Units</label>
        <input
          id="quantity"
          name="quantity"
          type="number"
          min="0"
          step="0.0001"
          value={form.quantity}
          onChange={handleChange}
          placeholder="Number of units"
        />

        <label htmlFor="purchase_date">Purchase Date</label>
        <input
          id="purchase_date"
          name="purchase_date"
          type="date"
          max={today}
          value={form.purchase_date}
          onChange={handleChange}
        />

        {error && <p className="message error">{error}</p>}
        {success && <p className="message success">{success}</p>}

        <button className="btn-primary" type="submit" disabled={saving}>
          {saving ? "Saving..." : isEdit ? "Update Investment" : "Add Investment"}
        </button>
      </form>
    </main>
  );
}

export default AddInvestment;