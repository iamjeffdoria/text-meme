import Group from "../ui/Group";
import Segmented from "../ui/Segmented";
import FileButton from "../ui/FileButton";

export default function CreditControls({ credit, setCredit, s, set }) {
  return (
    <Group title="Credits">
      <label className="flex cursor-pointer items-center gap-2 text-sm">
        <input
          type="checkbox"
          checked={credit.show}
          onChange={(e) => setCredit({ ...credit, show: e.target.checked })}
          className="accent-[#e9e3d8]"
        />
        Show credits
      </label>
      {credit.show && (
        <>
          <input
            value={credit.name}
            onChange={(e) => setCredit({ ...credit, name: e.target.value })}
            placeholder="Owner name"
            className="w-full rounded-lg border border-line bg-ink p-2.5 text-sm outline-none focus:border-bone"
          />
          <input
            value={credit.label}
            onChange={(e) => setCredit({ ...credit, label: e.target.value })}
            placeholder="Small label (optional)"
            className="w-full rounded-lg border border-line bg-ink p-2.5 text-sm outline-none focus:border-bone"
          />
          <FileButton
            label="Upload profile photo"
            hasFile={!!credit.avatar}
            onFile={(img) => setCredit({ ...credit, avatar: img })}
            onClear={() => setCredit({ ...credit, avatar: null })}
          />
          <Segmented
            value={s.credit}
            onChange={(v) => set({ credit: v })}
            options={[
              ["top", "Top"],
              ["bottom", "Bottom"],
            ]}
          />
        </>
      )}
    </Group>
  );
}