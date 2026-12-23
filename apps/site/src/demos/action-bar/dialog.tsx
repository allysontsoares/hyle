"use client";

import { useState } from "react";

import {
  ActionBar,
  ActionBarContent,
  ActionBarSelection,
  ActionBarSeparator,
} from "@/components/ui/action-bar";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogCloseTrigger,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

export default function Example() {
  const [selected, setSelected] = useState(false);
  return (
    <>
      <Checkbox checked={selected} onCheckedChange={({ checked }) => setSelected(!!checked)}>
        Select every project
      </Checkbox>
      <ActionBar open={selected} onOpenChange={({ open }) => setSelected(open)}>
        <ActionBarContent placement="bottom-end">
          <ActionBarSelection>3 selected</ActionBarSelection>
          <ActionBarSeparator />
          <Dialog>
            <DialogTrigger size="sm" variant="ghost">
              Delete
            </DialogTrigger>
            <DialogContent>
              <div style={{ padding: 24 }}>
                <DialogTitle>Delete 3 projects?</DialogTitle>
                <DialogDescription>You cannot undo this.</DialogDescription>
                <div style={{ display: "flex", gap: 12, marginTop: 24 }}>
                  <DialogCloseTrigger asChild>
                    <Button variant="outline">Cancel</Button>
                  </DialogCloseTrigger>
                  <Button colorPalette="red" onClick={() => setSelected(false)}>
                    Delete
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </ActionBarContent>
      </ActionBar>
    </>
  );
}
