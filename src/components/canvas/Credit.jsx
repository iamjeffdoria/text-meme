import VerifiedBadge from "./VerifiedBadge";

export default function Credit({ credit, color }) {
  if (!credit.show) return null;
  return (
    <div className="flex items-center" style={{ gap: 28, color }}>
      {credit.avatar ? (
        <img
          src={credit.avatar}
          alt=""
          style={{ width: 104, height: 104, borderRadius: "50%", objectFit: "cover" }}
        />
      ) : (
        <div
          style={{
            width: 104,
            height: 104,
            borderRadius: "50%",
            background: color,
            opacity: 0.25,
          }}
        />
      )}
      <div style={{ lineHeight: 1.15 }}>
        {credit.label && <div style={{ fontSize: 30, opacity: 0.6 }}>{credit.label}</div>}
        <div className="flex items-center" style={{ gap: 12, fontSize: 44, fontWeight: 600 }}>
          <span>{credit.name || "Your name"}</span>
          <VerifiedBadge />
        </div>
      </div>
    </div>
  );
}