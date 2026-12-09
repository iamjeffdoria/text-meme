import { useRef } from "react";
import MemeCanvas from "./components/canvas/MemeCanvas";
import ChatCanvas from "./components/canvas/ChatCanvas";
import Segmented from "./components/ui/Segmented";
import TextControls from "./components/controls/TextControls";
import BackgroundControls from "./components/controls/BackgroundControls";
import CreditControls from "./components/controls/CreditControls";
import ChatControls from "./components/controls/ChatControls";
import LayoutControls from "./components/controls/LayoutControls";
import ExportControls from "./components/controls/ExportControls";
import useMemeSettings from "./hooks/useMemeSettings";
import useChat from "./hooks/useChat";
import useFitScale from "./hooks/useFitScale";
import useExport from "./hooks/useExport";

export default function App() {
  const nodeRef = useRef(null);

  const { mode, setMode, s, set, pickBg, text, setText, credit, setCredit, w, h } =
    useMemeSettings();
  const chat = useChat();
  const { stageRef, scale } = useFitScale(w, h);
  const { busy, duration, setDuration, exportPng, exportVideo } = useExport({
    nodeRef,
    mode,
    w,
    h,
  });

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
            ["chat", "Chat"],
          ]}
        />

        {mode === "chat" ? (
          <ChatControls chat={chat} s={s} set={set} />
        ) : (
          <>
            <TextControls text={text} setText={setText} s={s} set={set} />
            <BackgroundControls mode={mode} s={s} set={set} pickBg={pickBg} />
            <CreditControls credit={credit} setCredit={setCredit} s={s} set={set} />
          </>
        )}
        <LayoutControls mode={mode} s={s} set={set} />
        <ExportControls
          mode={mode}
          w={w}
          h={h}
          busy={busy}
          duration={duration}
          setDuration={setDuration}
          exportPng={exportPng}
          exportVideo={exportVideo}
        />
      </aside>

      {/* Preview */}
      <main ref={stageRef} className="flex min-h-[60vh] flex-1 items-center justify-center overflow-hidden bg-ink md:min-h-0">
        <div className="shadow-2xl shadow-black/50 ring-1 ring-line">
          {mode === "chat" ? (
            <ChatCanvas
              s={s}
              chat={chat}
              nodeRef={nodeRef}
              scale={scale}
              w={w}
              h={h}
            />
          ) : (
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
          )}
        </div>
      </main>
    </div>
  );
} 