import { TagsInput } from "@/components/ui/tags-input";

export default function Example() {
  return (
    <div style={{ width: 320 }}>
      <TagsInput label="Topics" defaultValue={["react", "css"]} placeholder="Add a topic" />
    </div>
  );
}
