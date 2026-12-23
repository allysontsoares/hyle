import { TreeView } from "@/components/ui/tree-view";

const FILES = [
  {
    value: "src",
    label: "src",
    children: [
      { value: "app", label: "app.tsx" },
      {
        value: "components",
        label: "components",
        children: [
          { value: "button", label: "button.tsx" },
          { value: "card", label: "card.tsx" },
        ],
      },
    ],
  },
  { value: "readme", label: "README.md" },
];

export default function Example() {
  return (
    <div style={{ width: 280 }}>
      <TreeView label="Project" items={FILES} defaultExpandedValue={["src"]} />
    </div>
  );
}
