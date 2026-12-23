"use client";

import {
  ACCENT_COLORS,
  BORDER_RADII,
  GRAY_COLORS,
} from "@hyle-ui/react/shared/tokens/theme-options";
import { useId, type ReactNode } from "react";

import { Popover, PopoverContent, PopoverTitle, PopoverTrigger } from "@/components/ui/popover";
import { setPreference, usePreferences, type Preferences } from "@/lib/preferences";

const dot = (scale: string) => ({ background: `var(--colors-${scale}-9)` });

function Choices({
  name,
  label,
  values,
  children,
}: {
  name: Exclude<keyof Preferences, "engine">;
  label: string;
  values: readonly string[];
  children: (value: string) => ReactNode;
}) {
  const group = useId();
  const selected = usePreferences()[name];
  return (
    <fieldset>
      <legend className="mb-2 text-sm font-medium">
        {label}: <span className="text-fg-muted">{selected}</span>
      </legend>
      <div className="flex flex-wrap gap-1.5">
        {values.map((value) => (
          <label key={value} className="relative cursor-pointer" title={value}>
            <input
              type="radio"
              name={`${group}-${name}`}
              value={value}
              aria-label={value}
              checked={value === selected}
              onChange={() => setPreference(name, value)}
              className="peer absolute inset-0 cursor-pointer appearance-none"
            />
            <span className="flex rounded-l2 outline-offset-2 outline-fg-default peer-checked:outline-2 peer-focus-visible:outline-2 peer-focus-visible:outline-accent-default">
              {children(value)}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

/** Accent, gray and radius for the whole site. */
export function ThemeChoices() {
  return (
    <div className="not-prose grid gap-5">
      <div>
        <Choices name="accent" label="Accent" values={ACCENT_COLORS}>
          {(value) => <span className="size-6 rounded-l2" style={dot(value)} />}
        </Choices>
        <p className="mt-2 hidden text-xs text-fg-muted dark:block">
          In dark mode the accent is always the neutral scale, as in Park UI. Switch to light to see
          it.
        </p>
      </div>
      <Choices name="gray" label="Gray" values={GRAY_COLORS}>
        {(value) => <span className="size-6 rounded-l2" style={dot(value)} />}
      </Choices>
      <Choices name="radius" label="Radius" values={BORDER_RADII}>
        {(value) => (
          <span className="rounded-l2 border border-border-default px-2 py-1 text-xs">{value}</span>
        )}
      </Choices>
    </div>
  );
}

/** The same choices behind a button, in the navigation bar. */
export function ThemePicker() {
  const { accent } = usePreferences();
  return (
    <Popover positioning={{ placement: "bottom-end" }}>
      <PopoverTrigger variant="outline" size="sm">
        <span className="size-3.5 rounded-full" style={dot(accent)} />
        Theme
      </PopoverTrigger>
      <PopoverContent className="w-80">
        <PopoverTitle className="mb-4">Theme</PopoverTitle>
        <ThemeChoices />
      </PopoverContent>
    </Popover>
  );
}
