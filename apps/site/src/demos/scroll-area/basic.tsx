import { ScrollArea } from "@/components/ui/scroll-area";

const LINES = Array.from({ length: 20 }, (_, index) => `Line ${index + 1}`);

export default function Example() {
  return (
    <ScrollArea style={{ width: 240, height: 160 }}>
      <div style={{ padding: 12 }}>
        {LINES.map((line) => (
          <p key={line}>{line}</p>
        ))}
      </div>
    </ScrollArea>
  );
}
