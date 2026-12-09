export default function SizePicker({ value, options, onChange }) {
  return (
    <div className="grid grid-cols-2 gap-2">
      {options.map(({ id, label, size }) => (
        <button
          key={id}
          onClick={() => onChange(id)}
          className={`cursor-pointer rounded-lg border px-3 py-2 text-left transition-colors ${
            value === id
              ? "border-bone bg-bone text-ink"
              : "border-line text-mute hover:border-mute hover:text-bone"
          }`}
        >
          <div className="text-sm font-medium">{label}</div>
          <div className="text-xs opacity-70">
            {id} · {size[0]}×{size[1]}
          </div>
        </button>
      ))}
    </div>
  );
}