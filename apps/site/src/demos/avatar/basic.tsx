import { Avatar } from "@/components/ui/avatar";

export default function Example() {
  return (
    <div style={{ display: "flex", gap: 12 }}>
      <Avatar name="Ada Lovelace" />
      <Avatar name="Broken Picture" src="/missing.png" />
      <Avatar />
    </div>
  );
}
