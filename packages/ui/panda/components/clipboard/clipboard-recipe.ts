/**
 * Park UI's `clipboard` slot recipe (Park UI, MIT) as Panda atomic styles. As in Park's demo, the
 * label, input and trigger are the form label, the input and an outline icon button.
 */
import { css } from "../../styled-system/css";

import { iconButtonRecipe } from "../button/button-recipe";
import { formLabelRecipe } from "../field/field-recipe";
import { inputRecipe } from "../input/input-recipe";

/** One class name per slot. */
export const clipboardClasses = {
  root: css({ display: "flex", flexDirection: "column", gap: "1.5" }),
  label: css(formLabelRecipe.raw()),
  control: css({ display: "flex", gap: "3" }),
  input: css(inputRecipe.raw()),
  trigger: css(iconButtonRecipe.raw({ variant: "outline" })),
};
