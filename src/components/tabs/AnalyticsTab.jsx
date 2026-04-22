import { useState, useEffect } from "react";
import BarChart from "../charts/BarChart";
import DonutChart from "../charts/DonutChart";
import api from "../../api/api";

// Fallback static data while loading
import { MONTHLY_DATA } from "../../data/monthlyData";
import { DEPT_DATA }    from "../../data/deptData";

export default function AnalyticsTab() {
  const [monthlyData, setMonthlyData] = useState(MONTHLY_DATA);
  const [deptData,    setDeptData]    = useState(DEPT_DATA);
  const [insights,    setInsights]    = useState([]);
  const [loading,     setLoading]     = useState(true);

  useEffect(() => {
    Promise.all([
      api.get("/analytics/monthly"),
      api.get("/analytics/by-department"),
      api.get("/analytics/summary"),
    ]).then(([monthly, byDept, summary]) => {
      // Map monthly to shape BarChart expects: { month, submitted, resolved }
      if (monthly.data?.length) {
        setMonthlyData(monthly.data.map((d) => ({
          month:     d.month,
          submitted: d.total,
          resolved:  d.resolved,
        })));
      }

      if (byDept.data?.length) setDeptData(byDept.data);

      // Build dynamic insights
      const s = summary.summary || {};
      const resRate = s.total ? Math.round((s.resolved / s.total) * 100) : 0;
      setInsights([
        `Total complaints in system: ${s.total ?? "—"}.`,
        `Resolution rate: ${resRate}% (${s.resolved ?? 0} of ${s.total ?? 0} resolved).`,
        `Currently pending review: ${s.pending ?? 0} complaints.`,
        `Critical priority complaints: ${s.critical ?? 0} require immediate attention.`,
      ]);
    }).catch(() => {
      // Keep static fallback on error — no crash
    }).finally(() => setLoading(false));
  }, []);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
      <div>
        <h1 style={{ margin: 0, fontSize: "28px", fontWeight: "800" }}>Analytics</h1>
        <p style={{ margin: "6px 0 0", color: "#777", fontSize: "13px" }}>
          Visual trends and performance insights.{" "}
          {loading && <span style={{ color: "#5b7cf6" }}>Loading live data…</span>}
        </p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1.5fr 1fr", gap: "18px" }}>
        <div style={{ background: "#111", border: "1px solid #1e1e1e", borderRadius: "16px", padding: "20px" }}>
          <div style={{ fontSize: "13px", fontWeight: "700", marginBottom: "16px", fontFamily: "'Space Mono', monospace" }}>
            Submission vs Resolution Trend
          </div>
          <BarChart data={monthlyData} />
        </div>

        <div style={{ background: "#111", border: "1px solid #1e1e1e", borderRadius: "16px", padding: "20px" }}>
          <div style={{ fontSize: "13px", fontWeight: "700", marginBottom: "16px", fontFamily: "'Space Mono', monospace" }}>
            Department Load
          </div>
          <DonutChart data={deptData} />
        </div>
      </div>

      <div style={{ background: "#111", border: "1px solid #1e1e1e", borderRadius: "16px", padding: "20px" }}>
        <div style={{ fontSize: "13px", fontWeight: "700", marginBottom: "16px", fontFamily: "'Space Mono', monospace" }}>
          Quick Insights
        </div>
        <ul style={{ margin: 0, paddingLeft: "20px", color: "#bbb", lineHeight: 1.8 }}>
          {(insights.length ? insights : [
            "Highest complaint volume observed in February.",
            "Resolution count remains strong but lags submissions in peak months.",
            "Public Works currently carries the highest department load.",
            "Sanitation and Facilities show the best balance in case handling.",
          ]).map((text, i) => <li key={i}>{text}</li>)}
        </ul>
      </div>
    </div>
  );
}
