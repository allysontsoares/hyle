/**
 * Hylē Playground — Tailwind CSS engine.
 * Tokens and components, mirrored in the Panda playground.
 */
import { useEffect, useState } from "react";

import * as angleSlider from "@hyle-ui/react/tailwind/components/angle-slider";
import * as avatar from "@hyle-ui/react/tailwind/components/avatar";
import { Badge } from "@hyle-ui/react/tailwind/components/badge";
import { Button, IconButton } from "@hyle-ui/react/tailwind/components/button";
import * as card from "@hyle-ui/react/tailwind/components/card";
import * as clipboard from "@hyle-ui/react/tailwind/components/clipboard";
import * as combobox from "@hyle-ui/react/tailwind/components/combobox";
import * as dp from "@hyle-ui/react/tailwind/components/date-picker";
import * as dialog from "@hyle-ui/react/tailwind/components/dialog";
import * as drawer from "@hyle-ui/react/tailwind/components/drawer";
import * as field from "@hyle-ui/react/tailwind/components/field";
import * as fieldset from "@hyle-ui/react/tailwind/components/fieldset";
import * as menu from "@hyle-ui/react/tailwind/components/menu";
import * as scrollArea from "@hyle-ui/react/tailwind/components/scroll-area";
import * as select from "@hyle-ui/react/tailwind/components/select";

import {
  AngleSliderShowcase,
  AvatarShowcase,
  BadgeShowcase,
  ButtonShowcase,
  CardShowcase,
  ClipboardShowcase,
  ComboboxShowcase,
  DatePickerShowcase,
  DialogShowcase,
  DrawerShowcase,
  FieldShowcase,
  FieldsetShowcase,
  MenuShowcase,
  ScrollAreaShowcase,
  SelectShowcase,
} from "./showcase";

const SURFACES = ["canvas", "default", "subtle", "muted", "emphasized"] as const;

export default function App() {
  const [dark, setDark] = useState(false);

  // `.dark` must sit on <html>: role variables resolve where they are declared (:root).
  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  return (
    <main className="min-h-screen bg-bg-canvas p-8 text-fg-default">
      <h1 className="mb-6 text-2xl font-semibold">Hylē — Tailwind</h1>
      <button
        type="button"
        onClick={() => setDark((d) => !d)}
        className="h-10 cursor-pointer rounded-l2 bg-accent-default px-4 font-semibold text-accent-fg hover:bg-accent-emphasized"
      >
        {dark ? "Light" : "Dark"}
      </button>
      <div className="mt-6 flex gap-3">
        {SURFACES.map((surface) => (
          <div
            key={surface}
            className="h-16 w-24 rounded-l3 border border-border-default p-2 text-xs text-fg-muted shadow-sm"
            style={{ background: `var(--colors-bg-${surface})` }}
          >
            {surface}
          </div>
        ))}
      </div>
      <ButtonShowcase Button={Button} IconButton={IconButton} />
      <BadgeShowcase Badge={Badge} />
      <CardShowcase card={card} Button={Button} />
      <DialogShowcase dialog={dialog} Button={Button} />
      <MenuShowcase menu={menu} IconButton={IconButton} />
      <DrawerShowcase drawer={drawer} Button={Button} />
      <AvatarShowcase avatar={avatar} />
      <AngleSliderShowcase angleSlider={angleSlider} />
      <ClipboardShowcase clipboard={clipboard} />
      <FieldShowcase field={field} />
      <FieldsetShowcase fieldset={fieldset} field={field} />
      <SelectShowcase select={select} />
      <ComboboxShowcase combobox={combobox} />
      <ScrollAreaShowcase scrollArea={scrollArea} />
      <DatePickerShowcase dp={dp} />
    </main>
  );
}
