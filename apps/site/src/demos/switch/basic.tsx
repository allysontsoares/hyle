import { Switch } from "@/components/ui/switch";

export default function Example() {
  return (
    <div style={{ display: "grid", gap: 12 }}>
      <Switch name="alerts" defaultChecked>
        Email alerts
      </Switch>
      <Switch disabled>Not available</Switch>
    </div>
  );
}
