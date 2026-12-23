"use client";

import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardBody,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Field, FieldHelperText, FieldInput, FieldLabel } from "@/components/ui/field";
import { Progress } from "@/components/ui/progress";
import { SegmentGroup, SegmentGroupItem } from "@/components/ui/segment-group";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";

export interface SpecimenState {
  name: string;
  period: string;
  seats: number;
  alerts: boolean;
  terms: boolean;
}

/**
 * The landing's sample screen. Controlled, so its Tailwind and Panda copies (the second made by
 * `scripts/generate.ts`) always show the same thing.
 */
export function Specimen({
  state,
  onChange,
}: {
  state: SpecimenState;
  onChange: (change: Partial<SpecimenState>) => void;
}) {
  const { name, period, seats, alerts, terms } = state;
  return (
    <div className="grid gap-6 bg-bg-subtle p-6 md:grid-cols-2 md:p-10">
      <Card>
        <CardHeader>
          <CardTitle>New workspace</CardTitle>
          <CardDescription>You can change all of this later.</CardDescription>
        </CardHeader>
        <CardBody className="gap-6">
          <Field>
            <FieldLabel>Name</FieldLabel>
            <FieldInput value={name} onChange={(event) => onChange({ name: event.target.value })} />
            <FieldHelperText>Your team sees it in the sidebar.</FieldHelperText>
          </Field>
          <Checkbox
            checked={terms}
            onCheckedChange={({ checked }) => onChange({ terms: !!checked })}
          >
            I accept the terms
          </Checkbox>
        </CardBody>
        <CardFooter className="gap-3">
          <Button variant="outline">Cancel</Button>
          <Button disabled={!terms}>Create</Button>
        </CardFooter>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Plan</CardTitle>
          <CardDescription>
            {seats} seats, billed by the {period}.
          </CardDescription>
        </CardHeader>
        <CardBody className="gap-6">
          <SegmentGroup
            orientation="horizontal"
            aria-label="Billing period"
            value={period}
            onValueChange={({ value }) => value && onChange({ period: value })}
          >
            <SegmentGroupItem value="month">Monthly</SegmentGroupItem>
            <SegmentGroupItem value="year">Yearly</SegmentGroupItem>
          </SegmentGroup>
          <Slider
            label="Seats"
            min={1}
            max={50}
            value={[seats]}
            onValueChange={({ value }) => onChange({ seats: value[0] ?? 1 })}
            showValue
          />
          <Progress label="Storage" value={64} showValue />
          <div className="flex items-center justify-between gap-3">
            <Switch
              checked={alerts}
              onCheckedChange={({ checked }) => onChange({ alerts: checked })}
            >
              Usage alerts
            </Switch>
            <Badge variant="outline">{alerts ? "On" : "Off"}</Badge>
          </div>
          <div className="flex items-center gap-3">
            <Avatar name="Ada Lovelace" size="sm" />
            <Avatar name="Grace Hopper" size="sm" />
            <Avatar name="Mary Shaw" size="sm" />
          </div>
        </CardBody>
      </Card>
    </div>
  );
}
