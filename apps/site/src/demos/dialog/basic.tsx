import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogCloseTrigger,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

export default function Example() {
  return (
    <Dialog>
      <DialogTrigger>Delete project</DialogTrigger>
      <DialogContent>
        <div style={{ display: "grid", gap: 32, padding: 24 }}>
          <div style={{ display: "grid", gap: 4 }}>
            <DialogTitle>Delete project</DialogTitle>
            <DialogDescription>This cannot be undone.</DialogDescription>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            <DialogCloseTrigger asChild>
              <Button variant="outline">Cancel</Button>
            </DialogCloseTrigger>
            <DialogCloseTrigger asChild>
              <Button colorPalette="red">Delete</Button>
            </DialogCloseTrigger>
          </div>
        </div>
        <DialogCloseTrigger />
      </DialogContent>
    </Dialog>
  );
}
