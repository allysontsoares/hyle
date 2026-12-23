import { Combobox } from "@/components/ui/combobox";

const FRUITS = [
  { value: "apple", label: "Apple" },
  { value: "banana", label: "Banana" },
  { value: "cherry", label: "Cherry", disabled: true },
  { value: "grape", label: "Grape" },
];

export default function Example() {
  return (
    <div style={{ width: 240 }}>
      <Combobox
        label="Fruit"
        name="fruit"
        placeholder="Search fruits"
        emptyText="No fruit found"
        options={FRUITS}
      />
    </div>
  );
}
