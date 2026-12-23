"use client";

/** Slider on Ark UI's `Slider`: one thumb per number in `value`, so two make a range. */
import { Slider as Ark } from "@ark-ui/react/slider";
import type { ComponentProps, ReactNode } from "react";

import type { SliderSize } from "../../../shared/spec/slider.spec";
import { cn as cx } from "tailwind-variants";
import { sliderClasses } from "./slider-variants";

export interface SliderMark {
  value: number;
  label?: ReactNode;
}

export type SliderProps = Omit<ComponentProps<typeof Ark.Root>, "children" | "orientation"> & {
  /** Without it, pass `aria-label`: a list with the name of each thumb. */
  label?: ReactNode;
  marks?: readonly SliderMark[];
  /** Show the value above the track. */
  showValue?: boolean;
  size?: SliderSize | undefined;
};

export function Slider({
  label,
  marks,
  showValue = false,
  size,
  className,
  ...props
}: SliderProps) {
  const classes = sliderClasses({ size });
  return (
    <Ark.Root className={cx(classes.root, className)} {...props}>
      {label || showValue ? (
        <div className={classes.header}>
          {label ? <Ark.Label className={classes.label}>{label}</Ark.Label> : <span />}
          {showValue ? <Ark.ValueText className={classes.label} /> : null}
        </div>
      ) : null}
      <Ark.Control className={classes.control}>
        <Ark.Track className={classes.track}>
          <Ark.Range className={classes.range} />
        </Ark.Track>
        <Ark.Context>
          {({ value }) =>
            value.map((_, index) => (
              // oxlint-disable-next-line react/no-array-index-key -- thumbs are their position
              <Ark.Thumb key={index} index={index} className={classes.thumb}>
                <Ark.HiddenInput />
              </Ark.Thumb>
            ))
          }
        </Ark.Context>
      </Ark.Control>
      {marks ? (
        <Ark.MarkerGroup className={classes.markerGroup}>
          {marks.map((mark) => (
            <Ark.Marker key={mark.value} value={mark.value} className={classes.marker}>
              {mark.label}
            </Ark.Marker>
          ))}
        </Ark.MarkerGroup>
      ) : null}
    </Ark.Root>
  );
}
