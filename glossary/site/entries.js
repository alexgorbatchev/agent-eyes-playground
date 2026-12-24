// Codes are permanent. Requests, links and media files all refer to them.
export const title = "Cyclade-1 Playground Glossary";
export const intro =
  "Use a name or code to ask for changes, like “Make P01 denser.” Each example lists what you can adjust.";
export const app = {
  name: "Cyclade-1 Playground",
  // devhost serves the glossary at the playground's own address with "-glossary" added.
  href: globalThis.location?.origin.replace("-glossary", "") ?? "/",
};

// The part of the interface each example shows, in CSS pixels.
export const size = { width: 480, height: 288 };

// The first letter of each code selects its group.
export const groups = { N: "Top bar", V: "Page view", E: "Element boxes", P: "Side panel" };

// Codes of removed entries. Never give one to something else.
export const retired = [];

export const entries = [
  {
    code: "N01",
    name: "Top bar",
    description:
      "The strip across the top with the product name, the address bar, the viewport switch and the scroll buttons. It is always visible and wraps onto more lines in a narrow window.",
    adjustments: [
      ["Spacing", "The gaps between the three clusters and the height of the strip."],
      ["Product name", "Its size, weight and the grey tagline beside it."],
    ],
    keywords: "header toolbar navbar brand title",
  },
  {
    code: "N02",
    name: "Address bar",
    description:
      "The back and reload buttons, the field for the page's address and the blue Go button. Enter in the field works like Go, and the field follows the page when a click leads elsewhere.",
    adjustments: [
      ["Field width", "How much of the top bar the address takes."],
      ["Button set", "Which navigation buttons stand beside the field, and their order."],
    ],
    keywords: "url input navigation back reload refresh go omnibox",
  },
  {
    code: "N03",
    name: "Viewport switch",
    description:
      "The Desktop and Mobile buttons joined into one control. The chosen size is filled in blue, and switching lays the open page out again at that size.",
    adjustments: [
      ["Sizes", "Which window sizes are offered and what they are called."],
      ["Active color", "The fill that marks the chosen size."],
    ],
    keywords: "segmented control device toggle phone desktop responsive",
  },
  {
    code: "N04",
    name: "Scroll buttons",
    description:
      "The two arrows at the right end of the top bar. They scroll the open page up or down, not the playground itself.",
    adjustments: [
      ["Symbols", "The arrows, or words in their place."],
      ["Position", "Whether they stay in the top bar or move next to the page."],
    ],
    keywords: "arrows page up page down",
  },
  {
    code: "V01",
    name: "Empty page view",
    description:
      "The blank frame before any page is open. The scene badge reads “no page” and the status line asks for an address.",
    adjustments: [
      ["Message", "What the empty state says and where it says it."],
      ["Frame height", "How much room the blank frame takes."],
    ],
    keywords: "blank start initial placeholder no page welcome",
  },
  {
    code: "V02",
    name: "Page view",
    description:
      "The framed live screenshot of the open page, with a colored box over every element the model found.",
    adjustments: [
      ["Largest width", "How big the screenshot may grow on a wide screen."],
      ["Frame", "The border and rounded corners around the screenshot."],
    ],
    keywords: "screenshot stage canvas preview browser viewport live page",
  },
  {
    code: "V03",
    name: "Mobile page view",
    description:
      "The page view while the viewport switch is on Mobile: a tall, narrow screenshot centered in the empty space.",
    adjustments: [
      ["Width", "How large the phone-sized page is drawn."],
      ["Alignment", "Whether it stays centered or moves to one side."],
    ],
    keywords: "phone narrow portrait responsive small",
  },
  {
    code: "V04",
    name: "Scene badge",
    description:
      "The small pill above the page view. It names the kind of page the model thinks this is and how sure it is.",
    adjustments: [
      ["Wording", "The model's raw label, or a friendlier name."],
      ["Confidence", "Whether the percentage shows, and when."],
    ],
    keywords: "pill chip scene type classification confidence",
  },
  {
    code: "V05",
    name: "Status line",
    description:
      "The grey sentence beside the scene badge. It reports the last action, whether it worked, whether the page changed and how long it took. While an action runs, it shows only the action's name.",
    adjustments: [
      ["Contents", "Which facts are listed, and their order."],
      ["Emphasis", "How strongly a failure stands out from a success."],
    ],
    keywords: "result timing message last action feedback",
  },
  {
    code: "V06",
    name: "Show all nodes",
    description:
      "The checkbox at the right, above the page view. It adds passive boxes for elements that cannot be used, such as headings and prices.",
    adjustments: [
      ["Starting state", "Whether it is ticked when the playground opens."],
      ["Label", "What the option is called."],
    ],
    keywords: "toggle checkbox passive elements filter",
  },
  {
    code: "V07",
    name: "Element readout",
    description:
      "The monospaced lines below the page view that describe the element under the pointer: its role, region, predicted click effect and label. Without one, they show a short hint.",
    adjustments: [
      ["Position", "Below the page view, or beside the pointer."],
      ["Detail", "Which predictions are listed, and how certain each must be."],
    ],
    keywords: "hover card tooltip details inspector caption",
  },
  {
    code: "V08",
    name: "Busy veil",
    description:
      "The pale layer and spinning ring over the page view while an action runs. It covers the boxes until the new screenshot arrives.",
    adjustments: [
      ["Strength", "How much of the old page shows through."],
      ["Speed", "How fast the ring turns."],
    ],
    keywords: "loading spinner overlay progress waiting",
    clip: true,
  },
  {
    code: "V09",
    name: "Stacked layout",
    description:
      "The arrangement in a window up to 1100 pixels wide. The side panel moves below the page view, and the top bar wraps when it runs out of room.",
    adjustments: [
      ["Breakpoint", "The window width at which the side panel moves below."],
      ["Panel height", "How much room the side panel gets when it is below."],
    ],
    keywords: "responsive narrow tablet small window mobile layout",
  },
  {
    code: "E01",
    name: "Click box",
    description:
      "A blue box over an element that can be clicked, such as a link or button. Clicking it clicks the element in the real page.",
    adjustments: [
      ["Tint", "How strongly the inside is colored."],
      ["Outline", "The thickness and roundness of the border."],
    ],
    keywords: "interactive bounding box link button blue overlay",
  },
  {
    code: "E02",
    name: "Field box",
    description:
      "A green box over a field that takes text. Clicking it fills in the target of the action form and moves the cursor to its text field.",
    adjustments: [
      ["Color", "The green that sets fields apart from click boxes."],
      ["Tint", "How strongly the inside is colored."],
    ],
    keywords: "editable input green overlay form",
  },
  {
    code: "E03",
    name: "Commit box",
    description:
      "A red box over an element the model expects to have a lasting effect, such as paying. Clicking it brings up the Commit Gate alert when the gate stops the action.",
    adjustments: [
      ["Color", "The red that marks a lasting effect."],
      ["Warning mark", "An extra sign, such as an icon, besides the color."],
    ],
    keywords: "danger irreversible payment red overlay commit gate",
  },
  {
    code: "E04",
    name: "Passive box",
    description:
      "A dashed grey box over an element that is only read, such as a price or heading. It appears while “show all nodes” is ticked.",
    adjustments: [
      ["Dash and color", "How far these boxes recede behind the others."],
      ["Pointer response", "Whether they react to the pointer at all."],
    ],
    keywords: "static non-interactive dashed grey text overlay",
  },
  {
    code: "E05",
    name: "Highlighted box",
    description:
      "The thicker, more strongly tinted box of the element under the pointer. Pointing at a row of the elements table highlights its box in the same way.",
    adjustments: [
      ["Tint", "How strongly the box fills in."],
      ["Border", "How much thicker the outline becomes."],
    ],
    keywords: "hover focus selected active linked row",
  },
  {
    code: "E06",
    name: "Handle tag",
    description:
      "The small label on top of a highlighted box, with the element's @number and role. The number is what the action form accepts as a target.",
    adjustments: [
      ["Contents", "The number alone, or the number and role."],
      ["Visibility", "Only while highlighted, or on every box."],
    ],
    keywords: "id badge label number at sign role",
  },
  {
    code: "P01",
    name: "Action form",
    description:
      "The row at the top of the side panel: a target such as @8, the text to type, and the Type, Type + Enter and Click buttons.",
    adjustments: [
      ["Field widths", "How the row is shared between target, text and buttons."],
      ["Main button", "Which of the three actions stands out."],
    ],
    keywords: "type submit click target controls command",
  },
  {
    code: "P02",
    name: "Commit Gate alert",
    description:
      "The red message under the action form after the gate stopped an action that looked irreversible. It names the element and the model's verdict.",
    adjustments: [
      ["Length", "How much of the explanation shows at first."],
      ["Next step", "What the message offers to do about it."],
    ],
    keywords: "blocked warning payment approval safety banner",
  },
  {
    code: "P03",
    name: "Error alert",
    description:
      "The same red message when an action fails, for example because no element has the given number. It stays until the next action succeeds.",
    adjustments: [
      ["Wording", "The technical message, or a plainer sentence."],
      ["Color", "Whether errors look different from the Commit Gate alert."],
    ],
    keywords: "failure problem not found banner message",
  },
  {
    code: "P04",
    name: "Panel tabs",
    description:
      "The Cyclade-1D, Elements and Stats tabs under the action form. The open tab is filled in blue.",
    adjustments: [
      ["Order", "Which tab comes first and opens at the start."],
      ["Style", "Filled buttons, or a line under the open tab."],
    ],
    keywords: "switcher views navigation sections",
  },
  {
    code: "P05",
    name: "Cyclade-1D text",
    description:
      "The page as compact text, the way an agent receives it instead of a screenshot. Usable elements appear in brackets with their @number.",
    adjustments: [
      ["Text size", "How much fits without scrolling."],
      ["Coloring", "Whether headings, numbers and commit marks get colors."],
    ],
    keywords: "projection transcript monospace output agent view text1d",
  },
  {
    code: "P06",
    name: "Elements table",
    description:
      "One row for each visible element, with its number, label, role with confidence, region and click effect. Clicking a row acts like clicking its box.",
    adjustments: [
      ["Columns", "Which predictions get a column, and their order."],
      ["Row height", "How closely the rows are packed."],
    ],
    keywords: "nodes list rows grid inspector",
  },
  {
    code: "P07",
    name: "Element filter",
    description:
      "The search field above the elements table. It keeps only the rows whose number, label, role, region or effect contains the text.",
    adjustments: [
      ["Placement", "Above the table, or beside the tabs."],
      ["Match count", "Whether it says how many rows remain."],
    ],
    keywords: "search find query narrow",
  },
  {
    code: "P08",
    name: "Stats list",
    description:
      "Pairs of names and values about the last observation: address, element counts, sizes, compression and timings.",
    adjustments: [
      ["Grouping", "One list, or separate blocks for page, size and time."],
      ["Highlights", "Which figures stand out from the rest."],
    ],
    keywords: "metrics numbers performance compression tokens inference",
  },
];

export function matches(entry, query, group = "") {
  if (!entry.code.startsWith(group)) return false;
  const { code, name, description, adjustments, keywords = "" } = entry;
  const text = normalize(
    [code, groups[code[0]], name, description, ...adjustments.flat(), keywords].join(" "),
  );
  return normalize(query)
    .split(/\s+/)
    .every((word) => text.includes(word));
}

function normalize(text) {
  return text.toLowerCase().replaceAll(/[#-]/g, " ").trim();
}
