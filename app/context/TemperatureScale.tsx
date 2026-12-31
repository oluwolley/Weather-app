"use client";

import {
  createContext,
  useContext,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import {
  formatTemperature,
  type TemperatureUnit,
} from "../lib/temperature";

const STORAGE_KEY = "temperature-unit";

interface TemperatureScaleContextValue {
  unit: TemperatureUnit;
  setUnit: (unit: TemperatureUnit) => void;
  toggleUnit: () => void;
}

const TemperatureScaleContext =
  createContext<TemperatureScaleContextValue | null>(null);

const listeners = new Set<() => void>();

function emitChange() {
  listeners.forEach((listener) => listener());
}

function readStoredUnit(): TemperatureUnit {
  try {
    return localStorage.getItem(STORAGE_KEY) === "fahrenheit"
      ? "fahrenheit"
      : "celsius";
  } catch {
    return "celsius";
  }
}

function writeStoredUnit(unit: TemperatureUnit) {
  try {
    localStorage.setItem(STORAGE_KEY, unit);
  } catch {
    // Ignore storage failures so the toggle still works in memory.
  }
}

function subscribe(listener: () => void) {
  listeners.add(listener);

  const onStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY || event.key === null) {
      listener();
    }
  };

  window.addEventListener("storage", onStorage);

  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

function getServerSnapshot(): TemperatureUnit {
  return "celsius";
}

export function TemperatureScaleProvider({
  children,
}: {
  children: ReactNode;
}) {
  const unit = useSyncExternalStore(
    subscribe,
    readStoredUnit,
    getServerSnapshot
  );

  const value = useMemo(() => {
    const setUnit = (nextUnit: TemperatureUnit) => {
      writeStoredUnit(nextUnit);
      emitChange();
    };

    return {
      unit,
      setUnit,
      toggleUnit: () =>
        setUnit(unit === "celsius" ? "fahrenheit" : "celsius"),
    };
  }, [unit]);

  return (
    <TemperatureScaleContext.Provider value={value}>
      {children}
    </TemperatureScaleContext.Provider>
  );
}

export function useTemperatureScale() {
  const context = useContext(TemperatureScaleContext);

  if (!context) {
    throw new Error(
      "useTemperatureScale must be used within TemperatureScaleProvider"
    );
  }

  return context;
}

export function useTemperature(celsius: number): string {
  const { unit } = useTemperatureScale();
  return formatTemperature(celsius, unit);
}
