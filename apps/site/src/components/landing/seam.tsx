"use client";

import { useRef, useState, type FocusEvent, type KeyboardEvent, type PointerEvent } from "react";

import { Specimen as PandaSpecimen } from "@/generated/panda/specimen";
import { ENGINE_LABELS } from "@/lib/preferences";
import { Specimen, type SpecimenState } from "./specimen";

const ACCENTS = { panda: "yellow", tailwind: "cyan" };

const clamp = (value: number) => Math.min(100, Math.max(0, value));

/**
 * One screen rendered twice, Panda on the left of a draggable seam and Tailwind on the right.
 * Each side takes its engine's own color as accent; the rest of the theme is the page's.
 * The Tailwind copy is the live one; the Panda copy lies over it, inert, and follows its state.
 */
export function Seam() {
  const frame = useRef<HTMLDivElement>(null);
  const [seam, setSeam] = useState(68);
  const [state, setState] = useState<SpecimenState>({
    name: "Acme",
    period: "year",
    seats: 12,
    alerts: true,
    terms: true,
  });
  const change = (next: Partial<SpecimenState>) => setState((now) => ({ ...now, ...next }));

  const percentAt = (clientX: number) => {
    const box = frame.current?.getBoundingClientRect();
    return box ? clamp(((clientX - box.left) / box.width) * 100) : seam;
  };
  const drag = (event: PointerEvent<HTMLDivElement>) => {
    if (event.currentTarget.hasPointerCapture(event.pointerId)) setSeam(percentAt(event.clientX));
  };
  const step = (event: KeyboardEvent) => {
    const moves: Record<string, number> = {
      ArrowLeft: seam - 2,
      ArrowRight: seam + 2,
      Home: 0,
      End: 100,
    };
    const next = moves[event.key];
    if (next === undefined) return;
    event.preventDefault();
    setSeam(clamp(next));
  };
  // The Panda copy would hide the focus ring of a control under it: move the seam out of the way.
  const reveal = (event: FocusEvent) => {
    if (!event.target.matches(":focus-visible")) return;
    const left = percentAt(event.target.getBoundingClientRect().left - 12);
    setSeam((now) => Math.min(now, left));
  };

  return (
    <div>
      <div className="mb-3 flex justify-between text-sm font-medium">
        <span className="flex items-center gap-2" data-accent={ACCENTS.panda}>
          <span className="size-3 rounded-full bg-accent-default" />
          {ENGINE_LABELS.panda}
        </span>
        <span className="flex items-center gap-2" data-accent={ACCENTS.tailwind}>
          {ENGINE_LABELS.tailwind}
          <span className="size-3 rounded-full bg-accent-default" />
        </span>
      </div>
      <div ref={frame} className="relative isolate rounded-l3 border border-border-default">
        <div
          data-accent={ACCENTS.tailwind}
          onFocusCapture={reveal}
          className="overflow-hidden rounded-l3"
        >
          <Specimen state={state} onChange={change} />
        </div>
        <div
          inert
          data-accent={ACCENTS.panda}
          className="pointer-events-none absolute inset-0 z-1 overflow-hidden rounded-l3"
          style={{ clipPath: `inset(0 ${100 - seam}% 0 0)` }}
        >
          <PandaSpecimen state={state} onChange={change} />
        </div>
        <div
          // A range input cannot be a full-height line.
          // oxlint-disable-next-line jsx-a11y/prefer-tag-over-role
          role="slider"
          tabIndex={0}
          aria-label="Seam between Panda CSS and Tailwind CSS"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(seam)}
          aria-valuetext={`${Math.round(seam)}% rendered by Panda CSS`}
          onPointerDown={(event) => event.currentTarget.setPointerCapture(event.pointerId)}
          onPointerMove={drag}
          onKeyDown={step}
          className="group absolute -inset-y-3 z-2 flex w-8 -translate-x-1/2 cursor-ew-resize touch-none justify-center outline-none"
          style={{ left: `${seam}%` }}
        >
          <span className="h-full w-0.5 bg-fg-default" />
          <span className="absolute top-1/2 flex h-10 w-6 -translate-y-1/2 items-center justify-center gap-1 rounded-l2 bg-fg-default text-bg-canvas outline-offset-2 outline-fg-default group-focus-visible:outline-2">
            <span className="h-4 w-px bg-current" />
            <span className="h-4 w-px bg-current" />
          </span>
        </div>
      </div>
    </div>
  );
}
