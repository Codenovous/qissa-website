/**
 * Colour themes. Change ACTIVE_THEME to switch the whole site (CSS, browser tab colour,
 * favicon and social share image all follow it).
 *
 *   "maroon" — Maroon & Gold, matches the WhatsApp / Instagram brand artwork (current)
 *   "lapis"  — Lapis & Gold, matches the printed À La Carte menu
 */
export type ThemeName = "maroon" | "lapis";

export const ACTIVE_THEME: ThemeName = "maroon";

type Palette = {
  royal: string;      // primary surface
  royalDeep: string;  // page background, footer
  royalInk: string;   // darkest shade (nav, overlays)
  royalLight: string; // highlight for gradients
  accent: string;     // prices, eyebrows on parchment, divider diamond
  deepRgb: string;    // royalDeep as "r,g,b" for translucent overlays
  inkRgb: string;     // royalInk as "r,g,b"
};

export const THEMES: Record<ThemeName, Palette> = {
  maroon: {
    royal: "#5e1622", royalDeep: "#3b0c15", royalInk: "#26070d", royalLight: "#7a2030",
    accent: "#1b2d72", deepRgb: "59,12,21", inkRgb: "38,7,13",
  },
  lapis: {
    royal: "#1b2d72", royalDeep: "#0e1847", royalInk: "#0a1236", royalLight: "#2a3a85",
    accent: "#8e1f2c", deepRgb: "14,24,71", inkRgb: "10,18,54",
  },
};

export const palette = () => THEMES[ACTIVE_THEME];

/** CSS custom properties for <html style={...}> */
export const themeVars = () => {
  const p = palette();
  return {
    "--royal": p.royal, "--royal-deep": p.royalDeep, "--royal-ink": p.royalInk, "--royal-light": p.royalLight,
    "--accent": p.accent, "--deep-rgb": p.deepRgb, "--ink-rgb": p.inkRgb,
  } as React.CSSProperties;
};
