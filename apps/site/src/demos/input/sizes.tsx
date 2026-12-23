import { Input } from "@/components/ui/input";

const SIZES = ["xs", "sm", "md", "lg", "xl"] as const;

export default function Example() {
  return (
    <div style={{ display: "grid", gap: 12, width: 280 }}>
      {SIZES.map((size) => (
        <Input key={size} size={size} aria-label={size} placeholder={size} />
      ))}
    </div>
  );
}
