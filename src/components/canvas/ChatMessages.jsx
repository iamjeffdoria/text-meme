import { useLayoutEffect, useRef } from "react";
import ChatAvatar from "./ChatAvatar";

const AVATAR = 80;

export default function ChatMessages({ messages, profile, theme, size, onReject }) {
  const ref = useRef(null);
  const lastGood = useRef(messages);
  const prev = useRef({ messages, overflow: false });
  const visible = messages.filter((m) => m.text.trim());

  // Runs before paint. If a message change overflows the chat, undo it
  // by restoring the last snapshot that fit. Size/ratio changes are not undone.
  useLayoutEffect(() => {
    const el = ref.current;
    const overflow = el.scrollHeight > el.clientHeight + 1;
    const changed = prev.current.messages !== messages;

    if (overflow && changed && !prev.current.overflow && lastGood.current !== messages) {
      onReject(lastGood.current);
      return;
    }

    if (!overflow) lastGood.current = messages;
    prev.current = { messages, overflow };
  });

  return (
    <div
      ref={ref}
      style={{
        flex: 1,
        minHeight: 0,
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        padding: "48px 40px 0",
      }}
    >
      {visible.map((m, i) => {
        const mine = m.from === "me";
        const prev = visible[i - 1];
        const next = visible[i + 1];
        const lastInGroup = next?.from !== m.from;
        const gap = i === 0 ? 0 : prev.from === m.from ? 8 : 32;

        return (
          <div
            key={m.id}
            style={{
              display: "flex",
              alignItems: "flex-end",
              gap: 20,
              justifyContent: mine ? "flex-end" : "flex-start",
              marginTop: gap,
            }}
          >
            {!mine && (
              <div style={{ width: AVATAR, flexShrink: 0 }}>
                {lastInGroup && (
                  <ChatAvatar src={profile.avatar} name={profile.name} size={AVATAR} theme={theme} />
                )}
              </div>
            )}
            <div
              style={{
                maxWidth: "70%",
                padding: "0.55em 0.85em",
                borderRadius: "1.3em",
                fontSize: size,
                lineHeight: 1.25,
                whiteSpace: "pre-wrap",
                overflowWrap: "anywhere",
                background: mine ? theme.bubbleOut : theme.bubbleIn,
                color: mine ? "#ffffff" : theme.text,
              }}
            >
              {m.text}
            </div>
          </div>
        );
      })}
    </div>
  );
}