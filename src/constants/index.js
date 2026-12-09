import "@fontsource-variable/outfit";
import "@fontsource-variable/lora";
import "@fontsource-variable/space-grotesk";

export const FONTS = {
  Outfit: "'Outfit Variable', sans-serif",
  Lora: "'Lora Variable', serif",
  "Space Grotesk": "'Space Grotesk Variable', sans-serif",
};

export const SWATCHES = {
  reel: ["#000000", "#121212", "#1c1917", "#4a4540", "#1e2a3a", "#2b1d2e", "#14231c"],
  post: ["#ffffff", "#f5f5f4", "#fef3c7", "#e0f2fe", "#fce7f3", "#dcfce7", "#111111"],
};

export const DEFAULTS = {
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
  chat: {
    theme: "dark",
    size: 46,
    ratio: "4:5",
  },
};

export const POST_SIZES = [
  { id: "4:5", label: "Portrait", size: [1080, 1350] },
  { id: "1:1", label: "Square", size: [1080, 1080] },
  { id: "3:4", label: "Grid", size: [1080, 1440] },
  { id: "2:3", label: "Tall", size: [1080, 1620] },
  { id: "9:16", label: "Story", size: [1080, 1920] },
  { id: "16:9", label: "Landscape", size: [1920, 1080] },
];

const POST_DIMENSIONS = Object.fromEntries(POST_SIZES.map((p) => [p.id, p.size]));

export const DIMENSIONS = {
  reel: { "9:16": [1080, 1920] },
  post: POST_DIMENSIONS,
  chat: POST_DIMENSIONS,
};

export const CHAT_THEMES = {
  dark: {
    bg: "#000000",
    text: "#ffffff",
    muted: "#9a9a9f",
    line: "#262626",
    bubbleIn: "#303030",
    bubbleOut: "#0084ff",
  },
  light: {
    bg: "#ffffff",
    text: "#050505",
    muted: "#65676b",
    line: "#e4e6eb",
    bubbleIn: "#e9e9eb",
    bubbleOut: "#0084ff",
  },
};