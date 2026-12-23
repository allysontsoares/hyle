/**
 * Second half of the showcase: components compared with twins cloned from their own markup (see
 * `park-twins.ts`). Typed on Panda's modules; Tailwind's have the same shape.
 */
import { useState, type ComponentType, type ReactNode } from "react";

import type { ButtonSpecProps } from "@hyle-ui/react/shared/spec/button.spec";
import { PIN_INPUT_SIZES } from "@hyle-ui/react/shared/spec/pin-input.spec";
import { TABS_VARIANTS } from "@hyle-ui/react/shared/spec/tabs.spec";

type P<Name extends string> = Name extends keyof Modules ? Modules[Name] : never;
interface Modules {
  accordion: typeof import("@hyle-ui/react/panda/components/accordion/accordion");
  alert: typeof import("@hyle-ui/react/panda/components/alert/alert");
  checkbox: typeof import("@hyle-ui/react/panda/components/checkbox/checkbox");
  colorPicker: typeof import("@hyle-ui/react/panda/components/color-picker/color-picker");
  fileUpload: typeof import("@hyle-ui/react/panda/components/file-upload/file-upload");
  numberInput: typeof import("@hyle-ui/react/panda/components/number-input/number-input");
  pagination: typeof import("@hyle-ui/react/panda/components/pagination/pagination");
  pinInput: typeof import("@hyle-ui/react/panda/components/pin-input/pin-input");
  popover: typeof import("@hyle-ui/react/panda/components/popover/popover");
  progress: typeof import("@hyle-ui/react/panda/components/progress/progress");
  radioGroup: typeof import("@hyle-ui/react/panda/components/radio-group/radio-group");
  segmentGroup: typeof import("@hyle-ui/react/panda/components/segment-group/segment-group");
  skeleton: typeof import("@hyle-ui/react/panda/components/skeleton/skeleton");
  slider: typeof import("@hyle-ui/react/panda/components/slider/slider");
  switch: typeof import("@hyle-ui/react/panda/components/switch/switch");
  table: typeof import("@hyle-ui/react/panda/components/table/table");
  tabs: typeof import("@hyle-ui/react/panda/components/tabs/tabs");
  tagsInput: typeof import("@hyle-ui/react/panda/components/tags-input/tags-input");
  textarea: typeof import("@hyle-ui/react/panda/components/textarea/textarea");
  toast: typeof import("@hyle-ui/react/panda/components/toast/toast");
  tooltip: typeof import("@hyle-ui/react/panda/components/tooltip/tooltip");
  treeView: typeof import("@hyle-ui/react/panda/components/tree-view/tree-view");
}

const Title = ({ children }: { children: ReactNode }) => (
  <h2 style={{ fontSize: 14, fontWeight: 600, marginTop: 40, marginBottom: 16 }}>{children}</h2>
);
const grid = {
  display: "grid",
  gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
  gap: 24,
  alignItems: "start",
} as const;
const row = { display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" } as const;
const SIZES = ["sm", "md", "lg"] as const;

/** Where a component is compared with its Park twin. */
function Park({
  recipe,
  variants,
  also,
  children,
}: {
  recipe: string;
  variants?: string;
  also?: Record<string, string>;
  children: ReactNode;
}) {
  return (
    <div
      data-park={recipe}
      data-park-variants={variants}
      data-park-also={JSON.stringify(also ?? {})}
    >
      {children}
    </div>
  );
}

export function ControlsShowcase(ui: {
  checkbox: P<"checkbox">;
  numberInput: P<"numberInput">;
  radioGroup: P<"radioGroup">;
  switch: P<"switch">;
  textarea: P<"textarea">;
}) {
  const { Checkbox } = ui.checkbox;
  const { RadioGroup, RadioGroupItem, RadioGroupLabel } = ui.radioGroup;
  const { NumberInput } = ui.numberInput;
  const { Textarea } = ui.textarea;
  const Switch = ui.switch.Switch;
  return (
    <section id="controls">
      <Title>Checkbox, Radio Group, Switch, Number Input, Textarea</Title>
      <div style={grid}>
        {SIZES.map((size) => (
          <Park key={size} recipe="checkbox" variants={`size_${size}`}>
            <Checkbox size={size}>Off {size}</Checkbox>
            <Checkbox size={size} defaultChecked>
              On {size}
            </Checkbox>
            <Checkbox size={size} checked="indeterminate">
              Some {size}
            </Checkbox>
          </Park>
        ))}
        {SIZES.map((size) => (
          <Park key={size} recipe="switchRecipe" variants={`size_${size}`}>
            <Switch size={size}>Off {size}</Switch>
            <Switch size={size} defaultChecked>
              On {size}
            </Switch>
          </Park>
        ))}
        {SIZES.map((size) => (
          <Park key={size} recipe="radioGroup" variants={`size_${size}`}>
            <RadioGroup size={size} defaultValue="a" name={`plan-${size}`}>
              <RadioGroupLabel>Plan {size}</RadioGroupLabel>
              <RadioGroupItem value="a">Free</RadioGroupItem>
              <RadioGroupItem value="b">Team</RadioGroupItem>
              <RadioGroupItem value="c" disabled>
                Company
              </RadioGroupItem>
            </RadioGroup>
          </Park>
        ))}
        {(["md", "lg", "xl"] as const).map((size) => (
          <Park key={size} recipe="numberInput" variants={`size_${size}`}>
            <NumberInput size={size} label={`Quantity ${size}`} defaultValue="3" min={0} max={10} />
          </Park>
        ))}
        <RadioGroup orientation="horizontal" defaultValue="b" aria-label="Horizontal">
          <RadioGroupItem value="a">One</RadioGroupItem>
          <RadioGroupItem value="b">Two</RadioGroupItem>
        </RadioGroup>
        <div style={{ display: "grid", gap: 8 }}>
          <Checkbox disabled defaultChecked>
            Disabled
          </Checkbox>
          <Checkbox invalid>Invalid</Checkbox>
          <Switch disabled defaultChecked>
            Disabled
          </Switch>
          <RadioGroup disabled defaultValue="a" aria-label="Disabled">
            <RadioGroupItem value="a">Disabled</RadioGroupItem>
          </RadioGroup>
          <NumberInput disabled label="Disabled" defaultValue="1" />
          <NumberInput invalid label="Invalid" defaultValue="1" />
        </div>
        <Textarea placeholder="Textarea on its own" rows={4} />
      </div>
    </section>
  );
}

export function FeedbackShowcase(ui: {
  alert: P<"alert">;
  popover: P<"popover">;
  progress: P<"progress">;
  skeleton: P<"skeleton">;
  toast: P<"toast">;
  tooltip: P<"tooltip">;
  Button: ComponentType<ButtonSpecProps & { children?: ReactNode; onClick?: () => void }>;
}) {
  const { Button } = ui;
  const { Alert, AlertContent, AlertDescription, AlertIcon, AlertTitle } = ui.alert;
  const pop = ui.popover;
  const { Progress, ProgressCircle } = ui.progress;
  const { Skeleton } = ui.skeleton;
  const { Tooltip } = ui.tooltip;
  const [store] = useState(() =>
    ui.toast.createToaster<ReactNode>({ placement: "bottom-end", overlap: true, gap: 16 }),
  );
  const inPopover = (
    <>
      <pop.PopoverTitle>Favorite</pop.PopoverTitle>
      <pop.PopoverDescription>Saved to your list.</pop.PopoverDescription>
      <pop.PopoverCloseTrigger />
    </>
  );
  return (
    <section id="feedback">
      <Title>Toast, Tooltip, Popover, Alert, Progress, Skeleton</Title>
      <ui.toast.Toaster toaster={store} />
      <div style={row}>
        <Button
          variant="outline"
          onClick={() =>
            store.create({
              title: "Project saved",
              description: "Everyone in the team can see it.",
              action: { label: "Undo", onClick: () => {} },
            })
          }
        >
          Toast
        </Button>
        <Tooltip content="A short hint" openDelay={200}>
          <Button variant="outline">Tooltip</Button>
        </Tooltip>
        <pop.Popover>
          <pop.PopoverTrigger variant="outline">Popover</pop.PopoverTrigger>
          <pop.PopoverContent arrow>{inPopover}</pop.PopoverContent>
        </pop.Popover>
      </div>
      <div style={{ ...grid, marginTop: 24 }}>
        <Park recipe="alert">
          <Alert data-part="root">
            <AlertIcon data-part="icon" />
            <AlertContent data-part="content">
              <AlertTitle data-part="title">New version</AlertTitle>
              <AlertDescription data-part="description">
                Reload the page to use it.
              </AlertDescription>
            </AlertContent>
          </Alert>
        </Park>
        {SIZES.map((size) => (
          <Park key={size} recipe="progress" variants={`size_${size}`}>
            <Progress size={size} label={`Upload ${size}`} defaultValue={60} showValue />
            <ProgressCircle size={size} defaultValue={60} showValue aria-label="Upload" />
          </Park>
        ))}
        <Progress value={null} label="No value yet" />
        <Park recipe="skeleton">
          <Skeleton data-part="self" style={{ height: 40 }} />
        </Park>
      </div>
      <div style={{ visibility: "hidden", position: "fixed", top: 0, left: 0 }}>
        <Park recipe="tooltip">
          <Tooltip content="A short hint" open portal={false}>
            <button type="button">x</button>
          </Tooltip>
        </Park>
        <Park
          recipe="popover"
          also={{ "close-trigger": "iconButton iconButton--variant_ghost iconButton--size_sm" }}
        >
          <pop.Popover open autoFocus={false} closeOnInteractOutside={false}>
            <pop.PopoverContent arrow portal={false}>
              {inPopover}
            </pop.PopoverContent>
          </pop.Popover>
        </Park>
      </div>
    </section>
  );
}

const PROJECTS = [
  { value: "readme", label: "README.md" },
  {
    value: "src",
    label: "src",
    children: [
      { value: "app", label: "app.tsx" },
      {
        value: "components",
        label: "components",
        children: [
          { value: "button", label: "button.tsx" },
          { value: "card", label: "card.tsx" },
        ],
      },
      { value: "locked", label: "locked.ts", disabled: true },
    ],
  },
  { value: "docs", label: "docs", children: [{ value: "guide", label: "guide.md" }] },
];

export function NavigationShowcase(ui: {
  accordion: P<"accordion">;
  pagination: P<"pagination">;
  table: P<"table">;
  tabs: P<"tabs">;
  treeView: P<"treeView">;
}) {
  const { Accordion, AccordionContent, AccordionItem, AccordionTrigger } = ui.accordion;
  const { Pagination } = ui.pagination;
  const { Tabs, TabsContent, TabsList, TabsTrigger } = ui.tabs;
  const { TreeView } = ui.treeView;
  const t = ui.table;
  const tabs = (variant: (typeof TABS_VARIANTS)[number], vertical: boolean) => (
    <Tabs
      variant={variant}
      defaultValue="one"
      orientation={vertical ? "vertical" : "horizontal"}
      aria-label={variant}
    >
      <TabsList>
        <TabsTrigger value="one">Account</TabsTrigger>
        <TabsTrigger value="two">Team</TabsTrigger>
        <TabsTrigger value="three" disabled>
          Off
        </TabsTrigger>
      </TabsList>
      <TabsContent value="one">About your account ({variant}).</TabsContent>
      <TabsContent value="two">About your team.</TabsContent>
    </Tabs>
  );
  const button = "button button--variant_outline button--size_md";
  const arrow = "iconButton iconButton--variant_ghost iconButton--size_md";
  return (
    <section id="navigation">
      <Title>Tabs, Accordion, Table, Pagination, Tree View</Title>
      <div style={grid}>
        {TABS_VARIANTS.flatMap((variant) =>
          [false, true].map((vertical) => (
            <Park
              key={`${variant}-${vertical}`}
              recipe="tabs"
              variants={`variant_${variant} size_md`}
            >
              {tabs(variant, vertical)}
            </Park>
          )),
        )}
        <Park recipe="accordion" variants="size_md">
          <Accordion defaultValue={["one"]} collapsible>
            {["one", "two", "three"].map((value) => (
              <AccordionItem key={value} value={value} disabled={value === "three"}>
                <AccordionTrigger>Section {value}</AccordionTrigger>
                <AccordionContent>
                  What section {value} has to say, in a few words.
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Park>
        <Park recipe="treeView">
          <TreeView
            label="Project"
            items={PROJECTS}
            defaultExpandedValue={["src", "components"]}
            defaultSelectedValue={["button"]}
          />
        </Park>
        <Park
          recipe="pagination"
          also={{ item: button, "prev-trigger": arrow, "next-trigger": arrow }}
        >
          <Pagination count={50} pageSize={10} siblingCount={1} defaultPage={2} />
        </Park>
      </div>
      <Pagination
        count={400}
        pageSize={10}
        siblingCount={1}
        defaultPage={12}
        style={{ marginTop: 24 }}
      />
      <div style={{ ...grid, gridTemplateColumns: "1fr 1fr", marginTop: 24 }}>
        {(["plain", "outline"] as const).map((variant, i) => (
          <Park
            key={variant}
            recipe="table"
            variants={`variant_${variant} size_${i ? "sm" : "md"}`}
          >
            <t.Table variant={variant} size={i ? "sm" : "md"} data-part="root">
              <t.TableCaption data-part="caption">Products</t.TableCaption>
              <t.TableHead data-part="head">
                <t.TableRow data-part="row">
                  <t.TableHeader data-part="header">Name</t.TableHeader>
                  <t.TableHeader data-part="header">Price</t.TableHeader>
                </t.TableRow>
              </t.TableHead>
              <t.TableBody data-part="body">
                {["Chair", "Table", "Lamp"].map((name, index) => (
                  <t.TableRow key={name} selected={index === 1} data-part="row">
                    <t.TableCell data-part="cell">{name}</t.TableCell>
                    <t.TableCell data-part="cell">{(index + 1) * 40}</t.TableCell>
                  </t.TableRow>
                ))}
              </t.TableBody>
              <t.TableFooter data-part="footer">
                <t.TableRow data-part="row">
                  <t.TableCell data-part="cell">Total</t.TableCell>
                  <t.TableCell data-part="cell">240</t.TableCell>
                </t.TableRow>
              </t.TableFooter>
            </t.Table>
          </Park>
        ))}
      </div>
    </section>
  );
}

const SWATCHES = ["#e5484d", "#f76b15", "#ffc53d", "#30a46c", "#0090ff", "#3e63dd", "#8e4ec6"];

export function EntriesShowcase(ui: {
  colorPicker: P<"colorPicker">;
  fileUpload: P<"fileUpload">;
  pinInput: P<"pinInput">;
  segmentGroup: P<"segmentGroup">;
  slider: P<"slider">;
  tagsInput: P<"tagsInput">;
}) {
  const { ColorPicker, parseColor } = ui.colorPicker;
  const { FileUpload } = ui.fileUpload;
  const { PinInput } = ui.pinInput;
  const { SegmentGroup, SegmentGroupItem } = ui.segmentGroup;
  const { Slider } = ui.slider;
  const { TagsInput } = ui.tagsInput;
  const [files] = useState(() => [new File(["hello"], "notes.txt", { type: "text/plain" })]);
  const marks = [25, 50, 75].map((value) => ({ value, label: value }));
  const input = (size: string) => `input input--size_${size}`;
  return (
    <section id="entries">
      <Title>Slider, Segment Group, Tags Input, Pin Input, File Upload, Color Picker</Title>
      <div style={grid}>
        {SIZES.map((size) => (
          <Park key={size} recipe="slider" variants={`size_${size}`}>
            <Slider
              size={size}
              label={`Volume ${size}`}
              defaultValue={[60]}
              marks={marks}
              showValue
            />
          </Park>
        ))}
        <Slider label="Range" defaultValue={[20, 70]} showValue />
        <Slider label="Disabled" defaultValue={[40]} disabled />
        <Park recipe="tagsInput" variants="size_md">
          <TagsInput label="Topics" defaultValue={["react", "css"]} placeholder="Add a topic" />
        </Park>
        {(["sm", "md"] as const).map((size) => (
          <Park key={size} recipe="segmentGroup" variants={`size_${size}`}>
            <SegmentGroup
              size={size}
              defaultValue="day"
              aria-label="Period"
              name={`period-${size}`}
            >
              <SegmentGroupItem value="day">Day</SegmentGroupItem>
              <SegmentGroupItem value="week">Week</SegmentGroupItem>
              <SegmentGroupItem value="month" disabled>
                Month
              </SegmentGroupItem>
            </SegmentGroup>
          </Park>
        ))}
        <Park recipe="segmentGroup" variants="size_md">
          <SegmentGroup orientation="vertical" defaultValue="week" aria-label="Period">
            <SegmentGroupItem value="day">Day</SegmentGroupItem>
            <SegmentGroupItem value="week">Week</SegmentGroupItem>
          </SegmentGroup>
        </Park>
        {PIN_INPUT_SIZES.map((size) => (
          <Park
            key={size}
            recipe="pinInput"
            variants={`size_${size}`}
            also={{ input: input(size) }}
          >
            <PinInput size={size} label={`Code ${size}`} defaultValue={["1", "2"]} />
          </Park>
        ))}
        <Park
          recipe="fileUpload"
          also={{
            trigger: "button button--variant_outline button--size_sm",
            "item-delete-trigger": "iconButton iconButton--variant_ghost iconButton--size_sm",
          }}
        >
          <FileUpload label="Attachments" maxFiles={5} defaultAcceptedFiles={files} />
        </Park>
        <ColorPicker label="Accent" defaultValue={parseColor("#3e63dd")} swatches={SWATCHES} />
      </div>
      <div style={{ visibility: "hidden", position: "fixed", top: 0, left: 0 }}>
        <Park
          recipe="colorPicker"
          also={{
            "channel-input": input("md"),
            trigger: "iconButton iconButton--variant_outline iconButton--size_md",
            "eye-dropper-trigger": "iconButton iconButton--variant_outline iconButton--size_xs",
          }}
        >
          <ColorPicker
            open
            closeOnSelect={false}
            portal={false}
            initialFocusEl={() => null}
            label="Accent"
            defaultValue={parseColor("#3e63dd")}
            swatches={SWATCHES}
          />
        </Park>
      </div>
    </section>
  );
}
