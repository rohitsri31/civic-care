import Badge from "../common/Badge";
import { statusColor, statusBg, priorityColor, priorityBg } from "../../utils/colors";

export default function ComplaintsTab({
  filtered,
  searchQ,
  setSearchQ,
  filterStatus,
  setFilterStatus,
  setShowForm,
  setSelectedComplaint,
}) {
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
          <h1 style={{ margin: 0, fontSize: "28px", fontWeight: "800" }}>Complaints</h1>
          <p style={{ margin: "6px 0 0", color: "#777", fontSize: "13px" }}>
            Search, filter and inspect complaint records.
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
          display: "flex",
          gap: "12px",
          flexWrap: "wrap",
          background: "#111",
          border: "1px solid #1e1e1e",
          borderRadius: "16px",
          padding: "16px",
        }}
      >
        <input
          value={searchQ}
          onChange={(e) => setSearchQ(e.target.value)}
          placeholder="Search by title or complaint ID..."
          style={{
            flex: 1,
            minWidth: "260px",
            background: "#0d0d0d",
            color: "#fff",
            border: "1px solid #222",
            borderRadius: "10px",
            padding: "12px 14px",
            outline: "none",
          }}
        />

        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          style={{
            background: "#0d0d0d",
            color: "#fff",
            border: "1px solid #222",
            borderRadius: "10px",
            padding: "12px 14px",
            outline: "none",
          }}
        >
          <option>All</option>
          <option>Pending</option>
          <option>In Progress</option>
          <option>Resolved</option>
        </select>
      </div>

      <div
        style={{
          background: "#111",
          border: "1px solid #1e1e1e",
          borderRadius: "16px",
          padding: "18px",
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
          Complaint Records ({filtered.length})
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          {filtered.map((c) => (
            <div
              key={c.id}
              onClick={() => setSelectedComplaint(c)}
              style={{
                background: "#0d0d0d",
                border: "1px solid #1e1e1e",
                borderRadius: "12px",
                padding: "14px",
                display: "grid",
                gridTemplateColumns: "1.4fr 1fr 1fr auto auto",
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
                  {c.id} • {c.date}
                </div>
              </div>

              <div style={{ fontSize: "12px", color: "#aaa" }}>{c.category}</div>
              <div style={{ fontSize: "12px", color: "#aaa" }}>{c.dept}</div>

              <Badge label={c.status} color={statusColor(c.status)} bg={statusBg(c.status)} />
              <Badge label={c.priority} color={priorityColor(c.priority)} bg={priorityBg(c.priority)} />
            </div>
          ))}

          {filtered.length === 0 && (
            <div
              style={{
                textAlign: "center",
                color: "#777",
                padding: "24px",
                border: "1px dashed #222",
                borderRadius: "12px",
              }}
            >
              No complaints found.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}