import { useState, useEffect } from "react";
import api from "../../api/api";
import { DEPT_DATA } from "../../data/deptData"; // fallback

export default function DepartmentsTab() {
  const [deptData, setDeptData] = useState(DEPT_DATA);
  const [loading,  setLoading]  = useState(true);

  useEffect(() => {
    api.get("/analytics/by-department")
      .then((res) => {
        if (res.data?.length) setDeptData(res.data);
      })
      .catch(() => {}) // keep static fallback
      .finally(() => setLoading(false));
  }, []);

  const max = Math.max(...deptData.map((d) => d.count), 1);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
      <div>
        <h1 style={{ margin: 0, fontSize: "28px", fontWeight: "800" }}>Departments</h1>
        <p style={{ margin: "6px 0 0", color: "#777", fontSize: "13px" }}>
          Department workload and distribution.{" "}
          {loading && <span style={{ color: "#5b7cf6" }}>Loading live data…</span>}
        </p>
      </div>

      <div style={{ background: "#111", border: "1px solid #1e1e1e", borderRadius: "16px", padding: "20px", display: "flex", flexDirection: "column", gap: "16px" }}>
        {deptData.map((d) => (
          <div key={d.dept}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px", fontSize: "13px" }}>
              <span style={{ color: "#ddd" }}>{d.dept}</span>
              <span style={{ color: "#fff", fontFamily: "'Space Mono', monospace" }}>
                {d.count} complaint{d.count !== 1 ? "s" : ""}
              </span>
            </div>
            <div style={{ width: "100%", height: "10px", background: "#1a1a1a", borderRadius: "999px", overflow: "hidden" }}>
              <div style={{
                width: `${(d.count / max) * 100}%`, height: "100%",
                background: d.color || "#5b7cf6", borderRadius: "999px",
                transition: "width 0.5s ease",
              }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
