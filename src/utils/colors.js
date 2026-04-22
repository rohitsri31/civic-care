export const statusColor = (s) => ({ Pending: "#f0a500", "In Progress": "#5b7cf6", Resolved: "#3ecf8e" }[s] || "#888");
export const priorityColor = (p) => ({ Critical: "#e85d3f", High: "#f0a500", Medium: "#5b7cf6", Low: "#3ecf8e" }[p] || "#888");
export const statusBg = (s) => ({ Pending: "#2a1f00", "In Progress": "#0d1433", Resolved: "#003322" }[s] || "#1a1a1a");
export const priorityBg = (p) => ({ Critical: "#2a0a00", High: "#2a1f00", Medium: "#0d1433", Low: "#003322" }[p] || "#1a1a1a");