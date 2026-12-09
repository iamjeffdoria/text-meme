import { useEffect, useRef, useState } from "react";
import EmojiPicker from "emoji-picker-react";
import Segmented from "../ui/Segmented";

const PICKER_W = 330;
const PICKER_H = 380;

export default function MessageRow({ message, onChange, onRemove, inputClass }) {
  const ref = useRef(null);
  const btnRef = useRef(null);
  const popRef = useRef(null);
  const [pos, setPos] = useState(null);
  const open = pos !== null;

  const toggle = () => {
    if (open) return setPos(null);
    const r = btnRef.current.getBoundingClientRect();
    const left = Math.min(Math.max(8, r.right - PICKER_W), window.innerWidth - PICKER_W - 8);
    const below = r.bottom + 8;
    const top =
      below + PICKER_H > window.innerHeight ? Math.max(8, r.top - PICKER_H - 8) : below;
    setPos({ top, left });
  };

  useEffect(() => {
    if (!open) return;
    const close = () => setPos(null);
    const onDown = (e) => {
      if (popRef.current?.contains(e.target) || btnRef.current?.contains(e.target)) return;
      close();
    };
    const onScroll = (e) => {
      if (!popRef.current?.contains(e.target)) close();
    };
    const onKey = (e) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    window.addEventListener("scroll", onScroll, true);
    window.addEventListener("resize", close);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("scroll", onScroll, true);
      window.removeEventListener("resize", close);
    };
  }, [open]);

  const insertEmoji = ({ emoji }) => {
    const el = ref.current;
    const start = el.selectionStart ?? message.text.length;
    const end = el.selectionEnd ?? start;
    const text = message.text.slice(0, start) + emoji + message.text.slice(end);
    const pos = start + emoji.length;

    onChange({ text });
    requestAnimationFrame(() => {
      el.setSelectionRange(pos, pos);
    });
  };

  return (
    <div className="space-y-2 rounded-lg border border-line p-2">
      <div className="flex items-center gap-2">
        <div className="flex-1">
          <Segmented
            value={message.from}
            onChange={(v) => onChange({ from: v })}
            options={[
              ["them", "Them"],
              ["me", "Me"],
            ]}
          />
        </div>
        <button
          ref={btnRef}
          type="button"
          onClick={toggle}
          aria-label="Toggle emoji picker"
          className={`cursor-pointer rounded-md px-2 py-1 text-base ${
            open ? "bg-line" : "hover:bg-line"
          }`}
        >
          😀
        </button>
        <button
          onClick={onRemove}
          className="cursor-pointer px-2 text-sm text-mute hover:text-bone"
        >
          Remove
        </button>
      </div>
      <textarea
        ref={ref}
        value={message.text}
        onChange={(e) => onChange({ text: e.target.value })}
        rows={2}
        placeholder="Message"
        className={`${inputClass} resize-none`}
      />
      {open && (
        <div
          ref={popRef}
          style={{ position: "fixed", top: pos.top, left: pos.left, zIndex: 50 }}
          className="shadow-2xl shadow-black/60"
        >
          <EmojiPicker
            theme="dark"
            emojiStyle="native"
            width={PICKER_W}
            height={PICKER_H}
            lazyLoadEmojis
            previewConfig={{ showPreview: false }}
            onEmojiClick={insertEmoji}
          />
        </div>
      )}
    </div>
  );
}