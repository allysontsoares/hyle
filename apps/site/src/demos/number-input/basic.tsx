import { NumberInput } from "@/components/ui/number-input";

export default function Example() {
  return (
    <div style={{ width: 200 }}>
      <NumberInput label="Quantity" name="quantity" defaultValue="3" min={0} max={10} />
    </div>
  );
}
