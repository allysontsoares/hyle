/** Park UI's `card` slot recipe (Park UI, MIT) as Tailwind classes. */
import type { CardSlot } from "../../../shared/spec/card.spec";

export type { CardSlot };

export const cardClasses = {
  root: "bg-bg-default rounded-l3 [box-shadow:var(--shadows-lg)] flex flex-col overflow-hidden relative",
  header: "flex flex-col gap-1 p-6",
  body: "flex flex-[1_1_0%] flex-col px-6 pb-6",
  footer: "flex justify-end px-6 pb-6 pt-2",
  title: "text-fg-default text-lg leading-7 font-semibold",
  description: "text-fg-muted text-sm leading-5",
} satisfies Record<CardSlot, string>;
