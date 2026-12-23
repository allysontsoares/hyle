import { Button } from "@/components/ui/button";
import { Tooltip } from "@/components/ui/tooltip";

export default function Example() {
  return (
    <Tooltip content="Copies the link">
      <Button variant="outline">Share</Button>
    </Tooltip>
  );
}
