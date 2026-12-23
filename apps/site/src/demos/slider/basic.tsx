import { Slider } from "@/components/ui/slider";

export default function Example() {
  return (
    <div style={{ width: 280 }}>
      <Slider label="Volume" name="volume" defaultValue={[60]} showValue />
    </div>
  );
}
