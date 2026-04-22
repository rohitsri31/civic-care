import StatCard from "../common/StatCard";
import BarChart from "../charts/BarChart";
import DonutChart from "../charts/DonutChart";
import { MONTHLY_DATA } from "../../data/monthlyData";
import { DEPT_DATA } from "../../data/deptData";
import Badge from "../common/Badge";
import { statusColor, statusBg, priorityColor, priorityBg } from "../../utils/colors";

export default function DashboardTab({ complaints, setActiveTab, setShowForm, setSelectedComplaint }) {
  const total = complaints.length;
  const resolved = complaints.filter((c) => c.status === "Resolved").length;
  const pending = complaints.filter((c) => c.status === "Pending").length;
  const inProgress = complaints.filter((c) => c.status === "In Progress").length;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "12px",
          flexWrap: "wrap",
        }}
      >
        <div>
          <h1 style={{ margin: 0, fontSize: "28px", fontWeight: "800" }}>Dashboard Overview</h1>
          <p style={{ margin: "6px 0 0", color: "#777", fontSize: "13px" }}>
            Monitor complaints, resolution progress and department workload.
          </p>
        </div>

        <button
          onClick={() => setShowForm(true)}
          style={{
            background: "linear-gradient(135deg,#5b7cf6,#3ecf8e)",
            color: "#000",
            border: "none",
            borderRadius: "12px",
            padding: "12px 16px",
            fontWeight: "800",
            cursor: "pointer",
          }}
        >
          + New Complaint
        </button>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "18px",
        }}
      >
        <StatCard label="Total Complaints" value={total} icon="📨" accent="#5b7cf6" delta="+12%" />
        <StatCard label="Resolved" value={resolved} icon="✅" accent="#3ecf8e" delta="+8%" />
        <StatCard label="Pending" value={pending} icon="⏳" accent="#f0a500" delta="-4%" />
        <StatCard label="In Progress" value={inProgress} icon="🛠️" accent="#e85d3f" delta="+3%" />
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1.4fr 1fr",
          gap: "18px",
        }}
      >
        <div
          style={{
            background: "#111",
            border: "1px solid #1e1e1e",
            borderRadius: "16px",
            padding: "20px",
          }}
        >
          <div
            style={{
              fontSize: "13px",
              fontWeight: "700",
              marginBottom: "16px",
              fontFamily: "'Space Mono', monospace",
            }}
          >
            Monthly Complaint Trends
          </div>
          <BarChart data={MONTHLY_DATA} />
        </div>

        <div
          style={{
            background: "#111",
            border: "1px solid #1e1e1e",
            borderRadius: "16px",
            padding: "20px",
          }}
        >
          <div
            style={{
              fontSize: "13px",
              fontWeight: "700",
              marginBottom: "16px",
              fontFamily: "'Space Mono', monospace",
            }}
          >
            Department Distribution
          </div>
          <DonutChart data={DEPT_DATA} />
        </div>
      </div>

      <div
        style={{
          background: "#111",
          border: "1px solid #1e1e1e",
          borderRadius: "16px",
          padding: "20px",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "16px",
          }}
        >
          <div
            style={{
              fontSize: "13px",
              fontWeight: "700",
              fontFamily: "'Space Mono', monospace",
            }}
          >
            Recent Complaints
          </div>

          <button
            onClick={() => setActiveTab("complaints")}
            style={{
              background: "transparent",
              color: "#5b7cf6",
              border: "none",
              cursor: "pointer",
              fontWeight: "700",
            }}
          >
            View All →
          </button>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          {complaints.slice(0, 5).map((c) => (
            <div
              key={c.id}
              onClick={() => setSelectedComplaint(c)}
              style={{
                background: "#0d0d0d",
                border: "1px solid #1e1e1e",
                borderRadius: "12px",
                padding: "14px",
                display: "grid",
                gridTemplateColumns: "1.2fr 1fr auto auto",
                gap: "12px",
                alignItems: "center",
                cursor: "pointer",
              }}
            >
              <div>
                <div style={{ fontSize: "13px", fontWeight: "700", color: "#fff" }}>{c.title}</div>
                <div
                  style={{
                    fontSize: "10px",
                    color: "#777",
                    fontFamily: "'Space Mono', monospace",
                    marginTop: "4px",
                  }}
                >
                  {c.id} • {c.dept}
                </div>
              </div>

              <div style={{ fontSize: "12px", color: "#aaa" }}>{c.category}</div>

              <Badge label={c.status} color={statusColor(c.status)} bg={statusBg(c.status)} />
              <Badge label={c.priority} color={priorityColor(c.priority)} bg={priorityBg(c.priority)} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}