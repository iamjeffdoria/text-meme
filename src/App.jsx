import { useEffect, useRef, useState } from "react";
import { toPng } from "html-to-image";
import { Muxer, ArrayBufferTarget } from "mp4-muxer";
import "@fontsource-variable/outfit";
import "@fontsource-variable/lora";
import "@fontsource-variable/space-grotesk";

const FONTS = {
  Outfit: "'Outfit Variable', sans-serif",
  Lora: "'Lora Variable', serif",
  "Space Grotesk": "'Space Grotesk Variable', sans-serif",
};

const SWATCHES = {
  reel: ["#000000", "#121212", "#1c1917", "#4a4540", "#1e2a3a", "#2b1d2e", "#14231c"],
  post: ["#ffffff", "#f5f5f4", "#fef3c7", "#e0f2fe", "#fce7f3", "#dcfce7", "#111111"],
};

const DEFAULTS = {
  reel: {
    bg: "#4a4540",
    fg: "#ffffff",
    strokeColor: "#000000",
    strokeWidth: 0,
    image: null,
    dim: 55,
    font: "Outfit",
    size: 88,
    align: "center",
    credit: "top",
    player: true,
    ratio: "9:16",
  },
  post: {
    bg: "#ffffff",
    fg: "#111111",
    strokeColor: "#ffffff",
    strokeWidth: 0,
    image: null,
    dim: 40,
    font: "Outfit",
    size: 84,
    align: "center",
    credit: "bottom",
    player: false,
    ratio: "4:5",
  },
};

const POST_SIZES = [
  { id: "4:5", label: "Portrait", size: [1080, 1350] },
  { id: "1:1", label: "Square", size: [1080, 1080] },
  { id: "3:4", label: "Grid", size: [1080, 1440] },
  { id: "2:3", label: "Tall", size: [1080, 1620] },
  { id: "9:16", label: "Story", size: [1080, 1920] },
  { id: "16:9", label: "Landscape", size: [1920, 1080] },
];

const DIMENSIONS = {
  reel: { "9:16": [1080, 1920] },
  post: Object.fromEntries(POST_SIZES.map((p) => [p.id, p.size])),
};

function contrast(hex) {
  const n = parseInt(hex.slice(1), 16);
  const r = (n >> 16) & 255,
    g = (n >> 8) & 255,
    b = n & 255;
  return (r * 299 + g * 587 + b * 114) / 1000 > 150 ? "#111111" : "#ffffff";
}

function readFile(file, cb) {
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => cb(reader.result);
  reader.readAsDataURL(file);
}

/* ---------- Canvas that gets exported ---------- */

function Player({ color }) {
  const stroke = { stroke: color, fill: color };
  return (
    <div className="w-full" style={{ marginTop: 70 }}>
      <div style={{ height: 6, background: color, opacity: 0.9 }} />
      <div className="flex items-center justify-between" style={{ marginTop: 56, padding: "0 20px" }}>
        <svg width="64" height="64" viewBox="0 0 24 24" {...stroke}>
          <path d="M6 5h2v14H6zM20 5v14L9.5 12z" />
        </svg>
        <svg width="150" height="150" viewBox="0 0 48 48" fill="none">
          <circle cx="24" cy="24" r="22" stroke={color} strokeWidth="2.5" />
          <path d="M19 15v18l15-9z" fill={color} />
        </svg>
        <svg width="64" height="64" viewBox="0 0 24 24" {...stroke}>
          <path d="M16 5h2v14h-2zM4 5v14l10.5-7z" />
        </svg>
      </div>
    </div>
  );
}

function VerifiedBadge({ size = 40 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" style={{ flexShrink: 0 }}>
      <rect x="3.5" y="3.5" width="17" height="17" rx="4" fill="#1877f2" />
      <rect
        x="3.5"
        y="3.5"
        width="17"
        height="17"
        rx="4"
        fill="#1877f2"
        transform="rotate(45 12 12)"
      />
      <path
        d="M7.6 12.4l3 3 5.8-6.2"
        fill="none"
        stroke="#ffffff"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Credit({ credit, color }) {
  if (!credit.show) return null;
  return (
    <div className="flex items-center" style={{ gap: 28, color }}>
      {credit.avatar ? (
        <img
          src={credit.avatar}
          alt=""
          style={{ width: 104, height: 104, borderRadius: "50%", objectFit: "cover" }}
        />
      ) : (
        <div
          style={{
            width: 104,
            height: 104,
            borderRadius: "50%",
            background: color,
            opacity: 0.25,
          }}
        />
      )}
      <div style={{ lineHeight: 1.15 }}>
        {credit.label && <div style={{ fontSize: 30, opacity: 0.6 }}>{credit.label}</div>}
        <div className="flex items-center" style={{ gap: 12, fontSize: 44, fontWeight: 600 }}>
          <span>{credit.name || "Your name"}</span>
          <VerifiedBadge />
        </div>
      </div>
    </div>
  );
}

function MemeCanvas({ mode, s, text, credit, nodeRef, scale, w, h }) {
  const creditEl = <Credit credit={credit} color={s.fg} />;
  const isReel = mode === "reel";
  return (
    <div style={{ width: w * scale, height: h * scale }}>
      <div
        ref={nodeRef}
        style={{
          width: w,
          height: h,
          transform: `scale(${scale})`,
          transformOrigin: "top left",
          background: s.bg,
          position: "relative",
          overflow: "hidden",
          fontFamily: FONTS[s.font],
          color: s.fg,
        }}
      >
        {s.image && (
          <>
            <img
              src={s.image}
              alt=""
              style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }}
            />
            <div
              style={{
                position: "absolute",
                inset: 0,
                background: isReel ? "#000" : s.bg,
                opacity: s.dim / 100,
              }}
            />
          </>
        )}

        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            flexDirection: "column",
            padding: isReel ? "150px 90px 330px" : "90px",
          }}
        >
          <div style={{ minHeight: 104 }}>{s.credit === "top" && creditEl}</div>
          <div className="flex flex-1 flex-col items-center justify-center">
            <div
              style={{
                fontSize: s.size,
                lineHeight: 1.18,
                textAlign: s.align,
                width: "100%",
                whiteSpace: "pre-wrap",
                overflowWrap: "anywhere",
                fontWeight: 400,
                WebkitTextStroke: s.strokeWidth ? `${s.strokeWidth}px ${s.strokeColor}` : undefined,
                paintOrder: "stroke fill",
              }}
            >
              {text || "Type your text…"}
            </div>
            {isReel && s.player && <Player color={s.fg} />}
          </div>
          <div style={{ minHeight: 104 }}>{s.credit === "bottom" && creditEl}</div>
        </div>
      </div>
    </div>
  );
}

/* ---------- Editor UI ---------- */

function Group({ title, children }) {
  return (
    <section className="border-b border-line py-5">
      <h3 className="mb-3 text-sm font-medium text-mute">{title}</h3>
      <div className="space-y-3">{children}</div>
    </section>
  );
}

function Segmented({ value, options, onChange }) {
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

function SizePicker({ value, options, onChange }) {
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

function FileButton({ label, onFile, onClear, hasFile }) {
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

export default function App() {
  const [mode, setMode] = useState("reel");
  const [settings, setSettings] = useState(DEFAULTS);
  const [text, setText] = useState("Iniwan mo'ko nung may iba kang guy pero di kita iniwan nung may iba akong eabab");
  const [credit, setCredit] = useState({ show: true, avatar: null, name: "", label: "credits" });
  const [scale, setScale] = useState(0.3);
  const [busy, setBusy] = useState(false);
  const [duration, setDuration] = useState(8);

  const stageRef = useRef(null);
  const nodeRef = useRef(null);

  const s = settings[mode];
  const [w, h] = DIMENSIONS[mode][s.ratio];

  const set = (patch) =>
    setSettings((prev) => ({ ...prev, [mode]: { ...prev[mode], ...patch } }));

  useEffect(() => {
    const el = stageRef.current;
    const fit = () => {
      const pad = 48;
      const sc = Math.min((el.clientWidth - pad) / w, (el.clientHeight - pad) / h);
      setScale(Math.max(sc, 0.1));
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, [w, h]);

  const exportPng = async () => {
    setBusy(true);
    try {
      const opts = { width: w, height: h, pixelRatio: 1, cacheBust: true, style: { transform: "none" } };
      await toPng(nodeRef.current, opts); // warm up fonts/images
      const url = await toPng(nodeRef.current, opts);
      const a = document.createElement("a");
      a.download = `${mode}-${Date.now()}.png`;
      a.href = url;
      a.click();
    } finally {
      setBusy(false);
    }
  };

  const exportVideo = async () => {
    setBusy(true);
    try {
      const opts = { width: w, height: h, pixelRatio: 1, cacheBust: true, style: { transform: "none" } };
      await toPng(nodeRef.current, opts); // warm up fonts/images
      const url = await toPng(nodeRef.current, opts);
      const img = new Image();
      img.src = url;
      await img.decode();

      const vw = 720;
      const vh = Math.round((h * 720) / w / 2) * 2;
      const canvas = document.createElement("canvas");
      canvas.width = vw;
      canvas.height = vh;
      canvas.getContext("2d").drawImage(img, 0, 0, vw, vh);

      if (typeof VideoEncoder === "undefined") {
        alert("This browser can't encode video. Use the latest Chrome or Edge.");
        return;
      }

      const fps = 24;
      const config = {
        codec: "avc1.640028",
        width: vw,
        height: vh,
        bitrate: 2_000_000,
        framerate: fps,
        hardwareAcceleration: "prefer-software",
      };
      const support = await VideoEncoder.isConfigSupported(config);
      if (!support.supported) {
        alert("This browser can't encode H.264 video. Use the latest Chrome or Edge.");
        return;
      }

      const muxer = new Muxer({
        target: new ArrayBufferTarget(),
        video: { codec: "avc", width: vw, height: vh },
        fastStart: "in-memory",
      });
      const encoder = new VideoEncoder({
        output: (chunk, meta) => muxer.addVideoChunk(chunk, meta),
        error: (e) => console.error(e),
      });
      encoder.configure(config);

      const total = fps * duration;
      for (let i = 0; i < total; i++) {
        const frame = new VideoFrame(canvas, {
          timestamp: Math.round((i * 1_000_000) / fps),
          duration: Math.round(1_000_000 / fps),
        });
        encoder.encode(frame, { keyFrame: i % fps === 0 });
        frame.close();
        if (encoder.encodeQueueSize > 8) await new Promise((r) => setTimeout(r, 5));
      }
      await encoder.flush();
      muxer.finalize();

      const a = document.createElement("a");
      a.download = `reel-${Date.now()}.mp4`;
      a.href = URL.createObjectURL(new Blob([muxer.target.buffer], { type: "video/mp4" }));
      a.click();
    } finally {
      setBusy(false);
    }
  };

  const pickBg = (c) => set({ bg: c, fg: contrast(c) });

  return (
    <div className="flex h-full flex-col md:flex-row">
      {/* Controls */}
      <aside className="w-full shrink-0 overflow-y-auto bg-panel px-6 pb-8 md:h-full md:w-[360px] md:border-r md:border-line">
        <div className="pt-6 pb-4">
          <h1 className="text-xl font-semibold">Text meme maker</h1>
        </div>

        <Segmented
          value={mode}
          onChange={setMode}
          options={[
            ["reel", "Reel (dark)"],
            ["post", "Post (feed)"],
          ]}
        />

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
      </aside>

      {/* Preview */}
      <main ref={stageRef} className="flex min-h-[60vh] flex-1 items-center justify-center overflow-hidden bg-ink md:min-h-0">
        <div className="shadow-2xl shadow-black/50 ring-1 ring-line">
          <MemeCanvas
            mode={mode}
            s={s}
            text={text}
            credit={credit}
            nodeRef={nodeRef}
            scale={scale}
            w={w}
            h={h}
          />
        </div>
      </main>
    </div>
  );
}
