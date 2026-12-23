import {
  Field,
  FieldErrorText,
  FieldHelperText,
  FieldInput,
  FieldLabel,
  FieldRequiredIndicator,
} from "@/components/ui/field";

export default function Example() {
  return (
    <div style={{ display: "grid", gap: 24, width: 280 }}>
      <Field required>
        <FieldLabel>
          Name
          <FieldRequiredIndicator />
        </FieldLabel>
        <FieldInput placeholder="Your name" />
        <FieldHelperText>As it appears on your ID.</FieldHelperText>
      </Field>
      <Field invalid>
        <FieldLabel>Email</FieldLabel>
        <FieldInput defaultValue="not-an-email" />
        <FieldErrorText>Enter a valid email.</FieldErrorText>
      </Field>
    </div>
  );
}
