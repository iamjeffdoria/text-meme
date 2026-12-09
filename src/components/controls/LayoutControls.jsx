import Group from "../ui/Group";
import SizePicker from "../ui/SizePicker";
import { POST_SIZES } from "../../constants";

export default function LayoutControls({ mode, s, set }) {
  return (
    <Group title="Layout">
      {mode === "reel" ? (
        <label className="flex cursor-pointer items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={s.player}
            onChange={(e) => set({ player: e.target.checked })}
            className="accent-[#e9e3d8]"
          />
          Show music player controls
        </label>
      ) : (
        <SizePicker
          value={s.ratio}
          onChange={(v) => set({ ratio: v })}
          options={POST_SIZES}
        />
      )}
    </Group>
  );
}