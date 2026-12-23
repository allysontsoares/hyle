/**
 * Park UI's `pagination` slot recipe (Park UI, MIT) as Panda atomic styles. As in Park's demo,
 * pages are outline buttons and the arrows ghost icon buttons.
 */
import { css } from "../../styled-system/css";

import { buttonRecipe, iconButtonRecipe } from "../button/button-recipe";

/** One class name per slot. */
export const paginationClasses = {
  root: css({ display: "flex", flexWrap: "wrap", gap: "2.5" }),
  ellipsis: css({
    alignItems: "center",
    color: "fg.default",
    display: "inline-flex",
    fontWeight: "semibold",
    paddingInline: "2",
  }),
  item: css(
    buttonRecipe.raw({ variant: "outline" }),
    css.raw({ fontVariantNumeric: "tabular-nums" }),
  ),
  prevTrigger: css(iconButtonRecipe.raw({ variant: "ghost" })),
  nextTrigger: css(iconButtonRecipe.raw({ variant: "ghost" })),
};
