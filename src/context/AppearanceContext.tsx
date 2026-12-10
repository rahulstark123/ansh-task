"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

/** Rasim Labs palette: black, white and greys only. No brand colour. */
export type PrimaryColor = "Ink" | "Graphite";

export type ColorPalette = {
  primary: string;
  primaryDark: string;
  hover: string;
  hoverDark: string;
  foreground: string;
  foregroundDark: string;
  softLight: string;
  softDark: string;
  softTextLight: string;
  softTextDark: string;
  softBorderLight: string;
  softBorderDark: string;
  gradientFrom: string;
  gradientTo: string;
  focusBorder: string;
  ring: string;
};

export const PALETTES: Record<PrimaryColor, ColorPalette> = {
  Ink: {
    primary: "#0a0a0a",
    primaryDark: "#fafafa",
    hover: "#27272a",
    hoverDark: "#e4e4e7",
    foreground: "#ffffff",
    foregroundDark: "#0a0a0a",
    softLight: "#f4f4f5",
    softDark: "#18181b",
    softTextLight: "#0a0a0a",
    softTextDark: "#fafafa",
    softBorderLight: "#e4e4e7",
    softBorderDark: "#27272a",
    gradientFrom: "#0a0a0a",
    gradientTo: "#0a0a0a",
    focusBorder: "#71717a",
    ring: "rgba(10, 10, 10, 0.14)",
  },
  Graphite: {
    primary: "#44444d",
    primaryDark: "#b4b4bd",
    hover: "#27272a",
    hoverDark: "#d4d4d8",
    foreground: "#ffffff",
    foregroundDark: "#0a0a0a",
    softLight: "#f4f4f5",
    softDark: "#18181b",
    softTextLight: "#27272a",
    softTextDark: "#d4d4d8",
    softBorderLight: "#e4e4e7",
    softBorderDark: "#27272a",
    gradientFrom: "#44444d",
    gradientTo: "#27272a",
    focusBorder: "#a1a1aa",
    ring: "rgba(68, 68, 77, 0.16)",
  },
};

type AppearanceContextType = {
  primaryColor: PrimaryColor;
  setPrimaryColor: (color: PrimaryColor) => void;
  isAppearanceOpen: boolean;
  setIsAppearanceOpen: (open: boolean) => void;
  isSidebarCollapsed: boolean;
  setIsSidebarCollapsed: (collapsed: boolean) => void;
};

const AppearanceContext = createContext<AppearanceContextType | undefined>(undefined);

export function AppearanceProvider({ children }: { children: React.ReactNode }) {
  const [primaryColor, setPrimaryColor] = useState<PrimaryColor>("Ink");
  const [isAppearanceOpen, setIsAppearanceOpen] = useState(false);
  const [isSidebarCollapsed, setIsSidebarCollapsedState] = useState(false);

  // Load from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem("ansh-primary-color") as PrimaryColor;
    if (saved && PALETTES[saved]) {
      setPrimaryColor(saved);
    }
  }, []);

  // Auto-collapse sidebar on smaller desktop widths
  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 1279px)");
    const syncSidebar = () => setIsSidebarCollapsedState(mediaQuery.matches);
    syncSidebar();
    mediaQuery.addEventListener("change", syncSidebar);
    return () => mediaQuery.removeEventListener("change", syncSidebar);
  }, []);

  const setIsSidebarCollapsed = (collapsed: boolean) => {
    setIsSidebarCollapsedState(collapsed);
  };

  // Apply palette variables. Primary colours switch with light/dark mode so buttons stay visible in both.
  useEffect(() => {
    const palette = PALETTES[primaryColor];
    const root = document.documentElement;

    root.style.setProperty("--app-gradient-from", palette.gradientFrom);
    root.style.setProperty("--app-gradient-to", palette.gradientTo);
    root.style.setProperty("--app-focus-border", palette.focusBorder);
    root.style.setProperty("--app-ring", palette.ring);

    const updateThemeDependentVars = () => {
      const isDark = root.classList.contains("dark");
      root.style.setProperty("--app-primary", isDark ? palette.primaryDark : palette.primary);
      root.style.setProperty("--app-primary-hover", isDark ? palette.hoverDark : palette.hover);
      root.style.setProperty("--app-primary-foreground", isDark ? palette.foregroundDark : palette.foreground);
      root.style.setProperty("--app-primary-soft", isDark ? palette.softDark : palette.softLight);
      root.style.setProperty("--app-primary-soft-text", isDark ? palette.softTextDark : palette.softTextLight);
      root.style.setProperty("--app-primary-soft-border", isDark ? palette.softBorderDark : palette.softBorderLight);
    };

    updateThemeDependentVars();

    // Re-apply when the .dark class toggles.
    const observer = new MutationObserver(updateThemeDependentVars);
    observer.observe(root, { attributes: true, attributeFilter: ["class"] });

    localStorage.setItem("ansh-primary-color", primaryColor);

    return () => observer.disconnect();
  }, [primaryColor]);

  return (
    <AppearanceContext.Provider 
      value={{ 
        primaryColor, 
        setPrimaryColor, 
        isAppearanceOpen, 
        setIsAppearanceOpen,
        isSidebarCollapsed,
        setIsSidebarCollapsed
      }}
    >
      {children}
    </AppearanceContext.Provider>
  );
}

export function useAppearance() {
  const context = useContext(AppearanceContext);
  if (!context) {
    throw new Error("useAppearance must be used within an AppearanceProvider");
  }
  return context;
}
