"use client";

import React, { createContext, useContext, useEffect, useSyncExternalStore } from "react";

interface ThemeContextType {
  theme: "dark";
  petalsEnabled: boolean;
  togglePetals: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

const PETALS_STORAGE_KEY = "portfolio-petals";
const petalsListeners = new Set<() => void>();
let petalsFallback = true;

const emptySubscribe = () => () => {};
const getMountedSnapshot = () => true;
const getMountedServerSnapshot = () => false;

function subscribePetals(listener: () => void) {
  petalsListeners.add(listener);
  const handleStorage = (event: StorageEvent) => {
    if (event.key === null || event.key === PETALS_STORAGE_KEY) {
      listener();
    }
  };
  window.addEventListener("storage", handleStorage);
  return () => {
    petalsListeners.delete(listener);
    window.removeEventListener("storage", handleStorage);
  };
}

function getPetalsSnapshot(): boolean {
  try {
    const saved = window.localStorage.getItem(PETALS_STORAGE_KEY);
    return saved === null ? petalsFallback : saved === "true";
  } catch {
    return petalsFallback;
  }
}

function getPetalsServerSnapshot(): boolean {
  return true;
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const mounted = useSyncExternalStore(
    emptySubscribe,
    getMountedSnapshot,
    getMountedServerSnapshot
  );
  const petalsEnabled = useSyncExternalStore(
    subscribePetals,
    getPetalsSnapshot,
    getPetalsServerSnapshot
  );

  useEffect(() => {
    // Ensure dark class is always applied to document root
    document.documentElement.classList.add("dark");
  }, []);

  const togglePetals = () => {
    const nextPetals = !petalsEnabled;
    petalsFallback = nextPetals;
    try {
      window.localStorage.setItem(PETALS_STORAGE_KEY, String(nextPetals));
    } catch {
      // Ignore storage write errors
    }
    petalsListeners.forEach((listener) => listener());
  };

  return (
    <ThemeContext.Provider
      value={{
        theme: "dark",
        petalsEnabled,
        togglePetals,
      }}
    >
      <div className={mounted ? "" : "opacity-0 transition-opacity duration-300"}>
        {children}
      </div>
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
}
