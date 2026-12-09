export default function Player({ color }) {
  const stroke = { stroke: color, fill: color };
  return (
    <div className="w-full" style={{ marginTop: 70 }}>
      <div style={{ height: 6, background: color, opacity: 0.9 }} />
      <div className="flex items-center justify-between" style={{ marginTop: 56, padding: "0 20px" }}>
        <svg width="64" height="64" viewBox="0 0 24 24" {...stroke}>
          <path d="M6 5h2v14H6zM20 5v14L9.5 12z" />
        </svg>
        <svg width="150" height="150" viewBox="0 0 48 48" fill="none">
          <circle cx="24" cy="24" r="22" stroke={color} strokeWidth="2.5" />
          <path d="M19 15v18l15-9z" fill={color} />
        </svg>
        <svg width="64" height="64" viewBox="0 0 24 24" {...stroke}>
          <path d="M16 5h2v14h-2zM4 5v14l10.5-7z" />
        </svg>
      </div>
    </div>
  );
}