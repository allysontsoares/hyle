import { Avatar } from "@/components/ui/avatar";

const SIZES = ["xs", "sm", "md", "lg", "xl", "2xl"] as const;

export default function Example() {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
      {SIZES.map((size) => (
        <Avatar key={size} size={size} name="Ada Lovelace" />
      ))}
    </div>
  );
}
