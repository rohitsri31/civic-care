export default function BarChart({ data }) {
  const maxVal = Math.max(...data.map((d) => Math.max(d.submitted, d.resolved)));

  return (
    <div style={{ display: "flex", alignItems: "flex-end", gap: "10px", height: "120px", padding: "0 4px" }}>
      {data.map((d) => (
        <div key={d.month} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: "3px" }}>
          <div style={{ width: "100%", display: "flex", gap: "2px", alignItems: "flex-end", height: "90px" }}>
            <div
              style={{
                flex: 1,
                background: "linear-gradient(180deg,#5b7cf6,#3b5bdb)",
                borderRadius: "3px 3px 0 0",
                height: `${(d.submitted / maxVal) * 90}px`,
                transition: "height 0.6s ease",
              }}
              title={`Submitted: ${d.submitted}`}
            />
            <div
              style={{
                flex: 1,
                background: "linear-gradient(180deg,#3ecf8e,#1aab6d)",
                borderRadius: "3px 3px 0 0",
                height: `${(d.resolved / maxVal) * 90}px`,
                transition: "height 0.6s ease",
              }}
              title={`Resolved: ${d.resolved}`}
            />
          </div>
          <span style={{ fontSize: "10px", color: "#888", fontFamily: "'Space Mono', monospace" }}>{d.month}</span>
        </div>
      ))}
    </div>
  );
}