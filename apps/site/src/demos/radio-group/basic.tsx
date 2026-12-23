import { RadioGroup, RadioGroupItem, RadioGroupLabel } from "@/components/ui/radio-group";

export default function Example() {
  return (
    <RadioGroup name="plan" defaultValue="team">
      <RadioGroupLabel>Plan</RadioGroupLabel>
      <RadioGroupItem value="free">Free</RadioGroupItem>
      <RadioGroupItem value="team">Team</RadioGroupItem>
      <RadioGroupItem value="company" disabled>
        Company
      </RadioGroupItem>
    </RadioGroup>
  );
}
