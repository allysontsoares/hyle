/**
 * Hylē Playground — Tailwind CSS engine.
 * Tokens and components, mirrored in the Panda playground.
 */
import { useEffect, useState } from "react";

import * as accordion from "@hyle-ui/react/tailwind/components/accordion";
import * as alert from "@hyle-ui/react/tailwind/components/alert";
import * as actionBar from "@hyle-ui/react/tailwind/components/action-bar";
import * as angleSlider from "@hyle-ui/react/tailwind/components/angle-slider";
import * as avatar from "@hyle-ui/react/tailwind/components/avatar";
import { Badge } from "@hyle-ui/react/tailwind/components/badge";
import { Button, IconButton } from "@hyle-ui/react/tailwind/components/button";
import * as card from "@hyle-ui/react/tailwind/components/card";
import * as checkbox from "@hyle-ui/react/tailwind/components/checkbox";
import * as clipboard from "@hyle-ui/react/tailwind/components/clipboard";
import * as colorPicker from "@hyle-ui/react/tailwind/components/color-picker";
import * as combobox from "@hyle-ui/react/tailwind/components/combobox";
import * as dp from "@hyle-ui/react/tailwind/components/date-picker";
import * as dialog from "@hyle-ui/react/tailwind/components/dialog";
import * as drawer from "@hyle-ui/react/tailwind/components/drawer";
import * as field from "@hyle-ui/react/tailwind/components/field";
import * as fieldset from "@hyle-ui/react/tailwind/components/fieldset";
import * as fileUpload from "@hyle-ui/react/tailwind/components/file-upload";
import * as menu from "@hyle-ui/react/tailwind/components/menu";
import * as numberInput from "@hyle-ui/react/tailwind/components/number-input";
import * as pagination from "@hyle-ui/react/tailwind/components/pagination";
import * as pinInput from "@hyle-ui/react/tailwind/components/pin-input";
import * as popover from "@hyle-ui/react/tailwind/components/popover";
import * as progress from "@hyle-ui/react/tailwind/components/progress";
import * as radioGroup from "@hyle-ui/react/tailwind/components/radio-group";
import * as scrollArea from "@hyle-ui/react/tailwind/components/scroll-area";
import * as segmentGroup from "@hyle-ui/react/tailwind/components/segment-group";
import * as select from "@hyle-ui/react/tailwind/components/select";
import * as skeleton from "@hyle-ui/react/tailwind/components/skeleton";
import * as slider from "@hyle-ui/react/tailwind/components/slider";
import * as switchModule from "@hyle-ui/react/tailwind/components/switch";
import * as table from "@hyle-ui/react/tailwind/components/table";
import * as tabs from "@hyle-ui/react/tailwind/components/tabs";
import * as tagsInput from "@hyle-ui/react/tailwind/components/tags-input";
import * as textarea from "@hyle-ui/react/tailwind/components/textarea";
import * as toast from "@hyle-ui/react/tailwind/components/toast";
import * as tooltip from "@hyle-ui/react/tailwind/components/tooltip";
import * as treeView from "@hyle-ui/react/tailwind/components/tree-view";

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
