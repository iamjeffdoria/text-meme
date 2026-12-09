import { useState } from "react";
import { toPng } from "html-to-image";
import { Muxer, ArrayBufferTarget } from "mp4-muxer";

export default function useExport({ nodeRef, mode, w, h }) {
  const [busy, setBusy] = useState(false);
  const [duration, setDuration] = useState(8);

  const capture = async () => {
    const opts = { width: w, height: h, pixelRatio: 1, cacheBust: true, style: { transform: "none" } };
    await toPng(nodeRef.current, opts); // warm up fonts/images
    return toPng(nodeRef.current, opts);
  };

  const exportPng = async () => {
    setBusy(true);
    try {
      const url = await capture();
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
      const url = await capture();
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

  return { busy, duration, setDuration, exportPng, exportVideo };
}