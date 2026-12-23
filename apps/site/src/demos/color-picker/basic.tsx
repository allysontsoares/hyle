"use client";

import { ColorPicker, parseColor } from "@/components/ui/color-picker";

const SWATCHES = ["#e5484d", "#f76b15", "#ffc53d", "#30a46c", "#0090ff", "#3e63dd", "#8e4ec6"];

export default function Example() {
  return <ColorPicker label="Accent" defaultValue={parseColor("#3e63dd")} swatches={SWATCHES} />;
}
