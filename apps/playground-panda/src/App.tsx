/**
 * Hylē Playground — Panda CSS engine.
 * Tokens and components, mirrored in the Tailwind playground.
 */
import { useEffect, useState } from "react";

import * as accordion from "@hyle-ui/react/panda/components/accordion";
import * as alert from "@hyle-ui/react/panda/components/alert";
import * as actionBar from "@hyle-ui/react/panda/components/action-bar";
import * as angleSlider from "@hyle-ui/react/panda/components/angle-slider";
import * as avatar from "@hyle-ui/react/panda/components/avatar";
import { Badge } from "@hyle-ui/react/panda/components/badge";
import { Button, IconButton } from "@hyle-ui/react/panda/components/button";
import * as card from "@hyle-ui/react/panda/components/card";
import * as checkbox from "@hyle-ui/react/panda/components/checkbox";
import * as clipboard from "@hyle-ui/react/panda/components/clipboard";
import * as colorPicker from "@hyle-ui/react/panda/components/color-picker";
import * as combobox from "@hyle-ui/react/panda/components/combobox";
import * as dp from "@hyle-ui/react/panda/components/date-picker";
import * as dialog from "@hyle-ui/react/panda/components/dialog";
import * as drawer from "@hyle-ui/react/panda/components/drawer";
import * as field from "@hyle-ui/react/panda/components/field";
import * as fieldset from "@hyle-ui/react/panda/components/fieldset";
import * as fileUpload from "@hyle-ui/react/panda/components/file-upload";
import * as menu from "@hyle-ui/react/panda/components/menu";
import * as numberInput from "@hyle-ui/react/panda/components/number-input";
import * as pagination from "@hyle-ui/react/panda/components/pagination";
import * as pinInput from "@hyle-ui/react/panda/components/pin-input";
import * as popover from "@hyle-ui/react/panda/components/popover";
import * as progress from "@hyle-ui/react/panda/components/progress";
import * as radioGroup from "@hyle-ui/react/panda/components/radio-group";
import * as scrollArea from "@hyle-ui/react/panda/components/scroll-area";
import * as segmentGroup from "@hyle-ui/react/panda/components/segment-group";
import * as select from "@hyle-ui/react/panda/components/select";
import * as skeleton from "@hyle-ui/react/panda/components/skeleton";
import * as slider from "@hyle-ui/react/panda/components/slider";
import * as switchModule from "@hyle-ui/react/panda/components/switch";
import * as table from "@hyle-ui/react/panda/components/table";
import * as tabs from "@hyle-ui/react/panda/components/tabs";
import * as tagsInput from "@hyle-ui/react/panda/components/tags-input";
import * as textarea from "@hyle-ui/react/panda/components/textarea";
import * as toast from "@hyle-ui/react/panda/components/toast";
import * as tooltip from "@hyle-ui/react/panda/components/tooltip";
import * as treeView from "@hyle-ui/react/panda/components/tree-view";

import {
  ActionBarShowcase,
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
import {
  ControlsShowcase,
  EntriesShowcase,
  FeedbackShowcase,
  NavigationShowcase,
} from "./showcase-more";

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
      <ActionBarShowcase actionBar={actionBar} Button={Button} />
      <AngleSliderShowcase angleSlider={angleSlider} />
      <ClipboardShowcase clipboard={clipboard} />
      <FieldShowcase field={field} />
      <FieldsetShowcase fieldset={fieldset} field={field} />
      <SelectShowcase select={select} />
      <ComboboxShowcase combobox={combobox} />
      <ScrollAreaShowcase scrollArea={scrollArea} />
      <DatePickerShowcase dp={dp} />
      <ControlsShowcase
        checkbox={checkbox}
        numberInput={numberInput}
        radioGroup={radioGroup}
        switch={switchModule}
        textarea={textarea}
      />
      <FeedbackShowcase
        alert={alert}
        popover={popover}
        progress={progress}
        skeleton={skeleton}
        toast={toast}
        tooltip={tooltip}
        Button={Button}
      />
      <NavigationShowcase
        accordion={accordion}
        pagination={pagination}
        table={table}
        tabs={tabs}
        treeView={treeView}
      />
      <EntriesShowcase
        colorPicker={colorPicker}
        fileUpload={fileUpload}
        pinInput={pinInput}
        segmentGroup={segmentGroup}
        slider={slider}
        tagsInput={tagsInput}
      />
    </main>
  );
}
