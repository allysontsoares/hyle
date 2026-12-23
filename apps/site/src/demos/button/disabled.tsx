import { Button } from "@/components/ui/button";

export default function Example() {
  return (
    <div style={{ display: "flex", gap: 12 }}>
      <Button disabled>Solid</Button>
      <Button variant="outline" disabled>
        Outline
      </Button>
    </div>
  );
}
