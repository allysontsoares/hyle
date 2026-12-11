/** Park UI's `input` recipe (Park UI, MIT) as a Panda atomic recipe. Palette: accent. */
import { css, cva, type RecipeVariantProps } from "../../styled-system/css";
import type { SystemStyleObject } from "../../styled-system/types";

import type { InputSize } from "../../../shared/spec/input.spec";

export type { InputSize };

/** Focus ring; also used by composites whose focus sits on a child (`_focusWithin`). */
export const inputFocusStyle: SystemStyleObject = {
  boxShadow: "0 0 0 1px var(--colors-color-palette-default)",
  borderColor: "colorPalette.default",
};

export const inputRecipe = cva({
  base: {
    colorPalette: "accent",
    appearance: "none",
    background: "none",
    borderRadius: "l2",
    borderColor: "border.default",
    borderWidth: "1px",
    color: "fg.default",
    outline: "0",
    position: "relative",
    width: "full",
    transitionDuration: "normal",
    transitionProperty: "box-shadow, border-color",
    transitionTimingFunction: "default",
    _disabled: { opacity: 0.4, cursor: "not-allowed" },
    _focus: inputFocusStyle,
  },
  variants: {
    size: {
      "2xs": { paddingInline: "1.5", height: "7", minWidth: "7", fontSize: "xs" },
      xs: { paddingInline: "2", height: "8", minWidth: "8", fontSize: "xs" },
      sm: { paddingInline: "2.5", height: "9", minWidth: "9", fontSize: "sm" },
      md: { paddingInline: "3", height: "10", minWidth: "10", fontSize: "md" },
      lg: { paddingInline: "3.5", height: "11", minWidth: "11", fontSize: "md" },
      xl: { paddingInline: "4", height: "12", minWidth: "12", fontSize: "lg" },
      "2xl": {
        paddingInline: "2",
        height: "16",
        minWidth: "16",
        fontSize: "3xl",
        lineHeight: "2.375rem",
      },
    } satisfies Record<InputSize, SystemStyleObject>,
  },
  defaultVariants: { size: "md" },
});

export type InputRecipeProps = NonNullable<RecipeVariantProps<typeof inputRecipe>>;

export function inputClassName(props: InputRecipeProps = {}): string {
  return css(inputRecipe.raw(props));
}
