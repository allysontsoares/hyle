import { Input } from "@/components/ui/input";

export default function Example() {
  return (
    <div style={{ display: "grid", gap: 12, width: 280 }}>
      <Input aria-label="Name" placeholder="Your name" />
      <Input aria-label="Company" placeholder="Not available" disabled />
    </div>
  );
}
