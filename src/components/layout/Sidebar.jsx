const MENU = [
  { id: "dashboard", label: "Dashboard", icon: "📊" },
  { id: "complaints", label: "Complaints", icon: "📝" },
  { id: "analytics", label: "Analytics", icon: "📈" },
  { id: "departments", label: "Departments", icon: "🏢" },
  { id: "settings", label: "Settings", icon: "⚙️" },
];

export default function Sidebar({ activeTab, setActiveTab }) {
  return (
    <div
      style={{
        width: "240px",
        borderRight: "1px solid #1a1a1a",
        background: "#0b0b0b",
        padding: "20px 14px",
      }}
    >
      <div
        style={{
          fontSize: "11px",
          color: "#666",
          marginBottom: "14px",
          fontFamily: "'Space Mono', monospace",
          textTransform: "uppercase",
          letterSpacing: "0.08em",
        }}
      >
        Navigation
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
        {MENU.map((item) => {
          const active = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              style={{
                width: "100%",
                textAlign: "left",
                background: active ? "#111" : "transparent",
                color: active ? "#fff" : "#999",
                border: active ? "1px solid #222" : "1px solid transparent",
                borderRadius: "12px",
                padding: "12px 14px",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: "10px",
                fontSize: "14px",
                fontWeight: active ? "700" : "500",
              }}
            >
              <span>{item.icon}</span>
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}