/**
 * Park UI's `clipboard` slot recipe (Park UI, MIT) as Tailwind classes. As in Park's demo, the
 * label, input and trigger are the form label, the input and an outline icon button.
 */
import { iconButtonVariants } from "../button/button-variants";
import { formLabelVariants } from "../field/field-variants";
import { inputVariants } from "../input/input-variants";

/** One class name per slot. */
export const clipboardClasses = {
  root: "flex flex-col gap-1.5",
  label: formLabelVariants(),
  control: "flex gap-3",
  input: inputVariants(),
  trigger: iconButtonVariants({ variant: "outline" }),
};
