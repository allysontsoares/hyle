import { Badge } from "@/components/ui/badge";

export default function Example() {
  return (
    <div style={{ display: "flex", gap: 12 }}>
      <Badge variant="solid">Solid</Badge>
      <Badge variant="subtle">Subtle</Badge>
      <Badge variant="outline">Outline</Badge>
    </div>
  );
}
