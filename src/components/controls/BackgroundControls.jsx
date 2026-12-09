import Group from "../ui/Group";
import FileButton from "../ui/FileButton";
import { SWATCHES } from "../../constants";

export default function BackgroundControls({ mode, s, set, pickBg }) {
  return (
    <Group title="Background">
      <div className="flex flex-wrap items-center gap-2">
        {SWATCHES[mode].map((c) => (
          <button
            key={c}
            aria-label={`Background ${c}`}
            onClick={() => pickBg(c)}
            style={{ background: c }}
            className={`size-8 cursor-pointer rounded-full border-2 ${
              s.bg === c && !s.image ? "border-bone" : "border-line"
            }`}
          />
        ))}
        <input
          type="color"
          value={s.bg}
          onChange={(e) => pickBg(e.target.value)}
          className="size-8 cursor-pointer rounded-full border-0 bg-transparent p-0"
          aria-label="Custom background color"
        />
      </div>
      <FileButton
        label="Use an image"
        hasFile={!!s.image}
        onFile={(img) => set({ image: img })}
        onClear={() => set({ image: null })}
      />
      {s.image && (
        <label className="flex items-center gap-3 text-sm text-mute">
          <span className="w-14">{mode === "reel" ? "Darken" : "Fade"}</span>
          <input
            type="range"
            min="0"
            max="90"
            value={s.dim}
            onChange={(e) => set({ dim: +e.target.value })}
            className="flex-1 accent-[#e9e3d8]"
          />
          <span className="w-8 text-right">{s.dim}</span>
        </label>
      )}
      <label className="flex items-center gap-3 text-sm text-mute">
        <span className="w-14">Text</span>
        <input
          type="color"
          value={s.fg}
          onChange={(e) => set({ fg: e.target.value })}
          className="size-8 cursor-pointer rounded-full border-0 bg-transparent p-0"
        />
      </label>
    </Group>
  );
}