import { FONTS } from "../../constants";
import Credit from "./Credit";
import Player from "./Player";

export default function MemeCanvas({ mode, s, text, credit, nodeRef, scale, w, h }) {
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