/**
 * Button showcase, the same in both playgrounds. Each Hylē button sits next to a plain
 * <button> with Park UI's own recipe classes (from the extracted fixture), tagged with
 * `data-compare` so `window.compareWithPark()` can diff their computed styles.
 */
import { useState, type ComponentType, type ReactNode } from "react";

import "@hyle-ui/react/shared/tokens/__fixtures__/park-recipes.css";
import { AVATAR_SIZES } from "@hyle-ui/react/shared/spec/avatar.spec";
import { BADGE_SIZES, BADGE_VARIANTS } from "@hyle-ui/react/shared/spec/badge.spec";
import type { BadgeSpecProps } from "@hyle-ui/react/shared/spec/badge.spec";
import { BUTTON_SIZES, BUTTON_VARIANTS } from "@hyle-ui/react/shared/spec/button.spec";
import type { ButtonSpecProps } from "@hyle-ui/react/shared/spec/button.spec";
import { COMBOBOX_SIZES } from "@hyle-ui/react/shared/spec/combobox.spec";
import { DRAWER_VARIANTS } from "@hyle-ui/react/shared/spec/drawer.spec";
import { FORM_LABEL_SIZES, TEXTAREA_SIZES } from "@hyle-ui/react/shared/spec/field.spec";
import { INPUT_SIZES } from "@hyle-ui/react/shared/spec/input.spec";
import { MENU_SIZES } from "@hyle-ui/react/shared/spec/menu.spec";
import { SELECT_SIZES } from "@hyle-ui/react/shared/spec/select.spec";

import { cloneParkTwins, isDeliberate, PRESSABLE_TWINS, tagParkParts } from "./park-twins";

type ButtonLike = ComponentType<ButtonSpecProps & { children?: ReactNode; "aria-label"?: string }>;

const Icon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
    <path d="M5 12h14M12 5l7 7-7 7" />
  </svg>
);

const row = { display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" } as const;
const pair = { display: "flex", gap: 4, alignItems: "center" } as const;

export function ButtonShowcase({
  Button,
  IconButton,
}: {
  Button: ButtonLike;
  IconButton: ButtonLike;
}) {
  return (
    <div style={{ display: "grid", gap: 16, marginTop: 24 }}>
      <p style={{ fontSize: 12, opacity: 0.7 }}>Each pair: Park UI (left) · Hylē (right)</p>
      {BUTTON_VARIANTS.map((variant) => (
        <div key={variant} style={row}>
          {BUTTON_SIZES.map((size) => {
            const key = `button-${variant}-${size}`;
            return (
              <span key={size} style={pair}>
                <button
                  type="button"
                  data-compare={key}
                  data-engine="park"
                  className={`button button--variant_${variant} button--size_${size}`}
                >
                  <Icon /> Button
                </button>
                <Button data-compare={key} data-engine="hyle" variant={variant} size={size}>
                  <Icon /> Button
                </Button>
              </span>
            );
          })}
          {BUTTON_SIZES.map((size) => {
            const key = `icon-button-${variant}-${size}`;
            return (
              <span key={`icon-${size}`} style={pair}>
                <button
                  type="button"
                  aria-label="Next"
                  data-compare={key}
                  data-engine="park"
                  className={`iconButton iconButton--variant_${variant} iconButton--size_${size}`}
                >
                  <Icon />
                </button>
                <IconButton
                  aria-label="Next"
                  data-compare={key}
                  data-engine="hyle"
                  variant={variant}
                  size={size}
                >
                  <Icon />
                </IconButton>
              </span>
            );
          })}
        </div>
      ))}
      <div style={row}>
        {BUTTON_VARIANTS.map((variant) => (
          <span key={variant} style={pair}>
            <button
              type="button"
              disabled
              className={`button button--variant_${variant} button--size_md`}
            >
              Disabled
            </button>
            <Button variant={variant} disabled>
              Disabled
            </Button>
          </span>
        ))}
      </div>
    </div>
  );
}

/** Every badge next to Park's, then the solid one in a few palettes. */
export function BadgeShowcase({
  Badge,
}: {
  Badge: ComponentType<BadgeSpecProps & { children?: ReactNode }>;
}) {
  return (
    <div data-showcase="badge" style={{ display: "grid", gap: 16, marginTop: 32 }}>
      {BADGE_VARIANTS.map((variant) => (
        <div key={variant} style={row}>
          {BADGE_SIZES.map((size) => {
            const key = `badge-${variant}-${size}`;
            return (
              <span key={size} style={pair}>
                <span
                  data-compare={key}
                  data-engine="park"
                  className={`badge badge--variant_${variant} badge--size_${size}`}
                >
                  <Icon /> Badge
                </span>
                <Badge data-compare={key} data-engine="hyle" variant={variant} size={size}>
                  <Icon /> Badge
                </Badge>
              </span>
            );
          })}
        </div>
      ))}
      <div style={row}>
        {(["accent", "gray", "red", "green", "amber"] as const).map((palette) => (
          <Badge key={palette} variant="solid" colorPalette={palette}>
            {palette}
          </Badge>
        ))}
      </div>
    </div>
  );
}

type CardModule = typeof import("@hyle-ui/react/panda/components/card/card");

/** The same card twice: Park's classes on the left, Hylē on the right. */
export function CardShowcase({ card: c, Button }: { card: CardModule; Button: ButtonLike }) {
  const twin = (key: string, engine: "park" | "hyle") => ({
    "data-compare": `card-${key}`,
    "data-engine": engine,
  });
  const text = {
    title: "Team",
    description: "Invite people to your workspace.",
    body: "Members can create and edit projects.",
  };
  const actions = (
    <>
      <Button variant="outline">Cancel</Button>
      <span style={{ width: 12 }} />
      <Button>Invite</Button>
    </>
  );
  return (
    <div
      data-showcase="card"
      style={{
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: 24,
        marginTop: 32,
        maxWidth: 800,
      }}
    >
      <div className="card__root" {...twin("root", "park")}>
        <div className="card__header" {...twin("header", "park")}>
          <h3 className="card__title" {...twin("title", "park")}>
            {text.title}
          </h3>
          <div className="card__description" {...twin("description", "park")}>
            {text.description}
          </div>
        </div>
        <div className="card__body" {...twin("body", "park")}>
          {text.body}
        </div>
        <div className="card__footer" {...twin("footer", "park")}>
          {actions}
        </div>
      </div>
      <c.Card {...twin("root", "hyle")}>
        <c.CardHeader {...twin("header", "hyle")}>
          <c.CardTitle {...twin("title", "hyle")}>{text.title}</c.CardTitle>
          <c.CardDescription {...twin("description", "hyle")}>{text.description}</c.CardDescription>
        </c.CardHeader>
        <c.CardBody {...twin("body", "hyle")}>{text.body}</c.CardBody>
        <c.CardFooter {...twin("footer", "hyle")}>{actions}</c.CardFooter>
      </c.Card>
    </div>
  );
}

type DialogModule = typeof import("@hyle-ui/react/panda/components/dialog/dialog");

/**
 * A live dialog, plus an open one next to Park's markup for `compareWithPark`. Those two would
 * cover the page, so they are laid out but not visible.
 */
export function DialogShowcase({
  dialog: d,
  Button,
}: {
  dialog: DialogModule;
  Button: ButtonLike;
}) {
  const park = (key: string) => ({ "data-compare": `dialog-${key}`, "data-engine": "park" });
  return (
    <div style={{ marginTop: 32 }}>
      <d.Dialog>
        <d.DialogTrigger>Open dialog</d.DialogTrigger>
        <d.DialogContent>
          <div style={{ display: "grid", gap: 32, padding: 24 }}>
            <div style={{ display: "grid", gap: 4 }}>
              <d.DialogTitle>Delete project</d.DialogTitle>
              <d.DialogDescription>This cannot be undone.</d.DialogDescription>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              <d.DialogCloseTrigger asChild>
                <Button variant="outline">Cancel</Button>
              </d.DialogCloseTrigger>
              <Button>Delete</Button>
            </div>
          </div>
          <d.DialogCloseTrigger />
        </d.DialogContent>
      </d.Dialog>
      <div style={{ visibility: "hidden", position: "absolute" }}>
        <div data-showcase="dialog">
          <d.Dialog
            defaultOpen
            modal={false}
            trapFocus={false}
            preventScroll={false}
            closeOnEscape={false}
            closeOnInteractOutside={false}
            initialFocusEl={() => false}
          >
            <d.DialogContent portal={false}>
              <d.DialogTitle>Title</d.DialogTitle>
              <d.DialogDescription>Description</d.DialogDescription>
              <d.DialogCloseTrigger />
            </d.DialogContent>
          </d.Dialog>
        </div>
        <div className="dialog__backdrop" data-state="open" {...park("backdrop")} />
        <div className="dialog__positioner" {...park("positioner")}>
          <div className="dialog__content" data-state="open" {...park("content")}>
            <h2 className="dialog__title" {...park("title")}>
              Title
            </h2>
            <div className="dialog__description" {...park("description")}>
              Description
            </div>
            <button
              type="button"
              aria-label="Close"
              className="iconButton iconButton--variant_ghost iconButton--size_sm"
              style={{ position: "absolute", top: 8, right: 8 }}
              {...park("close-trigger")}
            >
              <Icon />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

type FieldModule = typeof import("@hyle-ui/react/panda/components/field/field");

/** Live fields in each state, then every label, input and textarea size next to Park's. */
export function FieldShowcase({ field: f }: { field: FieldModule }) {
  const twin = (key: string, engine: "park" | "hyle") => ({
    "data-compare": key,
    "data-engine": engine,
  });
  const columns = { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 } as const;
  return (
    <div style={{ display: "grid", gap: 24, marginTop: 32, maxWidth: 640 }}>
      <div data-showcase="field" style={{ ...columns, gap: 24 }}>
        <f.Field required>
          <f.FieldLabel>
            Name
            <f.FieldRequiredIndicator />
          </f.FieldLabel>
          <f.FieldInput placeholder="Your name" />
          <f.FieldHelperText>As it appears on your ID.</f.FieldHelperText>
        </f.Field>
        <f.Field invalid>
          <f.FieldLabel>Email</f.FieldLabel>
          <f.FieldInput defaultValue="not-an-email" />
          <f.FieldErrorText>Enter a valid email.</f.FieldErrorText>
        </f.Field>
        <f.Field disabled>
          <f.FieldLabel>Plan</f.FieldLabel>
          <f.FieldInput defaultValue="Free" />
          <f.FieldHelperText>Ask an admin to change it.</f.FieldHelperText>
        </f.Field>
        <f.Field invalid>
          <f.FieldLabel>Notes</f.FieldLabel>
          <f.FieldTextarea placeholder="Write something" />
          <f.FieldErrorText>Notes are required.</f.FieldErrorText>
        </f.Field>
      </div>
      <div style={columns}>
        {FORM_LABEL_SIZES.map((size) => (
          <f.Field key={size} style={{ display: "contents" }}>
            {/* oxlint-disable-next-line jsx-a11y/label-has-associated-control -- style reference */}
            <label
              className={`formLabel formLabel--size_${size}`}
              {...twin(`label-${size}`, "park")}
            >
              Label {size}
            </label>
            <f.FieldLabel size={size} {...twin(`label-${size}`, "hyle")}>
              Label {size}
            </f.FieldLabel>
          </f.Field>
        ))}
        {INPUT_SIZES.map((size) => (
          <f.Field key={size} style={{ display: "contents" }}>
            <input
              aria-label={`Park input ${size}`}
              placeholder={size}
              className={`input input--size_${size}`}
              {...twin(`input-${size}`, "park")}
            />
            <f.FieldInput
              aria-label={`Hylē input ${size}`}
              placeholder={size}
              size={size}
              {...twin(`input-${size}`, "hyle")}
            />
          </f.Field>
        ))}
        {TEXTAREA_SIZES.map((size) => (
          <f.Field key={size} style={{ display: "contents" }}>
            <textarea
              aria-label={`Park textarea ${size}`}
              placeholder={size}
              className={`textarea textarea--size_${size}`}
              {...twin(`textarea-${size}`, "park")}
            />
            <f.FieldTextarea
              aria-label={`Hylē textarea ${size}`}
              placeholder={size}
              size={size}
              {...twin(`textarea-${size}`, "hyle")}
            />
          </f.Field>
        ))}
      </div>
    </div>
  );
}

type SelectModule = typeof import("@hyle-ui/react/panda/components/select/select");

const FRUITS = [
  { value: "apple", label: "Apple" },
  { value: "banana", label: "Banana" },
  { value: "cherry", label: "Cherry", disabled: true },
  { value: "grape", label: "Grape" },
];

/**
 * Live selects, plus open ones (every size) next to Park's markup for `compareWithPark`. Those
 * are laid out but not visible, and fixed so their highlighted item never scrolls the page.
 */
export function SelectShowcase({ select: s }: { select: SelectModule }) {
  const park = (key: string) => ({ "data-compare": `select-${key}`, "data-engine": "park" });
  const variants = [
    ...SELECT_SIZES.map((size) => ({ variant: "outline" as const, size })),
    { variant: "ghost" as const, size: "md" as const },
  ];
  return (
    <div style={{ marginTop: 32 }}>
      <div style={{ display: "flex", gap: 24, flexWrap: "wrap" }}>
        <div style={{ width: 200 }}>
          <s.Select label="Fruit" placeholder="Pick a fruit" name="fruit" options={FRUITS} />
        </div>
        <div style={{ width: 200 }}>
          <s.Select label="Several" multiple defaultValue={["apple", "grape"]} options={FRUITS} />
        </div>
        <div style={{ width: 200 }}>
          <s.Select label="Ghost" variant="ghost" defaultValue="banana" options={FRUITS} />
        </div>
        <div style={{ width: 200 }}>
          <s.Select label="Disabled" disabled defaultValue="apple" options={FRUITS} />
        </div>
        <div style={{ width: 200 }}>
          <s.SelectRoot defaultValue="carrot">
            <s.SelectLabel>Groups</s.SelectLabel>
            <s.SelectTrigger>
              <s.SelectValueText placeholder="Pick one" />
              <s.SelectIndicator />
            </s.SelectTrigger>
            <s.SelectContent>
              <s.SelectItemGroup>
                <s.SelectItemGroupLabel>Fruits</s.SelectItemGroupLabel>
                <s.SelectItem value="apple">
                  <s.SelectItemText>Apple</s.SelectItemText>
                  <s.SelectItemIndicator />
                </s.SelectItem>
              </s.SelectItemGroup>
              <s.SelectItemGroup>
                <s.SelectItemGroupLabel>Vegetables</s.SelectItemGroupLabel>
                <s.SelectItem value="carrot">
                  <s.SelectItemText>Carrot</s.SelectItemText>
                  <s.SelectItemIndicator />
                </s.SelectItem>
              </s.SelectItemGroup>
            </s.SelectContent>
            <s.SelectClearTrigger style={{ position: "absolute", right: 0, top: 2 }} />
          </s.SelectRoot>
        </div>
      </div>
      <div style={{ visibility: "hidden", position: "fixed", top: 0, left: 0 }}>
        {variants.map(({ variant, size }) => {
          const id = `${variant}-${size}`;
          return (
            <div key={id} style={{ width: 240 }}>
              <div data-showcase={`select-${id}`}>
                <s.SelectRoot open variant={variant} size={size} defaultValue="apple">
                  <s.SelectLabel>Label</s.SelectLabel>
                  <s.SelectTrigger>
                    <s.SelectValueText />
                    <s.SelectIndicator />
                  </s.SelectTrigger>
                  <s.SelectContent portal={false}>
                    <s.SelectItemGroupLabel>Fruits</s.SelectItemGroupLabel>
                    {FRUITS.map((fruit) => (
                      <s.SelectItem
                        key={fruit.value}
                        value={fruit.value}
                        disabled={fruit.disabled ?? false}
                      >
                        <s.SelectItemText>{fruit.label}</s.SelectItemText>
                        <s.SelectItemIndicator />
                      </s.SelectItem>
                    ))}
                  </s.SelectContent>
                </s.SelectRoot>
              </div>
              <div className="select__root" {...park(`${id}-root`)}>
                {/* oxlint-disable-next-line jsx-a11y/label-has-associated-control -- style reference */}
                <label
                  className={`select__label select__label--size_${size}`}
                  {...park(`${id}-label`)}
                >
                  Label
                </label>
                <button
                  type="button"
                  className={`select__trigger select__trigger--variant_${variant} select__trigger--size_${size}`}
                  {...park(`${id}-trigger`)}
                >
                  Apple <Icon />
                </button>
                <div>
                  <div
                    className={`select__content select__content--size_${size}`}
                    data-state="open"
                    {...park(`${id}-content`)}
                  >
                    <div>
                      <div
                        className={`select__itemGroupLabel select__itemGroupLabel--size_${size}`}
                        {...park(`${id}-group-label`)}
                      >
                        Fruits
                      </div>
                      {FRUITS.map((fruit) => (
                        <div
                          key={fruit.value}
                          className={`select__item select__item--size_${size}`}
                          {...park(`${id}-item-${fruit.value}`)}
                        >
                          <span>{fruit.label}</span>
                          <span
                            className={`select__itemIndicator select__itemIndicator--size_${size}`}
                            {...park(`${id}-indicator-${fruit.value}`)}
                          >
                            <Icon />
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

type ComboboxModule = typeof import("@hyle-ui/react/panda/components/combobox/combobox");

/** Live comboboxes, plus open ones next to Park's markup, hidden like the selects above. */
export function ComboboxShowcase({ combobox: c }: { combobox: ComboboxModule }) {
  const park = (key: string) => ({ "data-compare": `combobox-${key}`, "data-engine": "park" });
  const item = (value: string, label: string) => (
    <c.ComboboxItem value={value}>
      <c.ComboboxItemText>{label}</c.ComboboxItemText>
      <c.ComboboxItemIndicator />
    </c.ComboboxItem>
  );
  return (
    <div style={{ marginTop: 32 }}>
      <div style={{ display: "flex", gap: 24, flexWrap: "wrap" }}>
        <div style={{ width: 200 }}>
          <c.Combobox
            label="Fruit"
            placeholder="Search fruits"
            name="fruit-search"
            emptyText="No fruit found"
            options={FRUITS}
          />
        </div>
        <div style={{ width: 200 }}>
          <c.Combobox label="With a value" defaultValue="banana" options={FRUITS} />
        </div>
        <div style={{ width: 200 }}>
          <c.Combobox label="Disabled" disabled defaultValue="apple" options={FRUITS} />
        </div>
        <div style={{ width: 200, position: "relative" }}>
          <c.ComboboxRoot>
            <c.ComboboxLabel>Groups</c.ComboboxLabel>
            <c.ComboboxControl>
              <c.ComboboxInput placeholder="Search food" />
              <c.ComboboxTrigger />
            </c.ComboboxControl>
            <c.ComboboxContent>
              <c.ComboboxEmpty />
              <c.ComboboxList>
                <c.ComboboxItemGroup>
                  <c.ComboboxItemGroupLabel>Fruits</c.ComboboxItemGroupLabel>
                  {item("apple", "Apple")}
                </c.ComboboxItemGroup>
                <c.ComboboxItemGroup>
                  <c.ComboboxItemGroupLabel>Vegetables</c.ComboboxItemGroupLabel>
                  {item("carrot", "Carrot")}
                </c.ComboboxItemGroup>
              </c.ComboboxList>
            </c.ComboboxContent>
            <c.ComboboxClearTrigger style={{ position: "absolute", right: 0, top: 2 }} />
          </c.ComboboxRoot>
        </div>
      </div>
      <div style={{ visibility: "hidden", position: "fixed", top: 0, left: 0 }}>
        {COMBOBOX_SIZES.map((size) => (
          <div key={size} style={{ width: 240 }}>
            <div data-showcase={`combobox-${size}`}>
              <c.ComboboxRoot
                open
                size={size}
                defaultValue="apple"
                items={{ apple: "Apple" }}
                filter={() => true}
              >
                <c.ComboboxLabel>Label</c.ComboboxLabel>
                <c.ComboboxControl>
                  <c.ComboboxInput />
                  <c.ComboboxTrigger />
                </c.ComboboxControl>
                <c.ComboboxContent portal={false}>
                  <c.ComboboxList>
                    <c.ComboboxItemGroupLabel>Fruits</c.ComboboxItemGroupLabel>
                    {FRUITS.map((fruit) => (
                      <c.ComboboxItem
                        key={fruit.value}
                        value={fruit.value}
                        disabled={fruit.disabled ?? false}
                      >
                        <c.ComboboxItemText>{fruit.label}</c.ComboboxItemText>
                        <c.ComboboxItemIndicator />
                      </c.ComboboxItem>
                    ))}
                  </c.ComboboxList>
                </c.ComboboxContent>
              </c.ComboboxRoot>
            </div>
            <div className="combobox__root" {...park(`${size}-root`)}>
              {/* oxlint-disable-next-line jsx-a11y/label-has-associated-control -- style reference */}
              <label
                className={`combobox__label combobox__label--size_${size}`}
                {...park(`${size}-label`)}
              >
                Label
              </label>
              <div className="combobox__control" {...park(`${size}-control`)}>
                <input
                  aria-label={`Park combobox ${size}`}
                  className={`input input--size_${size}`}
                  {...park(`${size}-input`)}
                />
                <button
                  type="button"
                  aria-label="Open"
                  className={`iconButton iconButton--variant_link iconButton--size_xs combobox__trigger combobox__trigger--size_${size}`}
                  {...park(`${size}-trigger`)}
                >
                  <Icon />
                </button>
              </div>
              {/* Park's recipe has no palette of its own: it takes the page's, here accent. */}
              <div
                style={{
                  ["--colors-color-palette-default" as string]: "var(--colors-accent-default)",
                }}
              >
                <div
                  className={`combobox__content combobox__content--size_${size}`}
                  data-state="open"
                  {...park(`${size}-content`)}
                >
                  <div>
                    <div
                      className={`combobox__itemGroupLabel combobox__itemGroupLabel--size_${size}`}
                      {...park(`${size}-group-label`)}
                    >
                      Fruits
                    </div>
                    {FRUITS.map((fruit) => (
                      <div
                        key={fruit.value}
                        className={`combobox__item combobox__item--size_${size}`}
                        {...park(`${size}-item-${fruit.value}`)}
                      >
                        <span>{fruit.label}</span>
                        <span
                          className={`combobox__itemIndicator combobox__itemIndicator--size_${size}`}
                          {...park(`${size}-indicator-${fruit.value}`)}
                        >
                          <Icon />
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

type ScrollAreaModule = typeof import("@hyle-ui/react/panda/components/scroll-area/scroll-area");

/** One area per direction, one with `max-height` and one with nothing to scroll. No Park twin. */
export function ScrollAreaShowcase({
  scrollArea: { ScrollArea },
}: {
  scrollArea: ScrollAreaModule;
}) {
  const box = { border: "1px solid var(--colors-border-default)", borderRadius: 8, width: 200 };
  const lines = (count: number) =>
    Array.from({ length: count }, (_, i) => <p key={i}>Line {i + 1}</p>);
  return (
    <div data-showcase="scroll-area" style={{ ...row, alignItems: "flex-start", marginTop: 32 }}>
      <ScrollArea style={{ ...box, height: 160 }}>
        <div style={{ padding: 12 }}>{lines(20)}</div>
      </ScrollArea>
      <ScrollArea orientation="horizontal" style={box}>
        <div style={{ padding: 12, width: 480 }}>A single line, wider than the box around it.</div>
      </ScrollArea>
      <ScrollArea orientation="both" style={{ ...box, height: 160 }}>
        <div style={{ padding: 12, width: 480 }}>{lines(20)}</div>
      </ScrollArea>
      <ScrollArea style={{ ...box, maxHeight: 160 }}>
        <div style={{ padding: 12 }}>{lines(20)}</div>
      </ScrollArea>
      <ScrollArea orientation="both" style={{ ...box, maxHeight: 160 }}>
        <div style={{ padding: 12 }}>{lines(2)}</div>
      </ScrollArea>
    </div>
  );
}

type DatePickerModule = typeof import("@hyle-ui/react/panda/components/date-picker");

type MenuModule = typeof import("@hyle-ui/react/panda/components/menu/menu");

/** A live menu with every part, then an open one per size next to Park's markup, hidden. */
export function MenuShowcase({
  menu: m,
  IconButton,
}: {
  menu: MenuModule;
  IconButton: ButtonLike;
}) {
  const [last, setLast] = useState("none");
  const park = (key: string) => ({ "data-compare": `menu-${key}`, "data-engine": "park" });
  const pick = (action: string) => ({ onSelect: () => setLast(action) });
  const items = (
    <>
      <m.MenuItem {...pick("details")}>
        <Icon /> Details
      </m.MenuItem>
      <m.MenuItem disabled {...pick("archive")}>
        <Icon /> Archive
      </m.MenuItem>
      <m.MenuSeparator />
      <m.MenuBranch>
        <m.MenuBranchTrigger>
          <Icon /> Print
        </m.MenuBranchTrigger>
        <m.MenuBranchContent>
          <m.MenuItem {...pick("full report")}>Full report</m.MenuItem>
          <m.MenuItem {...pick("summary")}>Summary</m.MenuItem>
          <m.MenuBranch>
            <m.MenuBranchTrigger>Labels</m.MenuBranchTrigger>
            <m.MenuBranchContent>
              <m.MenuItem {...pick("small label")}>Small</m.MenuItem>
              <m.MenuItem {...pick("large label")}>Large</m.MenuItem>
            </m.MenuBranchContent>
          </m.MenuBranch>
        </m.MenuBranchContent>
      </m.MenuBranch>
      <m.MenuBranch group defaultOpen>
        <m.MenuBranchTrigger>Status</m.MenuBranchTrigger>
        <m.MenuBranchContent>
          <m.MenuItem {...pick("pending")}>Pending</m.MenuItem>
          <m.MenuItem {...pick("done")}>Done</m.MenuItem>
        </m.MenuBranchContent>
      </m.MenuBranch>
      <m.MenuSeparator />
      <m.MenuItem danger {...pick("delete")}>
        <Icon /> Delete
      </m.MenuItem>
    </>
  );
  return (
    <div style={{ ...row, marginTop: 32 }} data-showcase="menu">
      <m.Menu>
        <m.MenuTrigger variant="outline">Actions</m.MenuTrigger>
        <m.MenuContent>{items}</m.MenuContent>
      </m.Menu>
      <m.Menu size="sm" positioning={{ placement: "bottom-end" }}>
        <m.MenuTrigger asChild>
          <IconButton variant="ghost" aria-label="More actions">
            <Icon />
          </IconButton>
        </m.MenuTrigger>
        <m.MenuContent>{items}</m.MenuContent>
      </m.Menu>
      <span>Last action: {last}</span>
      <div style={{ visibility: "hidden", position: "fixed", top: 0 }}>
        {MENU_SIZES.map((size) => (
          <div key={size} style={{ position: "relative" }}>
            <div data-showcase={`menu-${size}`}>
              <m.Menu open size={size}>
                <m.MenuContent portal={false}>
                  <m.MenuItem value="item">
                    <Icon /> Item
                  </m.MenuItem>
                  <m.MenuItemGroup>
                    <m.MenuItemGroupLabel>Group</m.MenuItemGroupLabel>
                    <m.MenuItem danger>Danger</m.MenuItem>
                  </m.MenuItemGroup>
                  <m.MenuSeparator />
                  <m.MenuBranch defaultOpen>
                    <m.MenuBranchTrigger>Branch</m.MenuBranchTrigger>
                    <m.MenuBranchContent>
                      <m.MenuItem>Child</m.MenuItem>
                    </m.MenuBranchContent>
                  </m.MenuBranch>
                  <m.MenuBranch group>
                    <m.MenuBranchTrigger>Section</m.MenuBranchTrigger>
                    <m.MenuBranchContent>
                      <m.MenuItem>Child</m.MenuItem>
                    </m.MenuBranchContent>
                  </m.MenuBranch>
                </m.MenuContent>
              </m.Menu>
            </div>
            <div
              className={`menu__content menu__content--size_${size}`}
              data-state="open"
              {...park(`${size}-content`)}
            >
              <div className={`menu__item menu__item--size_${size}`} {...park(`${size}-item`)}>
                <Icon /> Item
              </div>
              <div
                className={`menu__itemGroup menu__itemGroup--size_${size}`}
                {...park(`${size}-group`)}
              >
                <div
                  className={`menu__itemGroupLabel menu__itemGroupLabel--size_${size}`}
                  {...park(`${size}-group-label`)}
                >
                  Group
                </div>
              </div>
              <div
                className={`menu__triggerItem menu__triggerItem--size_${size}`}
                {...park(`${size}-trigger-item`)}
              >
                Branch <Icon />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

type FieldsetModule = typeof import("@hyle-ui/react/panda/components/fieldset/fieldset");

/** Fieldsets around fields: plain, invalid and disabled. Park has no recipe to compare with. */
export function FieldsetShowcase({
  fieldset: fs,
  field: f,
}: {
  fieldset: FieldsetModule;
  field: FieldModule;
}) {
  const field = (label: string) => (
    <f.Field>
      <f.FieldLabel>{label}</f.FieldLabel>
      <f.FieldInput />
    </f.Field>
  );
  return (
    <div
      data-showcase="fieldset"
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(3, 1fr)",
        gap: 32,
        marginTop: 32,
        maxWidth: 900,
      }}
    >
      <fs.Fieldset>
        <fs.FieldsetLegend>Contact</fs.FieldsetLegend>
        <fs.FieldsetHelperText>How we reach you.</fs.FieldsetHelperText>
        {field("Email")}
        {field("Phone")}
      </fs.Fieldset>
      <fs.Fieldset invalid>
        <fs.FieldsetLegend>Address</fs.FieldsetLegend>
        {field("Street")}
        {field("City")}
        <fs.FieldsetErrorText>Fill in the address.</fs.FieldsetErrorText>
      </fs.Fieldset>
      <fs.Fieldset disabled>
        <fs.FieldsetLegend>Billing</fs.FieldsetLegend>
        {field("Company")}
        {field("Tax ID")}
      </fs.Fieldset>
    </div>
  );
}

type DrawerModule = typeof import("@hyle-ui/react/panda/components/drawer/drawer");

/** Live drawers on both sides, then open ones next to Park's markup, hidden. */
export function DrawerShowcase({
  drawer: d,
  Button,
}: {
  drawer: DrawerModule;
  Button: ButtonLike;
}) {
  const park = (key: string) => ({ "data-compare": `drawer-${key}`, "data-engine": "park" });
  return (
    <div style={{ ...row, marginTop: 32 }}>
      {DRAWER_VARIANTS.map((variant) => (
        <d.Drawer key={variant} variant={variant}>
          <d.DrawerTrigger variant="outline">Drawer {variant}</d.DrawerTrigger>
          <d.DrawerContent>
            <d.DrawerHeader>
              <d.DrawerTitle>Notifications</d.DrawerTitle>
              <d.DrawerDescription>What happened while you were away.</d.DrawerDescription>
              <d.DrawerCloseTrigger />
            </d.DrawerHeader>
            <d.DrawerBody>
              {Array.from({ length: 30 }, (_, i) => (
                <p key={i} style={{ paddingBlock: 6 }}>
                  Notification {i + 1}
                </p>
              ))}
            </d.DrawerBody>
            <d.DrawerFooter>
              <d.DrawerCloseTrigger asChild>
                <Button variant="outline">Close</Button>
              </d.DrawerCloseTrigger>
            </d.DrawerFooter>
          </d.DrawerContent>
        </d.Drawer>
      ))}
      <div style={{ visibility: "hidden", position: "fixed", top: 0 }}>
        {DRAWER_VARIANTS.map((variant) => (
          <div key={variant}>
            <div data-showcase={`drawer-${variant}`}>
              <d.Drawer
                variant={variant}
                defaultOpen
                modal={false}
                trapFocus={false}
                preventScroll={false}
                closeOnEscape={false}
                closeOnInteractOutside={false}
                initialFocusEl={() => false}
              >
                <d.DrawerContent portal={false}>
                  <d.DrawerHeader data-part="header">
                    <d.DrawerTitle>Title</d.DrawerTitle>
                    <d.DrawerDescription>Description</d.DrawerDescription>
                    <d.DrawerCloseTrigger />
                  </d.DrawerHeader>
                  <d.DrawerBody data-part="body">Body</d.DrawerBody>
                  <d.DrawerFooter data-part="footer">Footer</d.DrawerFooter>
                </d.DrawerContent>
              </d.Drawer>
            </div>
            <div className="drawer__backdrop" data-state="open" {...park(`${variant}-backdrop`)} />
            <div
              className={`drawer__positioner drawer__positioner--variant_${variant}`}
              {...park(`${variant}-positioner`)}
            >
              <div
                className={`drawer__content drawer__content--variant_${variant}`}
                data-state="open"
                {...park(`${variant}-content`)}
              >
                <div className="drawer__header" {...park(`${variant}-header`)}>
                  <h2 className="drawer__title" {...park(`${variant}-title`)}>
                    Title
                  </h2>
                  <div className="drawer__description" {...park(`${variant}-description`)}>
                    Description
                  </div>
                  <button
                    type="button"
                    aria-label="Close"
                    className="iconButton iconButton--variant_ghost iconButton--size_md"
                    style={{ position: "absolute", top: 12, right: 16 }}
                    {...park(`${variant}-close-trigger`)}
                  >
                    <Icon />
                  </button>
                </div>
                <div className="drawer__body" {...park(`${variant}-body`)}>
                  Body
                </div>
                <div className="drawer__footer" {...park(`${variant}-footer`)}>
                  Footer
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

type ButtonModule = typeof import("@hyle-ui/react/panda/components/button/button");
type ActionBarModule = typeof import("@hyle-ui/react/panda/components/action-bar/action-bar");

/** Opened by a button, so that it does not cover the other showcases. */
export function ActionBarShowcase({
  actionBar: a,
  Button,
}: {
  actionBar: ActionBarModule;
  Button: ButtonModule["Button"];
}) {
  const [open, setOpen] = useState(false);
  return (
    <div data-showcase="action-bar" style={{ ...row, marginTop: 32 }}>
      <Button variant="outline" onClick={() => setOpen(true)}>
        Action bar
      </Button>
      <a.ActionBar open={open} onOpenChange={(details) => setOpen(details.open)}>
        <a.ActionBarContent>
          <a.ActionBarSelection>2 selected</a.ActionBarSelection>
          <a.ActionBarSeparator />
          <Button size="sm" variant="ghost">
            Share
          </Button>
          <a.ActionBarSeparator />
          <a.ActionBarCloseTrigger />
        </a.ActionBarContent>
      </a.ActionBar>
    </div>
  );
}

type AngleSliderModule = typeof import("@hyle-ui/react/panda/components/angle-slider/angle-slider");

export function AngleSliderShowcase({ angleSlider: a }: { angleSlider: AngleSliderModule }) {
  return (
    <div data-showcase="angle-slider" style={{ ...row, gap: 32, marginTop: 32 }}>
      <a.AngleSlider label="Rotation" name="rotation" defaultValue={45} />
      <a.AngleSlider
        label="Steps of 45"
        step={45}
        markers={[0, 45, 90, 135, 180, 225, 270, 315]}
        defaultValue={90}
      />
      <a.AngleSlider label="Invalid" invalid defaultValue={200} />
      <a.AngleSlider label="Read-only" readOnly defaultValue={270} />
      <a.AngleSlider label="Disabled" disabled defaultValue={135} />
    </div>
  );
}

type AvatarModule = typeof import("@hyle-ui/react/panda/components/avatar/avatar");

const PICTURE = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 8 8"><path fill="#30a46c" d="M0 0h8v8H0z"/><circle cx="4" cy="3" r="1.5" fill="#fff"/><path fill="#fff" d="M1 8a3 3 0 0 1 6 0"/></svg>',
)}`;

/** Picture, initials, icon and a broken picture; then every size next to Park's. */
export function AvatarShowcase({ avatar: a }: { avatar: AvatarModule }) {
  const twin = (key: string, engine: "park" | "hyle") => ({
    "data-compare": `avatar-${key}`,
    "data-engine": engine,
  });
  return (
    <div style={{ display: "grid", gap: 16, marginTop: 32 }}>
      <div data-showcase="avatar" style={row}>
        <a.Avatar name="Ada Lovelace" src={PICTURE} />
        <a.Avatar name="Ada Lovelace" />
        <a.Avatar />
        <a.Avatar name="Broken Picture" src="/missing.png" />
      </div>
      <div style={row}>
        {AVATAR_SIZES.map((size) => (
          <div key={size} style={pair}>
            <div
              className={`avatar__root avatar__root--size_${size}`}
              {...twin(`${size}-root`, "park")}
            >
              <div
                className={`avatar__fallback avatar__fallback--size_${size}`}
                {...twin(`${size}-fallback`, "park")}
              >
                <Icon />
              </div>
            </div>
            <a.AvatarRoot size={size} {...twin(`${size}-root`, "hyle")}>
              <a.AvatarFallback {...twin(`${size}-fallback`, "hyle")}>
                <Icon />
              </a.AvatarFallback>
            </a.AvatarRoot>
            <img
              alt=""
              src={PICTURE}
              className={`avatar__image avatar__image--size_${size}`}
              {...twin(`${size}-image`, "park")}
            />
            <a.AvatarRoot size={size}>
              <a.AvatarImage alt="" src={PICTURE} {...twin(`${size}-image`, "hyle")} />
            </a.AvatarRoot>
          </div>
        ))}
      </div>
    </div>
  );
}

type ClipboardModule = typeof import("@hyle-ui/react/panda/components/clipboard/clipboard");

/** Park's markup, then Hylē's from the same parts, and the trigger alone. */
export function ClipboardShowcase({ clipboard: c }: { clipboard: ClipboardModule }) {
  const twin = (key: string, engine: "park" | "hyle") => ({
    "data-compare": `clipboard-${key}`,
    "data-engine": engine,
  });
  const value = "https://hyle.dev/invite/7f3a";
  return (
    <div
      data-showcase="clipboard"
      style={{
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: 24,
        marginTop: 32,
        maxWidth: 700,
      }}
    >
      <div className="clipboard__root" {...twin("root", "park")}>
        <label
          htmlFor="park-clipboard"
          className="formLabel formLabel--size_md"
          {...twin("label", "park")}
        >
          Invite link
        </label>
        <div className="clipboard__control" {...twin("control", "park")}>
          <input
            id="park-clipboard"
            readOnly
            defaultValue={value}
            className="input input--size_md"
            {...twin("input", "park")}
          />
          <button
            type="button"
            aria-label="Copy"
            className="iconButton iconButton--variant_outline iconButton--size_md"
            {...twin("trigger", "park")}
          >
            <Icon />
          </button>
        </div>
      </div>
      <c.ClipboardRoot value={value} {...twin("root", "hyle")}>
        <c.ClipboardLabel {...twin("label", "hyle")}>Invite link</c.ClipboardLabel>
        <c.ClipboardControl {...twin("control", "hyle")}>
          <c.ClipboardInput {...twin("input", "hyle")} />
          <c.ClipboardTrigger {...twin("trigger", "hyle")} />
        </c.ClipboardControl>
      </c.ClipboardRoot>
      <c.Clipboard label="API key" defaultValue="key-1234" />
    </div>
  );
}

const ChevronLeft = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
    <path d="m15 18-6-6 6-6" />
  </svg>
);

const addDays = (date: Date, days: number) =>
  new Date(date.getFullYear(), date.getMonth(), date.getDate() + days);

/**
 * Live pickers (single and range), an open range picker to compare, and Park's markup for the
 * same parts (`data-engine="park"`), whose Hylē twins `tagHyleTargets` finds by Kenos' markers.
 */
export function DatePickerShowcase({ dp }: { dp: DatePickerModule }) {
  const [range] = useState(() => {
    const today = new Date();
    return { start: addDays(today, 2), end: addDays(today, 5) };
  });
  const park = (key: string) => ({ "data-compare": key, "data-engine": "park" });
  const day = (key: string, label: string) => (
    <td className="datePicker__tableCell">
      <button
        type="button"
        {...park(key)}
        className="iconButton iconButton--variant_ghost iconButton--size_sm datePicker__tableCellTrigger"
      >
        {label}
      </button>
    </td>
  );
  return (
    <div style={{ display: "grid", gap: 24, marginTop: 32 }}>
      <div style={{ display: "flex", gap: 24, alignItems: "flex-start", flexWrap: "wrap" }}>
        <div style={{ width: 280 }}>
          <dp.DatePicker label="Date" />
        </div>
        <div style={{ width: 360 }}>
          <dp.DatePicker label="Period" mode="range" />
        </div>
      </div>
      <div style={{ display: "flex", gap: 24, alignItems: "flex-start" }}>
        <div data-showcase="date-picker" style={{ width: 360, height: 460 }}>
          <dp.DatePickerRoot mode="range" defaultValue={range} defaultOpen closeOnSelect={false}>
            <dp.DatePickerLabel>Hylē</dp.DatePickerLabel>
            <dp.DatePickerControl>
              <dp.DatePickerInput index={0} />
              <dp.DatePickerInput index={1} />
              <dp.DatePickerTrigger />
            </dp.DatePickerControl>
            <dp.DatePickerContent portal={false}>
              <dp.DatePickerCalendar />
            </dp.DatePickerContent>
          </dp.DatePickerRoot>
        </div>
        <div className="datePicker__root" style={{ width: 360 }}>
          <label
            htmlFor="park-date-picker-input"
            className="datePicker__label"
            {...park("dp-label")}
          >
            Park UI
          </label>
          <div className="datePicker__control">
            <input
              id="park-date-picker-input"
              className="input input--size_md"
              {...park("dp-input")}
            />
            <button
              type="button"
              aria-label="Open"
              className="iconButton iconButton--variant_outline iconButton--size_md"
              {...park("dp-trigger")}
            >
              <ChevronLeft />
            </button>
          </div>
          <div className="datePicker__content" {...park("dp-content")}>
            <div className="datePicker__view">
              <div className="datePicker__viewControl" {...park("dp-view-control")}>
                <button
                  type="button"
                  aria-label="Previous"
                  className="iconButton iconButton--variant_ghost iconButton--size_sm"
                  {...park("dp-prev")}
                >
                  <ChevronLeft />
                </button>
                <button
                  type="button"
                  className="button button--variant_ghost button--size_sm"
                  {...park("dp-view-trigger")}
                >
                  Month
                </button>
                <button
                  type="button"
                  aria-label="Next"
                  className="iconButton iconButton--variant_ghost iconButton--size_sm"
                  {...park("dp-next")}
                >
                  <ChevronLeft />
                </button>
              </div>
              <table className="datePicker__table" {...park("dp-table")}>
                <thead>
                  <tr>
                    <th className="datePicker__tableHeader" {...park("dp-header")}>
                      S
                    </th>
                    {[
                      ["mon", "M"],
                      ["tue", "T"],
                      ["wed", "W"],
                      ["thu", "T"],
                      ["fri", "F"],
                      ["sat", "S"],
                    ].map(([key, label]) => (
                      <th key={key} className="datePicker__tableHeader">
                        {label}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="datePicker__tableCell" {...park("dp-cell")}>
                      <button
                        type="button"
                        className="iconButton iconButton--variant_ghost iconButton--size_sm datePicker__tableCellTrigger"
                      >
                        1
                      </button>
                    </td>
                    {day("dp-day-plain", "2")}
                    {day("dp-day-today", "3")}
                    {day("dp-day-start", "4")}
                    {day("dp-day-middle", "5")}
                    {day("dp-day-outside", "6")}
                    <td className="datePicker__tableCell">7</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const PROPS = [
  "display",
  "position",
  "z-index",
  "backdrop-filter",
  "animation-name",
  "animation-duration",
  "animation-timing-function",
  "overflow-x",
  "flex-direction",
  "flex-grow",
  "flex-basis",
  "align-items",
  "justify-content",
  "vertical-align",
  "white-space",
  "user-select",
  "cursor",
  "height",
  "min-width",
  "padding-left",
  "padding-right",
  "padding-top",
  "padding-bottom",
  "width",
  "column-gap",
  "row-gap",
  "font-size",
  "font-weight",
  "line-height",
  "color",
  "background-color",
  "background-image",
  "border-top-width",
  "border-top-style",
  "border-top-color",
  "border-top-left-radius",
  "outline-style",
  "outline-width",
  "outline-color",
  "outline-offset",
  "box-shadow",
  "transition-property",
  "transition-duration",
  "transition-timing-function",
  "scale",
];

/** States driven by the data attributes every engine's selectors also match. */
const STATES: Record<string, string[]> = {
  rest: [],
  hover: ["data-hover"],
  focus: ["data-focus"],
  focusVisible: ["data-focus-visible"],
  selected: ["data-selected"],
  selectedHover: ["data-selected", "data-hover"],
  disabled: ["data-disabled"],
  disabledHover: ["data-disabled", "data-hover"],
  pressed: ["data-pressed"],
  pressedDisabled: ["data-pressed", "data-disabled"],
};

/** Hylē parts built on buttons: they shrink while pressed. */
const PRESSABLE =
  /^(button|icon-button|dialog-close|drawer-(left|right)-close|clipboard-trigger|combobox-.*-trigger|dp-(prev|next|view-trigger|trigger|day))/;

/**
 * What Park's twin should look like in Hylē, or null to skip the property. Deliberate changes:
 * buttons shrink to 95% while pressed (and transition it); days outside the month are faded
 * (Park, on Ark, disables them; Kenos keeps them selectable).
 */
/**
 * Not compared: Kenos' input is a group of segments, Park's markup shows one week only, and
 * days outside the month are faded on purpose (see `expectedHyle`).
 */
const SKIP: Record<string, string[]> = {
  "dp-input": ["display", "align-items", "overflow-x"],
  // Same box, different parent: computed `min-width` reads `auto` only for flex items.
  // Hylē splits it: Kenos' element has the z-index, and the box fades in on mount.
  "dp-content": [
    "height",
    "min-width",
    "z-index",
    "animation-name",
    "animation-duration",
    "animation-timing-function",
  ],
  "dp-table": ["height"],
  "dp-day-outside": ["color", "border-top-color", "outline-color"],
};

/** The box is split like the date picker's: Kenos' element around it has the z-index. */
const LIST_CONTENT = /^(select|combobox)-.*-content$/;

/**
 * Hylē's menu: rows get a gap and a disabled look, the branch row is semibold and tinted while
 * open. The box fits its items (Park: `100% + 2rem`), sets the text color, and its list has the gap.
 */
const MENU_CHANGES: [key: RegExp, props: string[]][] = [
  [/-content$/, ["width", "height", "min-width", "column-gap", "row-gap", "color"]],
  [/-(item|group|group-label|trigger-item)$/, ["width", "height", "min-width", "color"]],
  [/-(item|trigger-item)$/, ["column-gap", "row-gap", "outline-style", "outline-width"]],
  [/-trigger-item$/, ["font-weight", "background-color"]],
];

/** Hylē's drawer: the panel sets the text color and slides back in place; a scroll area scrolls. */
const DRAWER_CHANGES: [key: RegExp, props: string[]][] = [
  [
    /^drawer-.*-content$/,
    [
      "transition-property",
      "transition-duration",
      "transition-timing-function",
      "outline-style",
      "outline-width",
    ],
  ],
  [/^drawer-.*-(content|header|footer|body)$/, ["color", "border-top-color", "outline-color"]],
  [/^drawer-.*-body$/, ["height", "width", "overflow-x", "border-top-width", "min-width"]],
];

function expectedHyle(key: string, prop: string, state: string, park: string): string | null {
  if (key.startsWith("menu-")) {
    if (MENU_CHANGES.some(([re, props]) => re.test(key) && props.includes(prop))) return null;
    if (state.startsWith("disabled") || state === "pressedDisabled")
      if (/^(cursor|background-color|svg color|border-top-color|outline-color)$/.test(prop))
        return null;
  }
  if (isDeliberate(key, prop, state) || SKIP[key]?.includes(prop)) return null;
  if (DRAWER_CHANGES.some(([re, props]) => re.test(key) && props.includes(prop))) return null;
  // Computed `min-width` reads `auto` only for flex items: the reference image is one.
  if (/^avatar-.*-image$/.test(key) && prop === "min-width") return null;
  if (/^avatar-.*-fallback$/.test(key) && prop === "border-top-color") return null;
  // Park leaves the picture square inside a round box.
  if (/^avatar-.*-image$/.test(key) && prop === "border-top-left-radius") return "9999px";
  if (prop === "z-index" && LIST_CONTENT.test(key)) return null;
  // Hylē's root contains the hidden native select; the reference's root also holds its list.
  if (prop === "height" && /^combobox-.*-root$/.test(key)) return null;
  if (/^select-.*-root$/.test(key) && (prop === "position" || prop === "height")) return null;
  // The date picker reference has other contents (one input, a short month name).
  if (prop === "width" && key.startsWith("dp-")) return null;
  if (!PRESSABLE.test(key) && !PRESSABLE_TWINS.test(key)) return park;
  if (prop === "transition-property") return `${park}, scale`;
  if (prop === "scale" && state === "pressed") return "0.95";
  return park;
}

/** Date picker parts, found by Kenos' markers inside the open comparison picker. */
const DAY = '[data-showcase="date-picker"] [data-kenos="date-picker-day"] > span';
const HYLE_TARGETS: [key: string, selector: string][] = [
  ["dp-label", '[data-showcase="date-picker"] [data-kenos="date-picker-label"]'],
  ["dp-input", '[data-showcase="date-picker"] [data-kenos="date-picker-input"]'],
  ["dp-trigger", '[data-showcase="date-picker"] [data-kenos="date-picker-trigger"]'],
  ["dp-content", '[data-showcase="date-picker"] [data-kenos="date-picker-content"] > div'],
  ["dp-view-control", '[data-showcase="date-picker"] [data-kenos="date-picker-view-control"]'],
  ["dp-prev", '[data-showcase="date-picker"] [data-kenos="date-picker-prev-trigger"]'],
  ["dp-view-trigger", '[data-showcase="date-picker"] [data-kenos="date-picker-view-trigger"]'],
  ["dp-next", '[data-showcase="date-picker"] [data-kenos="date-picker-next-trigger"]'],
  ["dp-table", '[data-showcase="date-picker"] [data-kenos="date-picker-grid"]'],
  ["dp-header", '[data-showcase="date-picker"] [data-kenos="date-picker-week-day"]'],
  ["dp-cell", '[data-showcase="date-picker"] [data-kenos="date-picker-day"]'],
  [
    "dp-day-plain",
    `${DAY}:not([data-selected], [data-in-range], [data-today], [data-outside-month])`,
  ],
  ["dp-day-today", `${DAY}[data-today]:not([data-selected], [data-in-range])`],
  ["dp-day-start", `${DAY}[data-selected]`],
  ["dp-day-middle", `${DAY}[data-in-range]:not([data-selected])`],
  ["dp-day-outside", `${DAY}[data-outside-month]:not([data-selected], [data-in-range])`],
];
/** Dialog parts, found by Ark's markers inside the open comparison dialog. */
for (const part of ["backdrop", "positioner", "content", "title", "description", "close-trigger"])
  HYLE_TARGETS.push([
    `dialog-${part}`,
    `[data-showcase="dialog"] [data-scope="dialog"][data-part="${part}"]`,
  ]);
/** Select parts, found by Kenos' markers inside each open comparison select. */
for (const id of [...SELECT_SIZES.map((size) => `outline-${size}`), "ghost-md"]) {
  const inside = `[data-showcase="select-${id}"]`;
  HYLE_TARGETS.push(
    [`select-${id}-root`, `${inside} > div`],
    [`select-${id}-label`, `${inside} [data-kenos="select-label"]`],
    [`select-${id}-trigger`, `${inside} [data-kenos="select-trigger"]`],
    [`select-${id}-content`, `${inside} [data-kenos="select-content"] > div`],
    [`select-${id}-group-label`, `${inside} [data-kenos="select-group-label"]`],
  );
  FRUITS.forEach(({ value }, index) => {
    const item = `${inside} [data-kenos="select-item"]:nth-of-type(${index + 1})`;
    HYLE_TARGETS.push(
      [`select-${id}-item-${value}`, item],
      [`select-${id}-indicator-${value}`, `${item} [data-kenos="select-item-indicator"]`],
    );
  });
}
/** Combobox parts, likewise. */
for (const size of COMBOBOX_SIZES) {
  const inside = `[data-showcase="combobox-${size}"]`;
  HYLE_TARGETS.push(
    [`combobox-${size}-root`, `${inside} > div`],
    [`combobox-${size}-label`, `${inside} [data-kenos="combobox-label"]`],
    [`combobox-${size}-control`, `${inside} div:has(> [data-kenos="combobox-input"])`],
    [`combobox-${size}-input`, `${inside} [data-kenos="combobox-input"]`],
    [`combobox-${size}-trigger`, `${inside} [data-kenos="combobox-trigger"]`],
    [`combobox-${size}-content`, `${inside} [data-kenos="combobox-content"] > div`],
    [`combobox-${size}-group-label`, `${inside} [data-kenos="combobox-list"] > div`],
  );
  FRUITS.forEach(({ value }, index) => {
    const item = `${inside} [data-kenos="combobox-item"]:nth-of-type(${index + 1})`;
    HYLE_TARGETS.push(
      [`combobox-${size}-item-${value}`, item],
      [`combobox-${size}-indicator-${value}`, `${item} [data-kenos="combobox-item-indicator"]`],
    );
  });
}
/** Drawer parts, likewise; header, body and footer are tagged by the showcase. */
for (const variant of DRAWER_VARIANTS)
  for (const part of [
    "backdrop",
    "positioner",
    "content",
    "header",
    "title",
    "description",
    "close-trigger",
    "body",
    "footer",
  ])
    HYLE_TARGETS.push([
      `drawer-${variant}-${part}`,
      `[data-showcase="drawer-${variant}"] [data-part="${part}"]`,
    ]);
/** Parts without a Park recipe, for the snapshot only. */
for (const part of ["root", "legend", "helper-text", "error-text"])
  HYLE_TARGETS.push([
    `fieldset-own-${part}`,
    `[data-showcase="fieldset"] [data-scope="fieldset"][data-part="${part}"]`,
  ]);
HYLE_TARGETS.push([
  "fieldset-own-legend-disabled",
  '[data-showcase="fieldset"] legend[data-disabled]',
]);
for (const part of ["root", "label", "control", "thumb", "marker-group", "marker"])
  HYLE_TARGETS.push([
    `angle-slider-own-${part}`,
    `[data-showcase="angle-slider"] [data-scope="angle-slider"][data-part="${part}"]`,
  ]);
// Ark gives the value no `data-part`.
HYLE_TARGETS.push([
  "angle-slider-own-value-text",
  '[data-showcase="angle-slider"] [data-part="control"] > :last-child',
]);
HYLE_TARGETS.push([
  "angle-slider-own-invalid",
  '[data-showcase="angle-slider"] [data-part="control"][data-invalid]',
]);
/** Menu parts, found by Ark's markers; the rest of Hylē's own slots go to the snapshot only. */
for (const size of MENU_SIZES) {
  const inside = `[data-showcase="menu-${size}"]`;
  const part = (name: string) => `${inside} [data-scope="menu"][data-part="${name}"]`;
  HYLE_TARGETS.push(
    [`menu-${size}-content`, part("content")],
    [`menu-${size}-item`, part("item")],
    [`menu-${size}-group`, part("item-group")],
    [`menu-${size}-group-label`, part("item-group-label")],
    [`menu-${size}-trigger-item`, `${inside} [aria-expanded="true"]`],
    [`menu-${size}-own-list`, `${inside} [data-scope="scroll-area"][data-part="content"]`],
    [`menu-${size}-own-danger`, `${inside} [data-danger]`],
    [`menu-${size}-own-separator`, part("separator")],
    [`menu-${size}-own-section`, `${inside} [aria-expanded="false"]`],
    [`menu-${size}-own-branch`, `${inside} [data-scope="collapsible"][data-part="root"]`],
    [`menu-${size}-own-branch-content`, `${inside} [data-branch]`],
    [`menu-${size}-own-branch-list`, `${inside} [data-branch] > div`],
  );
}
const MIRRORED_ATTRIBUTES = [
  "data-highlighted",
  "data-selected",
  "data-in-range",
  "data-today",
  "data-disabled",
  "data-outside-month",
];

/** Tag the Hylē twins, and give each Park day or item the same data attributes as its Hylē twin. */
function tagHyleTargets() {
  for (const [key, selector] of HYLE_TARGETS) {
    const hyle = document.querySelector(selector);
    const park = document.querySelector(`[data-engine="park"][data-compare="${key}"]`);
    if (!hyle || (!park && !key.includes("-own-"))) continue;
    hyle.setAttribute("data-engine", "hyle");
    hyle.setAttribute("data-compare", key);
    if (!park) continue;
    if (!/^(dp-day|(select|combobox)-.*-item)-/.test(key)) continue;
    for (const a of MIRRORED_ATTRIBUTES) {
      if (hyle.hasAttribute(a)) park.setAttribute(a, "");
      else park.removeAttribute(a);
    }
  }
}

/** Set state attributes; returns how to remove the ones that were not there before. */
function setStateAttributes(el: Element, attrs: string[]): (() => void)[] {
  return attrs
    .filter((a) => !el.hasAttribute(a))
    .map((a) => {
      el.setAttribute(a, "");
      return () => el.removeAttribute(a);
    });
}

function styleOf(el: Element): Record<string, string> {
  // Read end values, not the first frame of a running transition.
  for (const animation of el.getAnimations({ subtree: true }))
    if (animation.effect?.getComputedTiming().endTime !== Infinity) animation.finish();
  const own = getComputedStyle(el);
  const svg = el.querySelector("svg");
  const svgStyle = svg ? getComputedStyle(svg) : null;
  // Panda spells `background` out.
  const read = (p: string) =>
    own
      .getPropertyValue(p)
      .replace("background, background-color, background-image, background-position", "background");
  return {
    ...Object.fromEntries(PROPS.map((p) => [p, read(p)])),
    ...(svgStyle && {
      "svg width": svgStyle.width,
      "svg height": svgStyle.height,
      "svg color": svgStyle.color,
    }),
  };
}

/** Diff each Hylē button against its Park twin, in every state. Empty array = identical. */
function compareWithPark() {
  tagHyleTargets();
  const removeTwins = cloneParkTwins();
  const diffs: string[] = [];
  for (const park of document.querySelectorAll('[data-engine="park"][data-compare]')) {
    const key = park.getAttribute("data-compare");
    const hyle = document.querySelector(`[data-engine="hyle"][data-compare="${key}"]`);
    if (!hyle) {
      diffs.push(`${key}: missing Hylē twin`);
      continue;
    }
    for (const [state, attrs] of Object.entries(STATES)) {
      const undo = [park, hyle].flatMap((el) => setStateAttributes(el, attrs));
      const p = styleOf(park);
      const h = styleOf(hyle);
      for (const prop of Object.keys(p)) {
        const expected = expectedHyle(key ?? "", prop, state, p[prop] ?? "");
        if (expected !== null && expected !== h[prop])
          diffs.push(`${key} [${state}] ${prop}: expected=${expected} hyle=${h[prop]}`);
      }
      undo.forEach((fn) => fn());
    }
  }
  removeTwins();
  return diffs;
}

/** Computed styles of every Hylē button in every state, to diff one engine against the other. */
function snapshotHyle() {
  tagHyleTargets();
  tagParkParts();
  const out: Record<string, Record<string, string>> = {};
  for (const el of document.querySelectorAll('[data-engine="hyle"][data-compare]')) {
    for (const [state, attrs] of Object.entries(STATES)) {
      const undo = setStateAttributes(el, attrs);
      out[`${el.getAttribute("data-compare")} [${state}]`] = styleOf(el);
      undo.forEach((fn) => fn());
    }
  }
  return out;
}

Object.assign(window, { compareWithPark, snapshotHyle });
