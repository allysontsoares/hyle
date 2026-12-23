"use client";

import { useState, type ReactNode } from "react";

import { Button } from "@/components/ui/button";
import { createToaster, Toaster } from "@/components/ui/toast";

export default function Example() {
  // In an app, create the toaster once in its own module and render <Toaster> in the layout.
  const [toaster] = useState(() =>
    createToaster<ReactNode>({ placement: "bottom-end", overlap: true, gap: 16 }),
  );
  return (
    <>
      <Button
        variant="outline"
        onClick={() =>
          toaster.create({
            title: "Project saved",
            description: "Everyone in the team can see it.",
            action: { label: "Undo", onClick: () => {} },
          })
        }
      >
        Save
      </Button>
      <Toaster toaster={toaster} />
    </>
  );
}
