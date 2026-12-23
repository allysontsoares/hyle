import { Skeleton } from "@/components/ui/skeleton";

export default function Example() {
  return (
    <div style={{ display: "grid", gap: 12, width: 280 }}>
      <Skeleton style={{ height: 96 }} />
      <Skeleton style={{ height: 16 }} />
      <Skeleton style={{ height: 16, width: "60%" }} />
    </div>
  );
}
