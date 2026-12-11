/**
 * `tv` that knows Hylē's `palette-<name>` utilities, so a `palette-*` class passed by the
 * caller replaces the one a variant sets (like Panda's `colorPalette` prop).
 */
import { createTV } from "tailwind-variants/config";

import { COLOR_PALETTES } from "../../../shared/spec/common";

export const tv = createTV({
  twMergeConfig: {
    extend: { classGroups: { palette: [{ palette: [...COLOR_PALETTES] }] } },
  },
});

export type { VariantProps } from "tailwind-variants/config";
