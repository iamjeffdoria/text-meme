import { readFile } from "../../utils/file";

export default function FileButton({ label, onFile, onClear, hasFile }) {
  return (
    <div className="flex items-center gap-2">
      <label className="cursor-pointer rounded-lg border border-line px-3 py-2 text-sm hover:border-mute">
        {label}
        <input
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => {
            readFile(e.target.files[0], onFile);
            e.target.value = "";
          }}
        />
      </label>
      {hasFile && (
        <button onClick={onClear} className="cursor-pointer text-sm text-mute hover:text-bone">
          Remove
        </button>
      )}
    </div>
  );
}