import { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import api from "../../api/api";

export default function SettingsTab() {
  const { user, logout } = useAuth();

  const [pwForm, setPwForm]   = useState({ currentPassword: "", newPassword: "", confirmPassword: "" });
  const [pwLoading, setPwLoading] = useState(false);
  const [pwError,   setPwError]   = useState("");
  const [pwSuccess, setPwSuccess] = useState("");

  const handlePasswordChange = async () => {
    setPwError(""); setPwSuccess("");
    if (pwForm.newPassword !== pwForm.confirmPassword) {
      setPwError("New passwords do not match."); return;
    }
    if (pwForm.newPassword.length < 6) {
      setPwError("New password must be at least 6 characters."); return;
    }
    setPwLoading(true);
    try {
      await api.put("/auth/change-password", {
        currentPassword: pwForm.currentPassword,
        newPassword:     pwForm.newPassword,
      });
      setPwSuccess("Password changed successfully!");
      setPwForm({ currentPassword: "", newPassword: "", confirmPassword: "" });
    } catch (err) {
      setPwError(err.message);
    } finally {
      setPwLoading(false);
    }
  };

  const card = {
    background: "#0d0d0d", border: "1px solid #1e1e1e",
    borderRadius: "12px", padding: "16px",
  };
  const inp = {
    background: "#111", color: "#fff", border: "1px solid #222",
    borderRadius: "10px", padding: "10px 14px", outline: "none",
    fontFamily: "inherit", width: "100%", boxSizing: "border-box", marginTop: "6px",
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
      <div>
        <h1 style={{ margin: 0, fontSize: "28px", fontWeight: "800" }}>Settings</h1>
        <p style={{ margin: "6px 0 0", color: "#777", fontSize: "13px" }}>
          Account preferences and system settings.
        </p>
      </div>

      {/* Account info */}
      <div style={{ background: "#111", border: "1px solid #1e1e1e", borderRadius: "16px", padding: "20px", display: "grid", gap: "14px" }}>
        <div style={{ fontSize: "13px", fontWeight: "700", fontFamily: "'Space Mono', monospace", marginBottom: "4px" }}>
          Account Info
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px" }}>
          <div style={card}>
            <div style={{ color: "#777", fontSize: "11px" }}>Name</div>
            <div style={{ color: "#fff", marginTop: "4px" }}>{user?.name}</div>
          </div>
          <div style={card}>
            <div style={{ color: "#777", fontSize: "11px" }}>Email</div>
            <div style={{ color: "#fff", marginTop: "4px" }}>{user?.email}</div>
          </div>
          <div style={card}>
            <div style={{ color: "#777", fontSize: "11px" }}>Role</div>
            <div style={{ color: "#fff", marginTop: "4px", textTransform: "capitalize" }}>{user?.role?.replace("_", " ")}</div>
          </div>
          <div style={card}>
            <div style={{ color: "#777", fontSize: "11px" }}>Department</div>
            <div style={{ color: "#fff", marginTop: "4px" }}>{user?.department || "—"}</div>
          </div>
        </div>
      </div>

      {/* Change password */}
      <div style={{ background: "#111", border: "1px solid #1e1e1e", borderRadius: "16px", padding: "20px" }}>
        <div style={{ fontSize: "13px", fontWeight: "700", fontFamily: "'Space Mono', monospace", marginBottom: "16px" }}>
          Change Password
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "12px", maxWidth: "400px" }}>
          {[
            ["currentPassword", "Current Password"],
            ["newPassword",     "New Password"],
            ["confirmPassword", "Confirm New Password"],
          ].map(([key, label]) => (
            <div key={key}>
              <div style={{ fontSize: "12px", color: "#888" }}>{label}</div>
              <input type="password" value={pwForm[key]}
                onChange={(e) => setPwForm({ ...pwForm, [key]: e.target.value })}
                style={inp} />
            </div>
          ))}

          {pwError   && <div style={{ color: "#e85d3f", fontSize: "12px" }}>{pwError}</div>}
          {pwSuccess && <div style={{ color: "#3ecf8e", fontSize: "12px" }}>{pwSuccess}</div>}

          <button onClick={handlePasswordChange} disabled={pwLoading}
            style={{ background: pwLoading ? "#333" : "linear-gradient(135deg,#5b7cf6,#3ecf8e)", color: "#000", border: "none", borderRadius: "10px", padding: "10px 18px", cursor: "pointer", fontWeight: "800", fontFamily: "inherit", marginTop: "4px" }}>
            {pwLoading ? "Saving…" : "Update Password"}
          </button>
        </div>
      </div>

      {/* Preferences (display only) */}
      <div style={{ background: "#111", border: "1px solid #1e1e1e", borderRadius: "16px", padding: "20px", display: "grid", gap: "14px" }}>
        <div style={{ fontSize: "13px", fontWeight: "700", fontFamily: "'Space Mono', monospace", marginBottom: "4px" }}>
          Preferences
        </div>
        {[
          ["Theme",        "Dark mode enabled"],
          ["Notifications","Email alerts and in-app alerts active"],
          ["Auto Reports", "Weekly summary generation enabled"],
        ].map(([title, desc]) => (
          <div key={title} style={card}>
            <div style={{ fontSize: "14px", fontWeight: "700", marginBottom: "6px" }}>{title}</div>
            <div style={{ color: "#888", fontSize: "13px" }}>{desc}</div>
          </div>
        ))}
      </div>

      {/* Danger zone */}
      <div style={{ background: "#110505", border: "1px solid #2a0a0a", borderRadius: "16px", padding: "20px" }}>
        <div style={{ fontSize: "13px", fontWeight: "700", fontFamily: "'Space Mono', monospace", color: "#e85d3f", marginBottom: "12px" }}>
          Danger Zone
        </div>
        <button onClick={logout}
          style={{ background: "#2a0a00", color: "#e85d3f", border: "1px solid #5a1a00", borderRadius: "10px", padding: "10px 18px", cursor: "pointer", fontWeight: "700", fontFamily: "inherit" }}>
          Sign Out of Account
        </button>
      </div>
    </div>
  );
}
