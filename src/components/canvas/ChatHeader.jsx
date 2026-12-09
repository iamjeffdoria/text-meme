import ChatAvatar from "./ChatAvatar";

const PATHS = {
  back: "M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z",
  phone:
    "M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z",
  video: "M17 10.5V7c0-.55-.45-1-1-1H4c-.55 0-1 .45-1 1v10c0 .55.45 1 1 1h12c.55 0 1-.45 1-1v-3.5l4 4v-11l-4 4z",
};

function Icon({ path, size, color }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color} style={{ flexShrink: 0 }}>
      <path d={path} />
    </svg>
  );
}

export default function ChatHeader({ profile, theme }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 28,
        padding: "48px 48px 36px 28px",
        borderBottom: `2px solid ${theme.line}`,
      }}
    >
      <Icon path={PATHS.back} size={84} color={theme.bubbleOut} />
      <ChatAvatar src={profile.avatar} name={profile.name} size={112} theme={theme} />
      <div style={{ flex: 1, minWidth: 0, lineHeight: 1.2 }}>
        <div
          style={{
            fontSize: 44,
            fontWeight: 600,
            color: theme.text,
            whiteSpace: "nowrap",
            overflow: "hidden",
            textOverflow: "ellipsis",
          }}
        >
          {profile.name || "Name"}
        </div>
        {profile.status && <div style={{ fontSize: 32, color: theme.muted }}>{profile.status}</div>}
      </div>
      <Icon path={PATHS.phone} size={68} color={theme.bubbleOut} />
      <Icon path={PATHS.video} size={76} color={theme.bubbleOut} />
    </div>
  );
}