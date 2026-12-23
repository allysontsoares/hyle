import { Field, FieldInput, FieldLabel } from "@/components/ui/field";
import { Fieldset, FieldsetHelperText, FieldsetLegend } from "@/components/ui/fieldset";

export default function Example() {
  return (
    <Fieldset style={{ width: 280 }}>
      <FieldsetLegend>Contact</FieldsetLegend>
      <FieldsetHelperText>How we reach you.</FieldsetHelperText>
      <Field>
        <FieldLabel>Email</FieldLabel>
        <FieldInput type="email" />
      </Field>
      <Field>
        <FieldLabel>Phone</FieldLabel>
        <FieldInput type="tel" />
      </Field>
    </Fieldset>
  );
}
