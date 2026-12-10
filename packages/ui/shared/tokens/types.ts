/** CSS custom property name (`--colors-bg-default`) → value. */
export type VarMap = Record<string, string>;

/** Variables for the default (light) scope and the overrides applied under `.dark`. */
export interface ModeVars {
  base: VarMap;
  dark: VarMap;
}

/** Keyframe name → step selector (`from`, `50%`…) → declarations. */
export type Keyframes = Record<string, Record<string, Record<string, string>>>;
