/**
 * Park twins made from Hylē's own markup. A component inside `<div data-park="tabs">` is cloned and
 * each part (Ark's `data-part`) gets Park's recipe classes instead of Hylē's, so both have the same
 * structure, states and contents. `data-park-variants` lists the variant classes (`size_md`), and
 * `data-park-also` maps parts to the classes of another recipe Park composes there.
 */
const camel = (part: string) => part.replace(/-(\w)/g, (_, c: string) => c.toUpperCase());

const holders = () => document.querySelectorAll<HTMLElement>("[data-park]");

/** Marks every part for the comparison; each kind of part is numbered inside its holder. */
export function tagParkParts() {
  holders().forEach((holder, index) => {
    const count: Record<string, number> = {};
    holder.querySelectorAll("[data-part]").forEach((el) => {
      const part = el.getAttribute("data-part") ?? "";
      count[part] = (count[part] ?? 0) + 1;
      el.setAttribute("data-engine", "hyle");
      el.setAttribute(
        "data-compare",
        `${holder.dataset.park}/${part}/${count[part]}/${index} ${holder.dataset.parkVariants ?? ""}`,
      );
    });
  });
}

const BOX = ["width", "height", "min-width"];
const TEXT = ["font-size", "font-weight", "line-height"];
const PADDING = ["padding-left", "padding-right", "padding-top", "padding-bottom"];
const COLOR = ["color", "border-top-color", "outline-color", "svg color"];
const OUTLINE = ["outline-style", "outline-width", "outline-color", "outline-offset"];
const SVG = ["svg width", "svg height", "svg color"];

/**
 * What Hylē changes on purpose, by `recipe/part`: soft lines where Park leaves the color to the
 * page, focus rings and disabled looks it lacks, and the sizes that follow from those.
 */
const CHANGES: [part: RegExp, props: string[], state?: RegExp][] = [
  // Focus rings and disabled looks.
  [
    /^(switchRecipe\/control|tabs\/trigger|accordion\/item-trigger|treeView\/(item|branch-control)|slider\/thumb|segmentGroup\/item|colorPicker\/(area|channel-slider)-thumb)\//,
    [...OUTLINE, "border-top-left-radius"],
    /^focusVisible$/,
  ],
  [/^radioGroup\/item-control\//, ["box-shadow"], /^focusVisible$/],
  [/^radioGroup\/item-control\//, ["background-color"], /^disabledHover$/],
  [/^(checkbox|switchRecipe)\/label\//, COLOR, /isabled/],
  [/^(checkbox|switchRecipe|numberInput|tagsInput|fileUpload|slider|treeView)\//, ["cursor"]],
  // Soft lines, and text that does not take the page's color.
  [
    /^(alert\/root|tabs\/list|accordion\/(root|item)|table\/(root|row|footer)|segmentGroup\/root|fileUpload\/(dropzone|item)|popover\/arrow-tip)\//,
    ["border-top-color"],
  ],
  // Labels Park leaves unstyled, and what they push.
  [/^(radioGroup|treeView)\/label\//, [...TEXT, "height"]],
  [/^(radioGroup|treeView|slider|tabs|tagsInput|pagination)\/root\//, ["height"]],
  [/^slider\/(label|value-text)\//, ["display", ...BOX, ...TEXT]],
  // Parts Park sizes in compound variants its CSS leaves out.
  [/^tabs\/(list|trigger|content|indicator)\//, [...BOX, ...PADDING, ...TEXT]],
  // Icons get a size; the close button sits in the corner; layers get a z-index.
  [/^(accordion|tagsInput)\//, SVG],
  [/^accordion\/item-indicator\//, BOX],
  // The padding is on an element inside, so that the height does not jump.
  [
    /^accordion\/item-content\//,
    [
      ...BOX,
      ...PADDING,
      "transition-property",
      "transition-duration",
      "transition-timing-function",
    ],
  ],
  [/^accordion\/(root|item)\//, ["height"]],
  [/^fileUpload\//, ["svg color"]],
  [/^fileUpload\/item-preview\//, COLOR],
  [/^popover\/(positioner|content)\//, ["height", "width", "padding-right"]],
  [/^popover\/close-trigger\//, ["position", ...BOX]],
  [/^tooltip\/content\//, ["z-index"]],
  // The delete button is small, and the field fills the row.
  [/^tagsInput\/item-delete-trigger\//, [...BOX, ...COLOR, ...SVG, "border-top-left-radius"]],
  [/^tagsInput\/(control|item|item-preview|input)\//, [...BOX, "flex-grow", "flex-basis"]],
  // Branches open and close smoothly.
  [
    /^treeView\/branch-content\//,
    ["overflow-x", "animation-name", "animation-duration", "animation-timing-function"],
  ],
  // Pages wrap instead of shrinking.
  [/^pagination\/item\//, ["width"]],
  // Pages are never disabled, and the engines order selected and disabled differently.
  [/^pagination\/item\//, ["background-color", "border-top-color"], /isabled/],
  // The popover lays its parts out in rows, with small fields.
  [/^colorPicker\//, ["display", ...BOX, "column-gap", "row-gap", "cursor"]],
  [/^colorPicker\/channel-input\//, [...PADDING, ...TEXT]],
  [/^colorPicker\/swatch-trigger\//, ["border-top-left-radius"]],
  // A selected row stays so under the pointer.
  [/^table\/row\//, ["background-color"], /over$/],
];

/** Parts built on Hylē's buttons, which shrink while pressed. */
export const PRESSABLE_TWINS =
  /^(popover\/close-trigger|pagination\/(item|prev-trigger|next-trigger)|fileUpload\/(trigger|item-delete-trigger)|colorPicker\/(trigger|eye-dropper-trigger))\//;

export const isDeliberate = (key: string, prop: string, state: string) =>
  CHANGES.some(
    ([part, props, when]) => part.test(key) && props.includes(prop) && (when?.test(state) ?? true),
  );

/** Adds the twins after their originals; returns how to remove them. */
export function cloneParkTwins(): () => void {
  tagParkParts();
  const twins = [...holders()].map((holder) => {
    const twin = holder.cloneNode(true) as HTMLElement;
    const recipe = holder.dataset.park ?? "";
    const variants = (holder.dataset.parkVariants ?? "").split(" ").filter(Boolean);
    const also: Record<string, string> = JSON.parse(holder.dataset.parkAlso ?? "{}");
    twin.removeAttribute("data-park");
    twin.querySelectorAll("*").forEach((el) => {
      // A radio with the same name would uncheck the original.
      el.removeAttribute("name");
      el.removeAttribute("id");
      const part = el.getAttribute("data-part");
      if (!part) {
        if (el instanceof HTMLElement) el.removeAttribute("class");
        return;
      }
      const slot = part === "self" ? recipe : `${recipe}__${camel(part)}`;
      const own = part === "self" ? [] : variants.map((variant) => `${slot}--${variant}`);
      el.setAttribute("class", [slot, ...own, also[part] ?? ""].join(" ").trim());
      el.setAttribute("data-engine", "park");
    });
    holder.after(twin);
    return twin;
  });
  return () => twins.forEach((twin) => twin.remove());
}
