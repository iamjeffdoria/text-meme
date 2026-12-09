import Group from "../ui/Group";
import Segmented from "../ui/Segmented";
import FileButton from "../ui/FileButton";

const inputClass =
  "w-full rounded-lg border border-line bg-ink p-2.5 text-sm outline-none focus:border-bone";

const addClass =
  "flex-1 cursor-pointer rounded-lg border border-line px-3 py-2 text-sm hover:border-mute disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-line";

export default function ChatControls({ chat, s, set }) {
  const { messages, profile, setProfile, limitHit, addMessage, updateMessage, removeMessage } =
    chat;
  const blocked = limitHit || messages.some((m) => !m.text.trim());

  return (
    <>
      <Group title="Conversation">
        {messages.map((m) => (
          <div key={m.id} className="space-y-2 rounded-lg border border-line p-2">
            <div className="flex items-center gap-2">
              <div className="flex-1">
                <Segmented
                  value={m.from}
                  onChange={(v) => updateMessage(m.id, { from: v })}
                  options={[
                    ["them", "Them"],
                    ["me", "Me"],
                  ]}
                />
              </div>
              <button
                onClick={() => removeMessage(m.id)}
                className="cursor-pointer px-2 text-sm text-mute hover:text-bone"
              >
                Remove
              </button>
            </div>
            <textarea
              value={m.text}
              onChange={(e) => updateMessage(m.id, { text: e.target.value })}
              rows={2}
              placeholder="Message"
              className={`${inputClass} resize-none`}
            />
          </div>
        ))}
        <div className="flex gap-2">
          <button onClick={() => addMessage("them")} disabled={blocked} className={addClass}>
            + Them
          </button>
          <button onClick={() => addMessage("me")} disabled={blocked} className={addClass}>
            + Me
          </button>
        </div>
        {limitHit && (
          <p className="text-xs text-mute">
            No more space. Remove a message, lower the size, or pick a taller ratio.
          </p>
        )}
      </Group>

      <Group title="Contact">
        <input
          value={profile.name}
          onChange={(e) => setProfile({ ...profile, name: e.target.value })}
          placeholder="Name"
          className={inputClass}
        />
        <input
          value={profile.status}
          onChange={(e) => setProfile({ ...profile, status: e.target.value })}
          placeholder="Status (optional)"
          className={inputClass}
        />
        <FileButton
          label="Upload profile photo"
          hasFile={!!profile.avatar}
          onFile={(img) => setProfile({ ...profile, avatar: img })}
          onClear={() => setProfile({ ...profile, avatar: null })}
        />
      </Group>

      <Group title="Style">
        <Segmented
          value={s.theme}
          onChange={(v) => set({ theme: v })}
          options={[
            ["dark", "Dark"],
            ["light", "Light"],
          ]}
        />
        <label className="flex items-center gap-3 text-sm text-mute">
          <span className="w-14">Size</span>
          <input
            type="range"
            min="28"
            max="72"
            value={s.size}
            onChange={(e) => set({ size: +e.target.value })}
            className="flex-1 accent-[#e9e3d8]"
          />
          <span className="w-8 text-right">{s.size}</span>
        </label>
      </Group>
    </>
  );
}