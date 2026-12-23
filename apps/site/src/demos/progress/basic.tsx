import { Progress, ProgressCircle } from "@/components/ui/progress";

export default function Example() {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 32 }}>
      <div style={{ width: 240 }}>
        <Progress label="Upload" defaultValue={60} showValue />
      </div>
      <ProgressCircle aria-label="Upload" defaultValue={60} showValue />
    </div>
  );
}
