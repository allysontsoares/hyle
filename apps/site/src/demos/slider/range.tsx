import { Slider } from "@/components/ui/slider";

const MARKS = [
  { value: 25, label: "25" },
  { value: 50, label: "50" },
  { value: 75, label: "75" },
];

export default function Example() {
  return (
    <div style={{ width: 280 }}>
      <Slider label="Price" defaultValue={[20, 70]} marks={MARKS} showValue />
    </div>
  );
}
