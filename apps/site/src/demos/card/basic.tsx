import { Button } from "@/components/ui/button";
import {
  Card,
  CardBody,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function Example() {
  return (
    <Card style={{ maxWidth: 400 }}>
      <CardHeader>
        <CardTitle>Team</CardTitle>
        <CardDescription>Invite people to your workspace.</CardDescription>
      </CardHeader>
      <CardBody>Members can create and edit projects.</CardBody>
      <CardFooter style={{ gap: 12 }}>
        <Button variant="outline">Cancel</Button>
        <Button>Invite</Button>
      </CardFooter>
    </Card>
  );
}
