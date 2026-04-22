import { useState } from "react";
import { useAuth } from "../context/AuthContext";

export default function LoginPage() {
  const { login, register } = useAuth();
  const [mode, setMode]     = useState("login"); // "login" | "register"
  const [form, setForm]     = useState({ name: "", email: "", password: "" });
  const [error, setError]   = useState("");
  const [loading, setLoading] = useState(false);

  const inp = {
    background: "#0d0d0d", color: "#fff", border: "1px solid #222",
    borderRadius: "10px", padding: "12px 14px", outline: "none",
    width: "100%", boxSizing: "border-box", fontFamily: "inherit",
  };

  const handleSubmit = async () => {
    setError("");
    setLoading(true);
    try {
      if (mode === "login") {
        await login(form.email, form.password);
      } else {
        if (!form.name.trim()) { setError("Name is required"); setLoading(false); return; }
        await register(form.name, form.email, form.password);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: "100vh", background: "#0a0a0a", color: "#fff",
      display: "flex", alignItems: "center", justifyContent: "center",
      fontFamily: "'Space Mono', monospace", padding: "20px",
    }}>
      <div style={{
        width: "100%", maxWidth: "420px", background: "#111",
        border: "1px solid #1e1e1e", borderRadius: "20px", padding: "32px",
      }}>
        {/* Logo */}
        <div style={{ marginBottom: "28px", textAlign: "center" }}>
          <div style={{ fontSize: "24px", fontWeight: "800" }}>Civic Care</div>
          <div style={{ fontSize: "11px", color: "#666", marginTop: "4px" }}>
            Smart Complaint Management Dashboard
          </div>
        </div>

        {/* Tab toggle */}
        <div style={{
          display: "flex", background: "#0d0d0d", borderRadius: "12px",
          padding: "4px", marginBottom: "24px",
        }}>
          {["login", "register"].map((m) => (
            <button key={m} onClick={() => { setMode(m); setError(""); }}
              style={{
                flex: 1, padding: "10px", border: "none", borderRadius: "10px",
                background: mode === m ? "#1e1e1e" : "transparent",
                color: mode === m ? "#fff" : "#666",
                fontWeight: mode === m ? "700" : "500",
                cursor: "pointer", textTransform: "capitalize",
                fontFamily: "inherit", fontSize: "13px",
              }}>
              {m}
            </button>
          ))}
        </div>

        {/* Fields */}
        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          {mode === "register" && (
            <input style={inp} placeholder="Full name"
              value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          )}
          <input style={inp} placeholder="Email address" type="email"
            value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          <input style={inp} placeholder="Password" type="password"
            value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })}
            onKeyDown={(e) => e.key === "Enter" && handleSubmit()} />
        </div>

        {/* Error */}
        {error && (
          <div style={{
            marginTop: "12px", background: "#2a0a00", border: "1px solid #5a1a00",
            borderRadius: "10px", padding: "10px 14px", fontSize: "13px", color: "#e85d3f",
          }}>
            {error}
          </div>
        )}

        {/* Submit */}
        <button onClick={handleSubmit} disabled={loading}
          style={{
            marginTop: "20px", width: "100%", padding: "14px",
            background: loading ? "#333" : "linear-gradient(135deg,#5b7cf6,#3ecf8e)",
            color: loading ? "#888" : "#000", border: "none", borderRadius: "12px",
            fontWeight: "800", cursor: loading ? "not-allowed" : "pointer",
            fontSize: "15px", fontFamily: "inherit",
          }}>
          {loading ? "Please wait..." : mode === "login" ? "Sign In" : "Create Account"}
        </button>

        {/* Demo credentials hint */}
        {mode === "login" && (
          <div style={{
            marginTop: "18px", background: "#0d1433", border: "1px solid #1a2a55",
            borderRadius: "10px", padding: "12px 14px", fontSize: "11px", color: "#8899cc",
            lineHeight: 1.8,
          }}>
            <strong style={{ color: "#5b7cf6" }}>Demo credentials</strong><br />
            Admin:      admin@civiccare.com / admin123<br />
            Dept Head:  ravi@civiccare.com  / ravi1234<br />
            Citizen:    arjun@example.com   / pass1234
          </div>
        )}
      </div>
    </div>
  );
}
