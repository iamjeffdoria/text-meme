import { useState } from "react";
import { DEFAULTS, DIMENSIONS } from "../constants";
import { contrast } from "../utils/color";

export default function useMemeSettings() {
  const [mode, setMode] = useState("reel");
  const [settings, setSettings] = useState(DEFAULTS);
  const [text, setText] = useState("Iniwan mo'ko nung may iba kang guy pero di kita iniwan nung may iba akong eabab");
  const [credit, setCredit] = useState({ show: true, avatar: null, name: "", label: "credits" });

  const s = settings[mode];
  const [w, h] = DIMENSIONS[mode][s.ratio];

  const set = (patch) =>
    setSettings((prev) => ({ ...prev, [mode]: { ...prev[mode], ...patch } }));

  const pickBg = (c) => set({ bg: c, fg: contrast(c) });

  return { mode, setMode, s, set, pickBg, text, setText, credit, setCredit, w, h };
}