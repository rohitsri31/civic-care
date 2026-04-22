import { useState } from "react";
import api from "../../api/api";

export default function NewComplaintModal({ showForm, setShowForm, formData, setFormData, onSubmitted }) {
  if (!showForm) return null;

  const [loading, setLoading] = useState(false);
  const [error,   setError]   = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await api.post("/complaints", {
        title:       formData.title,
        description: formData.description || "No description provided.",
        category:    formData.category,
        priority:    formData.priority,
      });
      setShowForm(false);
      setFormData({ title: "", category: "Infrastructure", description: "", priority: "Medium" });
      if (onSubmitted) onSubmitted(); // refresh complaints list in parent
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const inp = {
    background: "#0d0d0d", color: "#fff", border: "1px solid #222",
    borderRadius: "10px", padding: "12px 14px", outline: "none",
    fontFamily: "inherit",
  };

  return (
    <div onClick={() => setShowForm(false)}
      style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.65)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 200, padding: "20px" }}>
      <div onClick={(e) => e.stopPropagation()}
        style={{ width: "100%", maxWidth: "620px", background: "#111", border: "1px solid #222", borderRadius: "18px", padding: "24px", boxShadow: "0 20px 50px rgba(0,0,0,0.45)" }}>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "18px" }}>
          <h2 style={{ margin: 0, fontSize: "22px" }}>New Complaint</h2>
          <button onClick={() => setShowForm(false)}
            style={{ background: "transparent", color: "#888", border: "none", fontSize: "22px", cursor: "pointer" }}>×</button>
        </div>

        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
          <input value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            placeholder="Complaint title" required style={inp} />

          <select value={formData.category}
            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
            style={inp}>
            <option>Infrastructure</option>
            <option>Maintenance</option>
            <option>Sanitation</option>
            <option>IT Services</option>
            <option>Electrical</option>
          </select>

          <textarea value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            placeholder="Describe the issue..." rows={5}
            style={{ ...inp, resize: "vertical" }} />

          <select value={formData.priority}
            onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
            style={inp}>
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
            <option>Critical</option>
          </select>

          {error && (
            <div style={{ background: "#2a0a00", border: "1px solid #5a1a00", borderRadius: "10px", padding: "10px 14px", fontSize: "13px", color: "#e85d3f" }}>
              {error}
            </div>
          )}

          <div style={{ display: "flex", justifyContent: "end", gap: "10px", marginTop: "8px" }}>
            <button type="button" onClick={() => setShowForm(false)}
              style={{ background: "#0d0d0d", color: "#fff", border: "1px solid #222", borderRadius: "10px", padding: "10px 14px", cursor: "pointer", fontFamily: "inherit" }}>
              Cancel
            </button>
            <button type="submit" disabled={loading}
              style={{ background: loading ? "#333" : "linear-gradient(135deg,#5b7cf6,#3ecf8e)", color: loading ? "#888" : "#000", border: "none", borderRadius: "10px", padding: "10px 18px", cursor: loading ? "not-allowed" : "pointer", fontWeight: "800", fontFamily: "inherit" }}>
              {loading ? "Submitting..." : "Submit Complaint"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
