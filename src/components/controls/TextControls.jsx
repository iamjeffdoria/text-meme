import Group from "../ui/Group";
import Segmented from "../ui/Segmented";
import { FONTS } from "../../constants";

export default function TextControls({ text, setText, s, set }) {
  return (
    <Group title="Text">
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        rows={4}
        className="w-full resize-none rounded-lg border border-line bg-ink p-3 text-base outline-none focus:border-bone"
      />
      <Segmented
        value={s.align}
        onChange={(v) => set({ align: v })}
        options={[
          ["left", "Left"],
          ["center", "Center"],
          ["right", "Right"],
        ]}
      />
      <label className="flex items-center gap-3 text-sm text-mute">
        <span className="w-14">Size</span>
        <input
          type="range"
          min="40"
          max="200"
          value={s.size}
          onChange={(e) => set({ size: +e.target.value })}
          className="flex-1 accent-[#e9e3d8]"
        />
        <span className="w-8 text-right">{s.size}</span>
      </label>
      <select
        value={s.font}
        onChange={(e) => set({ font: e.target.value })}
        className="w-full cursor-pointer rounded-lg border border-line bg-ink p-2.5 text-sm outline-none focus:border-bone"
      >
        {Object.keys(FONTS).map((f) => (
          <option key={f}>{f}</option>
        ))}
      </select>
      <label className="flex items-center gap-3 text-sm text-mute">
        <span className="w-14">Outline</span>
        <input
          type="range"
          min="0"
          max="20"
          value={s.strokeWidth}
          onChange={(e) => set({ strokeWidth: +e.target.value })}
          className="flex-1 accent-[#e9e3d8]"
        />
        <span className="w-8 text-right">{s.strokeWidth}</span>
      </label>
      <label className="flex items-center gap-3 text-sm text-mute">
        <span className="w-14">Color</span>
        <input
          type="color"
          value={s.strokeColor}
          onChange={(e) => set({ strokeColor: e.target.value })}
          className="size-8 cursor-pointer rounded-full border-0 bg-transparent p-0"
          aria-label="Text outline color"
        />
      </label>
    </Group>
  );
}