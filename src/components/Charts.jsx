import {
  PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer,
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  LineChart, Line,
} from "recharts";
import { formatMoney } from "../helpers";

const COLORS = ["#2563eb", "#38bdf8", "#10b981", "#f59e0b", "#8b5cf6", "#ef4444"];

// Pie chart: how much of the portfolio is in each category
export function AllocationPie(props) {
  const totals = {};
  props.investments.forEach((inv) => {
    totals[inv.category] = (totals[inv.category] || 0) + Number(inv.current_value);
  });
  const data = Object.keys(totals).map((cat) => ({ name: cat, value: totals[cat] }));

  return (
    <div className="chart-box">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie data={data} dataKey="value" nameKey="name" outerRadius={95} label>
            {data.map((item, index) => (
              <Cell key={item.name} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip formatter={(v) => formatMoney(v)} />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}

// Bar chart: invested vs current value for each investment
export function ComparisonBar(props) {
  const data = props.investments.map((inv) => ({
    name: inv.name,
    Invested: Number(inv.amount_invested),
    Current: Number(inv.current_value),
  }));

  return (
    <div className="chart-box">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip formatter={(v) => formatMoney(v)} />
          <Legend />
          <Bar dataKey="Invested" fill="#38bdf8" />
          <Bar dataKey="Current" fill="#2563eb" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

// Line chart: running total by purchase date (uses only your recorded data)
export function PerformanceLine(props) {
  const byDate = {};
  props.investments.forEach((inv) => {
    if (!byDate[inv.purchase_date]) {
      byDate[inv.purchase_date] = { date: inv.purchase_date, invested: 0, value: 0 };
    }
    byDate[inv.purchase_date].invested += Number(inv.amount_invested);
    byDate[inv.purchase_date].value += Number(inv.current_value);
  });

  const sorted = Object.values(byDate).sort((a, b) => a.date.localeCompare(b.date));

  let runningInvested = 0;
  let runningValue = 0;
  const data = sorted.map((row) => {
    runningInvested += row.invested;
    runningValue += row.value;
    return { date: row.date, Invested: runningInvested, "Current Value": runningValue };
  });

  return (
    <div className="chart-box">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="date" />
          <YAxis />
          <Tooltip formatter={(v) => formatMoney(v)} />
          <Legend />
          <Line type="monotone" dataKey="Invested" stroke="#38bdf8" strokeWidth={2} />
          <Line type="monotone" dataKey="Current Value" stroke="#2563eb" strokeWidth={2} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}