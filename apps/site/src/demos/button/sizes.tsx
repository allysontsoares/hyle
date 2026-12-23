import { Button } from "@/components/ui/button";

const SIZES = ["xs", "sm", "md", "lg", "xl", "2xl"] as const;

export default function Example() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 12 }}>
      {SIZES.map((size) => (
        <Button key={size} size={size}>
          Save
        </Button>
      ))}
    </div>
  );
}
