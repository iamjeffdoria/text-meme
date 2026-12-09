import { useEffect, useRef, useState } from "react";

export default function useFitScale(w, h) {
  const stageRef = useRef(null);
  const [scale, setScale] = useState(0.3);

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

  return { stageRef, scale };
}