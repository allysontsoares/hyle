/** Park UI's `skeleton` recipe (Park UI, MIT) as Panda atomic styles. */
import { css } from "../../styled-system/css";

/** One class name per slot. */
export const skeletonClasses = {
  self: css({
    animation: "skeleton-pulse",
    backgroundClip: "padding-box",
    background: "gray.a4",
    borderRadius: "l3",
    color: "transparent",
    cursor: "default",
    pointerEvents: "none",
    userSelect: "none",
    "&::before, &::after, & *": { visibility: "hidden" },
  }),
};
