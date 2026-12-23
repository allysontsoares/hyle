import { Textarea } from "@/components/ui/textarea";

export default function Example() {
  return (
    <div style={{ width: 320 }}>
      <Textarea aria-label="Message" placeholder="Write a message" rows={4} />
    </div>
  );
}
