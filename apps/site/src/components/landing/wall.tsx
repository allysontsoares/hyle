import type { ReactNode } from "react";

import {
  Alert,
  AlertContent,
  AlertDescription,
  AlertIcon,
  AlertTitle,
} from "@/components/ui/alert";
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
import { Field, FieldInput, FieldLabel } from "@/components/ui/field";
import { Progress } from "@/components/ui/progress";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { TagsInput } from "@/components/ui/tags-input";
import { Textarea } from "@/components/ui/textarea";

function Panel({
  title,
  description,
  children,
  footer,
}: {
  title: string;
  description?: string;
  children: ReactNode;
  footer?: ReactNode;
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        {description ? <CardDescription>{description}</CardDescription> : null}
      </CardHeader>
      <CardBody className="gap-5">{children}</CardBody>
      {footer ? <CardFooter className="gap-3">{footer}</CardFooter> : null}
    </Card>
  );
}

const MEMBERS = [
  { name: "Ada Lovelace", role: "Owner" },
  { name: "Grace Hopper", role: "Editor" },
  { name: "Mary Shaw", role: "Viewer" },
];

const INVOICES = [
  { month: "March", total: "$240", paid: false },
  { month: "February", total: "$240", paid: true },
  { month: "January", total: "$180", paid: true },
];

/** Cards built only from the collection's components. A picture of it: `inert`, not for use. */
export function Wall() {
  return (
    <div inert aria-hidden="true" className="grid w-272 grid-cols-3 gap-6 select-none">
      <div className="grid content-start gap-6">
        <Panel
          title="Create your account"
          description="Free for up to three projects."
          footer={<Button className="w-full">Create account</Button>}
        >
          <Field>
            <FieldLabel>Email</FieldLabel>
            <FieldInput readOnly placeholder="you@company.com" />
          </Field>
          <Field>
            <FieldLabel>Password</FieldLabel>
            <FieldInput readOnly placeholder="At least 12 characters" />
          </Field>
          <Checkbox defaultChecked>Send me release notes</Checkbox>
        </Panel>
        <Panel title="Notifications" description="Choose what reaches your inbox.">
          <Switch defaultChecked>Failed deploys</Switch>
          <Switch defaultChecked>New comments</Switch>
          <Switch>Weekly summary</Switch>
        </Panel>
      </div>
      <div className="-mt-24 grid content-start gap-6">
        <Panel title="Members">
          {MEMBERS.map(({ name, role }) => (
            <div key={name} className="flex items-center gap-3">
              <Avatar name={name} size="sm" />
              <span className="flex-1 text-sm font-medium">{name}</span>
              <Badge variant={role === "Owner" ? "solid" : "outline"}>{role}</Badge>
            </div>
          ))}
        </Panel>
        <Panel
          title="Choose a plan"
          description="Change it whenever you need."
          footer={
            <>
              <Button variant="outline">Compare</Button>
              <Button>Continue</Button>
            </>
          }
        >
          <RadioGroup defaultValue="team">
            <RadioGroupItem value="solo">Solo, $12 a month</RadioGroupItem>
            <RadioGroupItem value="team">Team, $20 a seat</RadioGroupItem>
            <RadioGroupItem value="company">Company, on request</RadioGroupItem>
          </RadioGroup>
          <Slider label="Seats" min={1} max={50} defaultValue={[12]} showValue />
        </Panel>
        <Panel title="Storage" description="6.4 GB of 10 GB in use.">
          <Progress value={64} />
        </Panel>
      </div>
      <div className="-mt-8 grid content-start gap-6">
        <Panel title="Invoices">
          <Table size="sm">
            <TableHead>
              <TableRow>
                <TableHeader>Month</TableHeader>
                <TableHeader>Total</TableHeader>
                <TableHeader>Status</TableHeader>
              </TableRow>
            </TableHead>
            <TableBody>
              {INVOICES.map(({ month, total, paid }) => (
                <TableRow key={month}>
                  <TableCell>{month}</TableCell>
                  <TableCell>{total}</TableCell>
                  <TableCell>
                    <Badge size="sm" variant={paid ? "subtle" : "solid"}>
                      {paid ? "Paid" : "Due"}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Panel>
        <Alert>
          <AlertIcon />
          <AlertContent>
            <AlertTitle>Version 2.4 is live</AlertTitle>
            <AlertDescription>Deployed four minutes ago.</AlertDescription>
          </AlertContent>
        </Alert>
        <Panel title="Report a problem" footer={<Button className="w-full">Send report</Button>}>
          <TagsInput label="Area" defaultValue={["billing", "mobile"]} />
          <Textarea readOnly placeholder="What happened?" rows={3} />
        </Panel>
      </div>
    </div>
  );
}
