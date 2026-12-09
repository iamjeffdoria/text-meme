export default function Segmented({ value, options, onChange }) {
  return (
    <div className="flex rounded-lg bg-ink p-1">
      {options.map(([val, label]) => (
        <button
          key={val}
          onClick={() => onChange(val)}
          className={`flex-1 cursor-pointer rounded-md px-3 py-1.5 text-sm transition-colors ${
            value === val ? "bg-bone text-ink" : "text-mute hover:text-bone"
          }`}
        >
          {label}
        </button>
      ))}
    </div>
  );
}