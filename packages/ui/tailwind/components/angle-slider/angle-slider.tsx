"use client";

/**
 * Dial for an angle, on Ark UI's `AngleSlider`: drag, click or arrow keys (Shift for bigger
 * steps). Parts for free composition, plus `AngleSlider`, with everything in place.
 */
import { AngleSlider as Ark, useAngleSliderContext } from "@ark-ui/react/angle-slider";
import type { ComponentProps, ReactNode } from "react";

import { cn as cx } from "tailwind-variants";
import { angleSliderClasses as classes } from "./angle-slider-variants";

export { useAngleSliderContext };

export type AngleSliderRootProps = ComponentProps<typeof Ark.Root>;

/** Ark's root, with the hidden input for forms (`name`). */
export function AngleSliderRoot({ className, children, ...props }: AngleSliderRootProps) {
  return (
    <Ark.Root className={cx(classes.root, className)} {...props}>
      {children}
      <Ark.HiddenInput />
    </Ark.Root>
  );
}

export function AngleSliderLabel({ className, ...props }: ComponentProps<typeof Ark.Label>) {
  return <Ark.Label className={cx(classes.label, className)} {...props} />;
}

/** The dial. Holds the markers, the thumb and the value. */
export function AngleSliderControl({ className, ...props }: ComponentProps<typeof Ark.Control>) {
  return <Ark.Control className={cx(classes.control, className)} {...props} />;
}

export function AngleSliderThumb({ className, ...props }: ComponentProps<typeof Ark.Thumb>) {
  return <Ark.Thumb className={cx(classes.thumb, className)} {...props} />;
}

export function AngleSliderMarkerGroup({
  className,
  ...props
}: ComponentProps<typeof Ark.MarkerGroup>) {
  return <Ark.MarkerGroup className={cx(classes.markerGroup, className)} {...props} />;
}

export function AngleSliderMarker({ className, ...props }: ComponentProps<typeof Ark.Marker>) {
  return <Ark.Marker className={cx(classes.marker, className)} {...props} />;
}

/** The angle at the center of the dial, in degrees unless you pass children. */
export function AngleSliderValueText({
  className,
  children,
  ...props
}: ComponentProps<typeof Ark.ValueText>) {
  const { value } = useAngleSliderContext();
  return (
    <Ark.ValueText className={cx(classes.valueText, className)} {...props}>
      {children ?? `${value}°`}
    </Ark.ValueText>
  );
}

const MARKERS = [0, 45, 90, 135, 180, 225, 270, 315];

export type AngleSliderProps = Omit<AngleSliderRootProps, "children"> & {
  /** Without it, pass an `aria-label`. */
  label?: ReactNode;
  /** Angles to mark on the dial. Default: every 45°. */
  markers?: readonly number[];
};

/** Label, dial with markers and thumb, and the value at its center. */
export function AngleSlider({ label, markers = MARKERS, ...props }: AngleSliderProps) {
  return (
    <AngleSliderRoot {...props}>
      {label ? <AngleSliderLabel>{label}</AngleSliderLabel> : null}
      <AngleSliderControl>
        <AngleSliderMarkerGroup>
          {markers.map((angle) => (
            <AngleSliderMarker key={angle} value={angle} />
          ))}
        </AngleSliderMarkerGroup>
        <AngleSliderThumb />
        <AngleSliderValueText />
      </AngleSliderControl>
    </AngleSliderRoot>
  );
}
