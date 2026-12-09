export default function ChatAvatar({ src, name, size, theme }) {
  const base = { width: size, height: size, borderRadius: "50%", flexShrink: 0 };

  if (src) {
    return <img src={src} alt="" style={{ ...base, objectFit: "cover" }} />;
  }

  return (
    <div
      style={{
        ...base,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: theme.bubbleIn,
        color: theme.muted,
        fontSize: size * 0.45,
        fontWeight: 600,
      }}
    >
      {(name?.trim() || "?").charAt(0).toUpperCase()}
    </div>
  );
}