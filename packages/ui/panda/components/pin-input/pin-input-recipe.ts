/**
 * Park UI's `pinInput` slot recipe (Park UI, MIT) as a Panda atomic slot recipe, on the input's
 * recipe.
 */
import { css, sva } from "../../styled-system/css";

import type { PinInputSize } from "../../../shared/spec/pin-input.spec";
import { inputRecipe } from "../input/input-recipe";

export type { PinInputSize };

export const pinInputRecipe = sva({
  slots: ["root", "label", "control", "input"],
  base: {
    root: { display: "flex", flexDirection: "column", gap: "1.5" },
    label: { color: "fg.default", fontWeight: "medium" },
    control: { display: "flex", gap: "2" },
    input: {
      paddingInline: "0",
      textAlign: "center",
      // Not in Park: invalid look.
      "&[data-invalid]": { colorPalette: "red", borderColor: "colorPalette.default" },
    },
  },
  variants: {
    size: {
      xs: {
        label: { fontSize: "sm", lineHeight: "1.25rem" },
        input: { width: "8" },
      },
      sm: {
        label: { fontSize: "sm", lineHeight: "1.25rem" },
        input: { width: "9" },
      },
      md: {
        label: { fontSize: "sm", lineHeight: "1.25rem" },
        input: { width: "10" },
      },
      lg: {
        label: { fontSize: "sm", lineHeight: "1.25rem" },
        input: { width: "11" },
      },
      xl: {
        label: { fontSize: "md", lineHeight: "1.5rem" },
        input: { width: "12" },
      },
      "2xl": {
        label: { fontSize: "md", lineHeight: "1.5rem" },
        input: { width: "16" },
      },
    },
  },
  defaultVariants: { size: "md" },
});

/** One class name per slot. */
export function pinInputClasses(props: { size?: PinInputSize | undefined } = {}) {
  return {
    ...pinInputRecipe(props),
    input: css(inputRecipe.raw({ size: props.size }), pinInputRecipe.raw(props).input),
  };
}
