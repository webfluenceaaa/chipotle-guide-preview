/**
 * Centralized design tokens mirroring the editorial "Fast-Casual & Food Tech"
 * palette defined in globals.css.
 */
export const themeTokens = {
  colors: {
    background: "#FAF9F6",
    surface: "#FFFFFF",
    surfaceWarm: "#F3EFE8",
    text: "#2B1B17",
    textMuted: "#6B5751",
    primary: "#A81612",
    primaryHover: "#8B110E",
    secondary: "#4A7C59",
    secondaryHover: "#3B6547",
    accent: "#E5A93C",
    accentSoft: "#FBF3E1",
    footer: "#1E1412",
    border: "#E6DFD5",
  },
  radii: {
    card: "12px",
    button: "10px",
    pill: "9999px",
  },
  touchTargetMinPx: 44,
} as const;
