"use client";

import { useSyncExternalStore } from "react";

export type Engine = "panda" | "tailwind";

/** Reader choices, kept in `localStorage`. The theme ones are attributes on `<html>`. */
export interface Preferences {
  engine: Engine;
  accent: string;
  gray: string;
  radius: string;
}

export const ENGINE_LABELS: Record<Engine, string> = {
  panda: "Panda CSS",
  tailwind: "Tailwind CSS",
};

const KEY = "hyle-preferences";
export const DEFAULTS: Preferences = {
  engine: "tailwind",
  accent: "indigo",
  gray: "neutral",
  radius: "sm",
};

const listeners = new Set<() => void>();
let current: Preferences | undefined;

function read(): Preferences {
  if (!current) {
    current = DEFAULTS;
    try {
      current = { ...DEFAULTS, ...JSON.parse(localStorage.getItem(KEY) ?? "{}") } as Preferences;
    } catch {
      // Storage blocked or unreadable: the defaults do.
    }
  }
  return current;
}

export function setPreference<K extends keyof Preferences>(key: K, value: Preferences[K]): void {
  current = { ...read(), [key]: value };
  if (key !== "engine") document.documentElement.setAttribute(`data-${key}`, value);
  try {
    localStorage.setItem(KEY, JSON.stringify(current));
  } catch {
    // The choice still holds for this visit.
  }
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function usePreferences(): Preferences {
  return useSyncExternalStore(subscribe, read, () => DEFAULTS);
}
