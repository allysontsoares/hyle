import { Select } from "@/components/ui/select";

const FRUITS = [
  { value: "apple", label: "Apple" },
  { value: "banana", label: "Banana" },
  { value: "cherry", label: "Cherry", disabled: true },
  { value: "grape", label: "Grape" },
];

export default function Example() {
  return (
    <div style={{ width: 240 }}>
      <Select label="Fruit" name="fruit" placeholder="Pick a fruit" options={FRUITS} />
    </div>
  );
}
