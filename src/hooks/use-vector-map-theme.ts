import { useTheme } from "@/contexts";
import { useMemo } from "react";

const lightColors = {
  regionFill: "#D0D5DD",
  regionStroke: "#FFFFFF",
  regionHover: "#0D9488",
  markerFill: "#0D9488",
  markerHover: "#3538CD",
  markerStroke: "#FFFFFF",
  tooltipBg: "#101828",
  tooltipText: "#FFFFFF",
  // Low -> high intensity
  heatRamp: ["#5EEAD4", "#8098F9", "#0D9488", "#3538CD"],
} as const;

const darkColors = {
  regionFill: "#344054",
  regionStroke: "#1D2939",
  regionHover: "#0D9488",
  markerFill: "#0D9488",
  markerHover: "#2DD4BF",
  markerStroke: "#101828",
  tooltipBg: "#344054",
  tooltipText: "#FFFFFF",
  heatRamp: ["#35459E", "#0D9488", "#2DD4BF", "#C2D6FF"],
} as const;

export type VectorMapColors = typeof lightColors | typeof darkColors;

/**
 * Theme-aware jsvectormap style tokens. The library draws SVG with inline
 * attributes, so colors are passed as options rather than through global CSS.
 */
export function useVectorMapTheme() {
  const { theme } = useTheme();

  return useMemo(() => {
    const isDark = theme === "dark";
    const colors: VectorMapColors = isDark ? darkColors : lightColors;

    const regionStyle = {
      initial: {
        fill: colors.regionFill,
        fillOpacity: 1,
        stroke: colors.regionStroke,
        strokeWidth: 0.5,
        strokeOpacity: 1,
      },
      hover: {
        fill: colors.regionHover,
        fillOpacity: 0.85,
        cursor: "pointer",
      },
      selected: { fill: colors.regionHover },
      selectedHover: {},
    };

    const markerStyle = {
      initial: {
        r: 5,
        fill: colors.markerFill,
        fillOpacity: 1,
        stroke: colors.markerStroke,
        strokeWidth: 2,
        strokeOpacity: 1,
      },
      hover: {
        fill: colors.markerHover,
        fillOpacity: 1,
        stroke: colors.markerStroke,
        strokeWidth: 2,
        cursor: "pointer",
      },
      selected: {},
      selectedHover: {},
    };

    return { isDark, colors, regionStyle, markerStyle };
  }, [theme]);
}
