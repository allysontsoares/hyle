/**
 * Hylē Playground — Panda CSS engine.
 * Tokens and components, mirrored in the Tailwind playground.
 */
import { useEffect, useState } from "react";

import * as angleSlider from "@hyle-ui/react/panda/components/angle-slider";
import * as avatar from "@hyle-ui/react/panda/components/avatar";
import { Badge } from "@hyle-ui/react/panda/components/badge";
import { Button, IconButton } from "@hyle-ui/react/panda/components/button";
import * as card from "@hyle-ui/react/panda/components/card";
import * as clipboard from "@hyle-ui/react/panda/components/clipboard";
import * as combobox from "@hyle-ui/react/panda/components/combobox";
import * as dp from "@hyle-ui/react/panda/components/date-picker";
import * as dialog from "@hyle-ui/react/panda/components/dialog";
import * as drawer from "@hyle-ui/react/panda/components/drawer";
import * as field from "@hyle-ui/react/panda/components/field";
import * as fieldset from "@hyle-ui/react/panda/components/fieldset";
import * as menu from "@hyle-ui/react/panda/components/menu";
import * as scrollArea from "@hyle-ui/react/panda/components/scroll-area";
import * as select from "@hyle-ui/react/panda/components/select";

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

import { css } from "@hyle-ui/react/panda/styled-system/css";

const SURFACES = ["canvas", "default", "subtle", "muted", "emphasized"] as const;

export default function App() {
  const [dark, setDark] = useState(false);

  // `.dark` must sit on <html>: role variables resolve where they are declared (:root).
  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  return (
    <main className={css({ bg: "bg.canvas", color: "fg.default", minH: "100vh", p: "8" })}>
      <h1 className={css({ fontSize: "2xl", fontWeight: "semibold", mb: "6" })}>Hylē — Panda</h1>
      <button
        type="button"
        onClick={() => setDark((d) => !d)}
        className={css({
          bg: "accent.default",
          color: "accent.fg",
          px: "4",
          h: "10",
          borderRadius: "l2",
          fontWeight: "semibold",
          cursor: "pointer",
          _hover: { bg: "accent.emphasized" },
        })}
      >
        {dark ? "Light" : "Dark"}
      </button>
      <div className={css({ display: "flex", gap: "3", mt: "6" })}>
        {SURFACES.map((surface) => (
          <div
            key={surface}
            className={css({
              w: "24",
              h: "16",
              borderWidth: "1px",
              borderColor: "border.default",
              borderRadius: "l3",
              boxShadow: "sm",
              fontSize: "xs",
              color: "fg.muted",
              p: "2",
            })}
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
