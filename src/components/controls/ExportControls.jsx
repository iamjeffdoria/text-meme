import Segmented from "../ui/Segmented";

export default function ExportControls({
  mode,
  w,
  h,
  busy,
  duration,
  setDuration,
  exportPng,
  exportVideo,
}) {
  return (
    <>
      <button
        onClick={exportPng}
        disabled={busy}
        className="mt-6 w-full cursor-pointer rounded-xl bg-bone py-3 text-base font-semibold text-ink transition-opacity hover:opacity-90 disabled:opacity-50"
      >
        {busy ? "Saving…" : "Download PNG"}
      </button>

      {mode === "reel" && (
        <div className="mt-3 space-y-3">
          <Segmented
            value={duration}
            onChange={setDuration}
            options={[
              [5, "5s"],
              [8, "8s"],
              [15, "15s"],
              [30, "30s"],
            ]}
          />
          <button
            onClick={exportVideo}
            disabled={busy}
            className="w-full cursor-pointer rounded-xl border border-bone py-3 text-base font-semibold text-bone transition-colors hover:bg-bone hover:text-ink disabled:opacity-50"
          >
            {busy ? "Please wait…" : "Download video (mp4)"}
          </button>
          <p className="text-center text-xs text-mute">
            Makes a {duration}s video, 720×1280.
          </p>
        </div>
      )}
      <p className="mt-2 text-center text-xs text-mute">
        {w} × {h}px
      </p>
    </>
  );
}