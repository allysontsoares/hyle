import { Checkbox } from "@/components/ui/checkbox";

export default function Example() {
  return (
    <div style={{ display: "grid", gap: 12 }}>
      <Checkbox name="news" defaultChecked>
        Send me the newsletter
      </Checkbox>
      <Checkbox checked="indeterminate">Some of them</Checkbox>
      <Checkbox invalid>I accept the terms</Checkbox>
      <Checkbox disabled>Not available</Checkbox>
    </div>
  );
}
