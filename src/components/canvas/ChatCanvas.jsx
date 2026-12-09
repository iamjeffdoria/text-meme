import { CHAT_THEMES } from "../../constants";
import ChatHeader from "./ChatHeader";
import ChatMessages from "./ChatMessages";

const CHAT_FONT = "system-ui, -apple-system, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif";
const THUMB =
  "M1 21h4V9H1v12zm22-11c0-1.1-.9-2-2-2h-6.31l.95-4.57.03-.32c0-.41-.17-.79-.44-1.06L14.17 1 7.59 7.59C7.22 7.95 7 8.45 7 9v10c0 1.1.9 2 2 2h9c.83 0 1.54-.5 1.84-1.22l3.02-7.05c.09-.23.14-.47.14-.73v-2z";

function InputBar({ theme }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 32, padding: "32px 40px 56px" }}>
      <div
        style={{
          flex: 1,
          display: "flex",
          alignItems: "center",
          height: 112,
          padding: "0 44px",
          borderRadius: 56,
          background: theme.bubbleIn,
          color: theme.muted,
          fontSize: 40,
        }}
      >
        Message
      </div>
      <svg width="76" height="76" viewBox="0 0 24 24" fill={theme.bubbleOut}>
        <path d={THUMB} />
      </svg>
    </div>
  );
}

export default function ChatCanvas({ s, chat, nodeRef, scale, w, h }) {
  const theme = CHAT_THEMES[s.theme];
  return (
    <div style={{ width: w * scale, height: h * scale }}>
      <div
        ref={nodeRef}
        style={{
          width: w,
          height: h,
          transform: `scale(${scale})`,
          transformOrigin: "top left",
          background: theme.bg,
          color: theme.text,
          fontFamily: CHAT_FONT,
          position: "relative",
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <ChatHeader profile={chat.profile} theme={theme} />
        <ChatMessages
          messages={chat.messages}
          profile={chat.profile}
          theme={theme}
          size={s.size}
          onReject={chat.rejectChange}
        />
        <InputBar theme={theme} />
      </div>
    </div>
  );
}