import { type Tint } from "@/data/content";

/** Fixed "printing inks" used inside illustrations (same in day and night). */
export const ART = {
  ink: "#2A2522",
  cream: "#FCF3E2",
  paper: "#F3DEBA",
  orange: "#C8602A",
  orangeDeep: "#A4441A",
  pine: "#1F5257",
  pineLight: "#2F6A6E",
  mustard: "#D9A42B",
  mustardDeep: "#B9851B",
  mustardPale: "#EBCF8A",
  cocoa: "#5A3220",
  trunk: "#7A4A2A",
} as const;

/** Pale poster backgrounds behind project illustrations. */
export const TINT_BG: Record<Tint, string> = {
  orange: "#F3D3B0",
  pine: "#CFE0D4",
  mustard: "#F3E0A8",
  rust: "#EFC9B4",
};

export const DISPLAY_FONT = '"Bebas Neue", Impact, sans-serif';
