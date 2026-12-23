import { Field, FieldHelperText, FieldLabel, FieldTextarea } from "@/components/ui/field";

export default function Example() {
  return (
    <Field style={{ width: 280 }}>
      <FieldLabel>Notes</FieldLabel>
      <FieldTextarea placeholder="Write something" />
      <FieldHelperText>Only your team sees them.</FieldHelperText>
    </Field>
  );
}
