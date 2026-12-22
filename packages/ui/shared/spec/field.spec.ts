/**
 * Field — Ark `Field` anatomy. Park 0.20 has no field recipe: the label follows `formLabel`,
 * the controls follow `input` / `textarea`. Helper text, error text and the required
 * indicator have no Park recipe and are derived from the tokens, as are the red border and
 * ring of an invalid control (Ark sets `data-invalid` on it).
 */
import { defineSpec } from "./common";

export const formLabelSpec = defineSpec({
  name: "form-label",
  parkRecipe: "formLabel",
  variants: { size: ["sm", "md", "lg", "xl"] },
  defaultVariants: { size: "md" },
  colorPalette: null,
  states: [],
});

export const textareaSpec = defineSpec({
  name: "textarea",
  parkRecipe: "textarea",
  variants: { size: ["sm", "md", "lg", "xl"] },
  defaultVariants: { size: "md" },
  colorPalette: "accent",
  states: ["disabled", "focus"],
});

export const fieldSpec = defineSpec({
  name: "field",
  parkRecipe: null,
  slots: ["root", "label", "input", "textarea", "helperText", "errorText", "requiredIndicator"],
  variants: {},
  defaultVariants: {},
  colorPalette: null,
  states: ["disabled"],
  composes: {
    label: { component: "form-label", variants: {} },
    input: { component: "input", variants: {} },
    textarea: { component: "textarea", variants: {} },
  },
});

export const FORM_LABEL_SIZES = formLabelSpec.variants.size;
export const TEXTAREA_SIZES = textareaSpec.variants.size;
export type FormLabelSize = (typeof FORM_LABEL_SIZES)[number];
export type TextareaSize = (typeof TEXTAREA_SIZES)[number];

export interface FieldSpecProps {
  disabled?: boolean;
  invalid?: boolean;
  required?: boolean;
  readOnly?: boolean;
}
