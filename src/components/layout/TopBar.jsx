import { useAuth } from "../../context/AuthContext";

export default function TopBar({ notifOpen, setNotifOpen, setSidebarOpen, notifications, user }) {
  const { logout } = useAuth();

  const unread = notifications.filter((n) => !n.isRead).length || notifications.length;

  return (
    <div
      style={{
        height: "72px",
        borderBottom: "1px solid #1a1a1a",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 24px",
        background: "#0d0d0d",
        position: "sticky",
        top: 0,
        zIndex: 50,
      }}
    >
      {/* Left — hamburger + branding */}
      <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
        <button
          onClick={() => setSidebarOpen((p) => !p)}
          style={{ background: "#111", color: "#fff", border: "1px solid #222", borderRadius: "10px", padding: "8px 12px", cursor: "pointer" }}
        >
          ☰
        </button>

        <div>
          <div style={{ fontSize: "18px", fontWeight: "800", color: "#fff" }}>Civic Care</div>
          <div style={{ fontSize: "11px", color: "#777", fontFamily: "'Space Mono', monospace", letterSpacing: "0.04em" }}>
            Smart Complaint Management Dashboard
          </div>
        </div>
      </div>

      {/* Right — notifications + user avatar + logout */}
      <div style={{ position: "relative", display: "flex", alignItems: "center", gap: "12px" }}>

        {/* Notification bell */}
        <button
          onClick={() => setNotifOpen((p) => !p)}
          style={{ background: "#111", color: "#fff", border: "1px solid #222", borderRadius: "10px", padding: "8px 12px", cursor: "pointer", position: "relative" }}
        >
          🔔
          {unread > 0 && (
            <span style={{
              position: "absolute", top: "-4px", right: "-4px",
              width: "16px", height: "16px", borderRadius: "50%",
              background: "#e85d3f", color: "#fff", fontSize: "10px",
              display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "700",
            }}>
              {unread}
            </span>
          )}
        </button>

        {/* User avatar + name */}
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <div style={{
            width: "38px", height: "38px", borderRadius: "50%",
            background: "linear-gradient(135deg,#5b7cf6,#3ecf8e)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontWeight: "800", color: "#000", fontSize: "15px",
          }}>
            {user?.name?.charAt(0).toUpperCase() || "?"}
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: "13px", fontWeight: "700", color: "#fff" }}>{user?.name}</span>
            <span style={{ fontSize: "10px", color: "#666", textTransform: "capitalize" }}>{user?.role?.replace("_", " ")}</span>
          </div>
        </div>

        {/* Logout */}
        <button
          onClick={logout}
          style={{ background: "#1a0a0a", color: "#e85d3f", border: "1px solid #3a1010", borderRadius: "10px", padding: "8px 12px", cursor: "pointer", fontSize: "12px", fontWeight: "700", fontFamily: "inherit" }}
        >
          Logout
        </button>

        {/* Notification dropdown */}
        {notifOpen && (
          <div style={{
            position: "absolute", top: "52px", right: 0, width: "320px",
            background: "#111", border: "1px solid #222", borderRadius: "14px",
            boxShadow: "0 12px 30px rgba(0,0,0,0.45)", padding: "14px", zIndex: 100,
          }}>
            <div style={{ fontSize: "13px", color: "#fff", marginBottom: "12px", fontWeight: "700", fontFamily: "'Space Mono', monospace" }}>
              Notifications
            </div>

            {notifications.length === 0 ? (
              <div style={{ color: "#555", fontSize: "12px", textAlign: "center", padding: "12px" }}>No notifications</div>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: "10px", maxHeight: "320px", overflowY: "auto" }}>
                {notifications.map((n) => (
                  <div key={n.id}
                    style={{ background: "#0d0d0d", border: "1px solid #1e1e1e", borderRadius: "10px", padding: "10px" }}>
                    <div style={{ fontSize: "12px", color: "#ddd", marginBottom: "4px" }}>{n.msg}</div>
                    <div style={{ fontSize: "10px", color: "#777", fontFamily: "'Space Mono', monospace" }}>{n.time}</div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
