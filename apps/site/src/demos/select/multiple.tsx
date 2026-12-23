import { Select } from "@/components/ui/select";

const FRUITS = [
  { value: "apple", label: "Apple" },
  { value: "banana", label: "Banana" },
  { value: "grape", label: "Grape" },
];

export default function Example() {
  return (
    <div style={{ width: 240 }}>
      <Select label="Fruits" multiple defaultValue={["apple", "grape"]} options={FRUITS} />
    </div>
  );
}
