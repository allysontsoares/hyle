import { Badge } from "@/components/ui/badge";

export default function Example() {
  return (
    <div style={{ display: "flex", gap: 12 }}>
      <Badge colorPalette="green">Paid</Badge>
      <Badge colorPalette="amber">Pending</Badge>
      <Badge colorPalette="red">Failed</Badge>
    </div>
  );
}
