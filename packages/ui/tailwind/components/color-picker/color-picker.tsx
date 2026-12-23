"use client";

/**
 * Color picker on Ark UI's `ColorPicker`: a field for the hex value, and a popover with the area,
 * hue and transparency sliders and ready-made colors. Values are Ark's `Color`: make one with
 * `parseColor("#3e63dd")`.
 */
import { ColorPicker as Ark } from "@ark-ui/react/color-picker";
import { Portal } from "@ark-ui/react/portal";
import type { ComponentProps, ReactNode } from "react";

import { cn as cx } from "tailwind-variants";
import { colorPickerClasses as classes } from "./color-picker-variants";

export { parseColor } from "@ark-ui/react/color-picker";

export type ColorPickerProps = Omit<ComponentProps<typeof Ark.Root>, "children"> & {
  label?: ReactNode;
  /** Ready-made colors, in any CSS format. */
  swatches?: readonly string[];
  /** Render the popover at the end of `<body>`. Default `true`. */
  portal?: boolean;
};

const EyeDropperIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden
  >
    <path d="m2 22 1-1h3l9-9M3 21v-3l9-9M15 6l3.4-3.4a2.1 2.1 0 1 1 3 3L18 9l.4.4a2.1 2.1 0 1 1-3 3l-3.8-3.8a2.1 2.1 0 1 1 3-3z" />
  </svg>
);

/** Only Chromium browsers can pick a color from the screen. */
const hasEyeDropper = () => typeof window !== "undefined" && "EyeDropper" in window;

export function ColorPicker({
  label,
  swatches,
  portal = true,
  className,
  ...props
}: ColorPickerProps) {
  return (
    <Ark.Root lazyMount unmountOnExit className={cx(classes.root, className)} {...props}>
      {label ? <Ark.Label className={classes.label}>{label}</Ark.Label> : null}
      <Ark.Control className={classes.control}>
        <Ark.ChannelInput channel="hex" className={classes.channelInput} />
        <Ark.Trigger className={classes.trigger}>
          <Ark.ValueSwatch className={classes.swatch} />
        </Ark.Trigger>
      </Ark.Control>
      <Portal disabled={!portal}>
        <Ark.Positioner>
          <Ark.Content className={classes.content}>
            <Ark.Area className={classes.area}>
              <Ark.AreaBackground className={classes.areaBackground} />
              <Ark.AreaThumb className={classes.areaThumb} />
            </Ark.Area>
            <div className={classes.row}>
              {hasEyeDropper() ? (
                <Ark.EyeDropperTrigger className={classes.eyeDropperTrigger}>
                  <EyeDropperIcon />
                </Ark.EyeDropperTrigger>
              ) : null}
              <div className={classes.sliders}>
                <Ark.ChannelSlider channel="hue" className={classes.channelSlider}>
                  <Ark.ChannelSliderTrack className={classes.channelSliderTrack} />
                  <Ark.ChannelSliderThumb className={classes.channelSliderThumb} />
                </Ark.ChannelSlider>
                <Ark.ChannelSlider channel="alpha" className={classes.channelSlider}>
                  <Ark.TransparencyGrid size="8px" className={classes.transparencyGrid} />
                  <Ark.ChannelSliderTrack className={classes.channelSliderTrack} />
                  <Ark.ChannelSliderThumb className={classes.channelSliderThumb} />
                </Ark.ChannelSlider>
              </div>
            </div>
            <div className={classes.row}>
              <Ark.ChannelInput channel="hex" className={classes.hexInput} />
              <Ark.ChannelInput channel="alpha" className={classes.alphaInput} />
            </div>
            {swatches ? (
              <Ark.SwatchGroup className={classes.swatchGroup}>
                {swatches.map((color) => (
                  <Ark.SwatchTrigger key={color} value={color} className={classes.swatchTrigger}>
                    <Ark.Swatch value={color} className={classes.swatch} />
                  </Ark.SwatchTrigger>
                ))}
              </Ark.SwatchGroup>
            ) : null}
          </Ark.Content>
        </Ark.Positioner>
      </Portal>
      <Ark.HiddenInput />
    </Ark.Root>
  );
}
