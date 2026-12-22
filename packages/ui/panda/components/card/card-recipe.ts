/** Park UI's `card` slot recipe (Park UI, MIT) as Panda atomic styles. */
import { css } from "../../styled-system/css";

import type { CardSlot } from "../../../shared/spec/card.spec";

export type { CardSlot };

export const cardClasses = {
  root: css({
    background: "bg.default",
    borderRadius: "l3",
    boxShadow: "lg",
    display: "flex",
    flexDirection: "column",
    overflow: "hidden",
    position: "relative",
  }),
  header: css({ display: "flex", flexDirection: "column", gap: "1", padding: "6" }),
  body: css({
    display: "flex",
    flex: "1 1 0%",
    flexDirection: "column",
    paddingInline: "6",
    paddingBottom: "6",
  }),
  footer: css({
    display: "flex",
    justifyContent: "flex-end",
    paddingInline: "6",
    paddingBottom: "6",
    paddingTop: "2",
  }),
  title: css({
    color: "fg.default",
    fontSize: "lg",
    lineHeight: "1.75rem",
    fontWeight: "semibold",
  }),
  description: css({ color: "fg.muted", fontSize: "sm", lineHeight: "1.25rem" }),
} satisfies Record<CardSlot, string>;
