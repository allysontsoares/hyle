import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

const VARIANTS = ["line", "outline", "enclosed"] as const;

export default function Example() {
  return (
    <div style={{ display: "grid", gap: 32 }}>
      {VARIANTS.map((variant) => (
        <Tabs key={variant} variant={variant} defaultValue="one">
          <TabsList aria-label={variant}>
            <TabsTrigger value="one">Account</TabsTrigger>
            <TabsTrigger value="two">Team</TabsTrigger>
          </TabsList>
        </Tabs>
      ))}
    </div>
  );
}
