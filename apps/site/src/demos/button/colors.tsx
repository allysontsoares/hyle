import { Button } from "@/components/ui/button";

export default function Example() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
      <Button colorPalette="red">Delete</Button>
      <Button colorPalette="green">Approve</Button>
      <Button colorPalette="amber" variant="subtle">
        Review
      </Button>
    </div>
  );
}
