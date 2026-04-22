import { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import Badge from "../common/Badge";
import { statusColor, statusBg, priorityColor, priorityBg } from "../../utils/colors";
import api from "../../api/api";

const STATUSES   = ["Pending", "In Progress", "Resolved", "Rejected"];

export default function ComplaintDetailModal({ selectedComplaint, setSelectedComplaint, onStatusUpdated }) {
  const { user } = useAuth();
  const c = selectedComplaint;

  const [newStatus, setNewStatus] = useState(c.status);
  const [note,      setNote]      = useState("");
  const [loading,   setLoading]   = useState(false);
  const [error,     setError]     = useState("");
  const [success,   setSuccess]   = useState("");

  const canUpdateStatus = user && (user.role === "admin" || user.role === "department_head");

  const handleStatusUpdate = async () => {
    if (newStatus === c.status) return;
    setLoading(true); setError(""); setSuccess("");
    try {
      await api.put(`/complaints/${c._id}/status`, { status: newStatus, note });
      setSuccess(`Status updated to "${newStatus}"`);
      if (onStatusUpdated) onStatusUpdated();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const inp = {
    background: "#0d0d0d", color: "#fff", border: "1px solid #222",
    borderRadius: "10px", padding: "10px 14px", outline: "none",
    fontFamily: "inherit", width: "100%", boxSizing: "border-box",
  };

  return (
    <div onClick={() => setSelectedComplaint(null)}
      style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.65)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 200, padding: "20px" }}>
      <div onClick={(e) => e.stopPropagation()}
        style={{ width: "100%", maxWidth: "620px", background: "#111", border: "1px solid #222", borderRadius: "18px", padding: "24px", boxShadow: "0 20px 50px rgba(0,0,0,0.45)", maxHeight: "90vh", overflowY: "auto" }}>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start", gap: "12px", marginBottom: "18px" }}>
          <div>
            <h2 style={{ margin: 0, fontSize: "20px" }}>{c.title}</h2>
            <div style={{ marginTop: "6px", fontSize: "11px", color: "#777", fontFamily: "'Space Mono', monospace" }}>
              {c.id} • {c.date}
            </div>
          </div>
          <button onClick={() => setSelectedComplaint(null)}
            style={{ background: "transparent", color: "#888", border: "none", fontSize: "22px", cursor: "pointer" }}>×</button>
        </div>

        <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", marginBottom: "18px" }}>
          <Badge label={c.status}   color={statusColor(c.status)}     bg={statusBg(c.status)} />
          <Badge label={c.priority} color={priorityColor(c.priority)} bg={priorityBg(c.priority)} />
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px", marginBottom: "18px" }}>
          {[["Category", c.category], ["Department", c.dept], ["Reporter", c.reporter], ["Priority", c.priority]].map(([label, val]) => (
            <div key={label} style={{ background: "#0d0d0d", border: "1px solid #1e1e1e", borderRadius: "12px", padding: "14px" }}>
              <div style={{ color: "#777", fontSize: "11px", marginBottom: "6px" }}>{label}</div>
              <div style={{ color: "#fff" }}>{val}</div>
            </div>
          ))}
        </div>

        <div style={{ background: "#0d0d0d", border: "1px solid #1e1e1e", borderRadius: "12px", padding: "14px", marginBottom: "18px" }}>
          <div style={{ color: "#777", fontSize: "11px", marginBottom: "8px" }}>Description</div>
          <div style={{ color: "#ccc", lineHeight: 1.7, fontSize: "14px" }}>
            {c.description || "This complaint has been registered in the system and is currently under monitoring."}
          </div>
        </div>

        {/* Status update — only for admin / dept head */}
        {canUpdateStatus && (
          <div style={{ background: "#0d1433", border: "1px solid #1a2a55", borderRadius: "12px", padding: "16px", marginBottom: "18px" }}>
            <div style={{ fontSize: "12px", color: "#8899cc", marginBottom: "12px", fontWeight: "700" }}>Update Status</div>
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              <select value={newStatus} onChange={(e) => setNewStatus(e.target.value)} style={inp}>
                {STATUSES.map((s) => <option key={s}>{s}</option>)}
              </select>
              <input value={note} onChange={(e) => setNote(e.target.value)}
                placeholder="Optional note..." style={inp} />
              {error   && <div style={{ color: "#e85d3f", fontSize: "12px" }}>{error}</div>}
              {success && <div style={{ color: "#3ecf8e", fontSize: "12px" }}>{success}</div>}
              <button onClick={handleStatusUpdate} disabled={loading || newStatus === c.status}
                style={{ background: loading ? "#333" : "linear-gradient(135deg,#5b7cf6,#3ecf8e)", color: "#000", border: "none", borderRadius: "10px", padding: "10px 16px", cursor: "pointer", fontWeight: "800", fontFamily: "inherit", opacity: newStatus === c.status ? 0.5 : 1 }}>
                {loading ? "Saving..." : "Save Status"}
              </button>
            </div>
          </div>
        )}

        <div style={{ display: "flex", justifyContent: "end" }}>
          <button onClick={() => setSelectedComplaint(null)}
            style={{ background: "#0d0d0d", color: "#fff", border: "1px solid #222", borderRadius: "10px", padding: "10px 18px", cursor: "pointer", fontFamily: "inherit" }}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
