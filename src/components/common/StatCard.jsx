export default function Badge({ label, color, bg }) {
  return (
    <span
      style={{
        padding: "2px 10px",
        borderRadius: "20px",
        fontSize: "11px",
        fontWeight: "600",
        color,
        background: bg,
        border: `1px solid ${color}33`,
        fontFamily: "'Space Mono', monospace",
        whiteSpace: "nowrap",
      }}
    >
      {label}
    </span>
  );
}