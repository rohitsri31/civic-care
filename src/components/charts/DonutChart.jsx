export default function DonutChart({ data }) {
  const total = data.reduce((a, b) => a + b.count, 0);
  let cumulative = 0;
  const r = 48;
  const cx = 60;
  const cy = 60;
  const stroke = 14;
  const circumference = 2 * Math.PI * r;

  return (
    <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
      <svg width="120" height="120" viewBox="0 0 120 120">
        <circle cx={cx} cy={cy} r={r} fill="none" stroke="#1e1e1e" strokeWidth={stroke} />
        {data.map((d, i) => {
          const offset = circumference * (1 - cumulative / total);
          const dashLen = (d.count / total) * circumference;
          const el = (
            <circle
              key={i}
              cx={cx}
              cy={cy}
              r={r}
              fill="none"
              stroke={d.color}
              strokeWidth={stroke}
              strokeDasharray={`${dashLen} ${circumference - dashLen}`}
              strokeDashoffset={offset}
              style={{ transform: "rotate(-90deg)", transformOrigin: "60px 60px", transition: "stroke-dasharray 0.8s ease" }}
            />
          );
          cumulative += d.count;
          return el;
        })}
        <text x={cx} y={cy - 6} textAnchor="middle" fill="#fff" fontSize="18" fontWeight="700" fontFamily="'Space Mono', monospace">
          {total}
        </text>
        <text x={cx} y={cy + 10} textAnchor="middle" fill="#666" fontSize="8" fontFamily="'Space Mono', monospace">
          TOTAL
        </text>
      </svg>

      <div style={{ display: "flex", flexDirection: "column", gap: "5px" }}>
        {data.map((d) => (
          <div key={d.dept} style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: d.color, flexShrink: 0 }} />
            <span style={{ fontSize: "11px", color: "#aaa", fontFamily: "'Space Mono', monospace", whiteSpace: "nowrap" }}>{d.dept}</span>
            <span style={{ fontSize: "11px", color: "#fff", marginLeft: "auto", paddingLeft: "8px", fontFamily: "'Space Mono', monospace" }}>{d.count}</span>
          </div>
        ))}
      </div>
    </div>
  );
}