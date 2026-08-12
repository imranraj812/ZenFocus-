import React, { createContext, useContext, useState, useEffect } from "react";

export interface AccentOption {
  id: string;
  name: string;
  hex: string;
  bgClass: string;
  hoverBgClass: string;
  textClass: string;
  borderClass: string;
  borderFocusClass: string;
  glowColor: string;
  bgLightClass: string;
  ringClass: string;
}

export const ACCENTS: AccentOption[] = [
  {
    id: "emerald",
    name: "Emerald Green",
    hex: "#10B981",
    bgClass: "bg-emerald-500",
    hoverBgClass: "hover:bg-emerald-400",
    textClass: "text-emerald-400",
    borderClass: "border-emerald-500/30",
    borderFocusClass: "border-emerald-500",
    glowColor: "rgba(16,185,129,0.35)",
    bgLightClass: "bg-emerald-500/10",
    ringClass: "stroke-emerald-500",
  },
  {
    id: "violet",
    name: "Violet Purple",
    hex: "#8B5CF6",
    bgClass: "bg-violet-500",
    hoverBgClass: "hover:bg-violet-400",
    textClass: "text-violet-400",
    borderClass: "border-violet-500/30",
    borderFocusClass: "border-violet-500",
    glowColor: "rgba(139,92,246,0.35)",
    bgLightClass: "bg-violet-500/10",
    ringClass: "stroke-violet-500",
  },
  {
    id: "indigo",
    name: "Indigo Blue",
    hex: "#6366F1",
    bgClass: "bg-indigo-500",
    hoverBgClass: "hover:bg-indigo-400",
    textClass: "text-indigo-400",
    borderClass: "border-indigo-500/30",
    borderFocusClass: "border-indigo-500",
    glowColor: "rgba(99,102,241,0.35)",
    bgLightClass: "bg-indigo-500/10",
    ringClass: "stroke-indigo-500",
  },
  {
    id: "cyan",
    name: "Neon Cyan",
    hex: "#06B6D4",
    bgClass: "bg-cyan-500",
    hoverBgClass: "hover:bg-cyan-400",
    textClass: "text-cyan-400",
    borderClass: "border-cyan-500/30",
    borderFocusClass: "border-cyan-500",
    glowColor: "rgba(6,182,212,0.35)",
    bgLightClass: "bg-cyan-500/10",
    ringClass: "stroke-cyan-500",
  },
  {
    id: "rose",
    name: "Rose Ruby",
    hex: "#F43F5E",
    bgClass: "bg-rose-500",
    hoverBgClass: "hover:bg-rose-400",
    textClass: "text-rose-400",
    borderClass: "border-rose-500/30",
    borderFocusClass: "border-rose-500",
    glowColor: "rgba(244,63,94,0.35)",
    bgLightClass: "bg-rose-500/10",
    ringClass: "stroke-rose-500",
  },
  {
    id: "amber",
    name: "Amber Gold",
    hex: "#F59E0B",
    bgClass: "bg-amber-500",
    hoverBgClass: "hover:bg-amber-400",
    textClass: "text-amber-400",
    borderClass: "border-amber-500/30",
    borderFocusClass: "border-amber-500",
    glowColor: "rgba(245,158,11,0.35)",
    bgLightClass: "bg-amber-500/10",
    ringClass: "stroke-amber-500",
  },
  {
    id: "lime",
    name: "Electric Lime",
    hex: "#84CC16",
    bgClass: "bg-lime-500",
    hoverBgClass: "hover:bg-lime-400",
    textClass: "text-lime-400",
    borderClass: "border-lime-500/30",
    borderFocusClass: "border-lime-500",
    glowColor: "rgba(132,204,22,0.35)",
    bgLightClass: "bg-lime-500/10",
    ringClass: "stroke-lime-500",
  },
  {
    id: "teal",
    name: "Ocean Teal",
    hex: "#14B8A6",
    bgClass: "bg-teal-500",
    hoverBgClass: "hover:bg-teal-400",
    textClass: "text-teal-400",
    borderClass: "border-teal-500/30",
    borderFocusClass: "border-teal-500",
    glowColor: "rgba(20,184,166,0.35)",
    bgLightClass: "bg-teal-500/10",
    ringClass: "stroke-teal-500",
  },
  {
    id: "pink",
    name: "Neon Pink",
    hex: "#EC4899",
    bgClass: "bg-pink-500",
    hoverBgClass: "hover:bg-pink-400",
    textClass: "text-pink-400",
    borderClass: "border-pink-500/30",
    borderFocusClass: "border-pink-500",
    glowColor: "rgba(236,72,153,0.35)",
    bgLightClass: "bg-pink-500/10",
    ringClass: "stroke-pink-500",
  },
  {
    id: "orange",
    name: "Vibrant Orange",
    hex: "#F97316",
    bgClass: "bg-orange-500",
    hoverBgClass: "hover:bg-orange-400",
    textClass: "text-orange-400",
    borderClass: "border-orange-500/30",
    borderFocusClass: "border-orange-500",
    glowColor: "rgba(249,115,22,0.35)",
    bgLightClass: "bg-orange-500/10",
    ringClass: "stroke-orange-500",
  },
];

interface ThemeContextType {
  accent: AccentOption;
  setAccentId: (id: string) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [accentId, setAccentIdState] = useState<string>(() => {
    return localStorage.getItem("zenfocus_accent_id") || "emerald";
  });

  const accent = ACCENTS.find((a) => a.id === accentId) || ACCENTS[0];

  useEffect(() => {
    localStorage.setItem("zenfocus_accent_id", accent.id);
    // Set CSS variable for dynamic glow effects
    document.documentElement.style.setProperty("--accent-color", accent.hex);
    document.documentElement.style.setProperty("--accent-glow", accent.glowColor);
  }, [accent]);

  const setAccentId = (id: string) => {
    if (ACCENTS.some((a) => a.id === id)) {
      setAccentIdState(id);
    }
  };

  return (
    <ThemeContext.Provider value={{ accent, setAccentId }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
};
