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
      [
        "Height",
        "One row in a wide window; it could be slimmer, or two rows with the address on its own.",
      ],
      [
        "Tagline",
        "“local web perception” stands beside the name now; it could go, to give the address more room.",
      ],
    ],
    keywords: "header toolbar navbar brand title",
  },
  {
    code: "N02",
    name: "Address bar",
    description:
      "The back and reload buttons, the field for the page's address and the blue Go button. Enter in the field works like Go, and the field follows the page when a click leads elsewhere.",
    adjustments: [
      [
        "Width",
        "It takes all the room the other controls leave; it could stop at a comfortable reading width.",
      ],
      ["Buttons", "Back and reload only; it could also offer forward."],
    ],
    keywords: "url input navigation back reload refresh go omnibox",
  },
  {
    code: "N03",
    name: "Viewport switch",
    description:
      "The Desktop and Mobile buttons joined into one control. The chosen size is filled in blue, and switching lays the open page out again at that size.",
    adjustments: [
      ["Sizes", "Two fixed sizes now; it could offer a tablet, or free width and height."],
    ],
    keywords: "segmented control device toggle phone desktop responsive",
  },
  {
    code: "N04",
    name: "Scroll buttons",
    description:
      "The two arrows at the right end of the top bar. They scroll the open page up or down, not the playground itself.",
    adjustments: [
      ["Reach", "Up and down only; it could also jump to the top and bottom."],
      ["Place", "In the top bar now; they could sit at the edge of the page view they scroll."],
    ],
    keywords: "arrows page up page down",
  },
  {
    code: "V01",
    name: "Empty page view",
    description:
      "The blank frame before any page is open. The scene badge reads “no page” and the status line asks for an address.",
    adjustments: [
      [
        "Guidance",
        "The frame itself is blank and the hint is in the status line; it could hold example addresses to click.",
      ],
      ["Size", "A low strip now; it could already have the shape of a page."],
    ],
    keywords: "blank start initial placeholder no page welcome",
  },
  {
    code: "V02",
    name: "Page view",
    description:
      "The framed live screenshot of the open page, with a colored box over every element that can be used.",
    adjustments: [
      [
        "Size",
        "It fills the column up to a largest width; it could also shrink to fit the window's height, without scrolling.",
      ],
      [
        "Boxes",
        "Drawn over the page all the time; they could appear only while the pointer is over it.",
      ],
    ],
    keywords: "screenshot stage canvas preview browser viewport live page",
  },
  {
    code: "V03",
    name: "Mobile page view",
    description:
      "The page view while the viewport switch is on Mobile: a tall, narrow screenshot centered in the empty space.",
    adjustments: [
      [
        "Size",
        "Never wider than a real phone; it could shrink until the whole screen fits the window.",
      ],
      ["Place", "Centered now; it could stand at the left, with the element readout beside it."],
    ],
    keywords: "phone narrow portrait responsive small",
  },
  {
    code: "V04",
    name: "Scene badge",
    description:
      "The small pill above the page view. It names the kind of page the model thinks this is and how sure it is.",
    adjustments: [
      ["Certainty", "Always a percentage; it could show only when the model is unsure."],
      ["Name", "The model's raw label now; it could be plain words such as “Checkout”."],
    ],
    keywords: "pill chip scene type classification confidence",
  },
  {
    code: "V05",
    name: "Status line",
    description:
      "The grey sentence beside the scene badge. It reports the last action, whether it worked, whether the page changed and how long it took. While an action runs, it shows only the action's name.",
    adjustments: [
      ["Failures", "The same grey as a success; a failure could stand out."],
      ["Timings", "Total and model time on every action; they could move to the stats list."],
    ],
    keywords: "result timing message last action feedback",
  },
  {
    code: "V06",
    name: "Show all nodes",
    description:
      "The checkbox at the right, above the page view. It adds passive boxes for elements that cannot be used, such as headings and prices.",
    adjustments: [
      ["Starting state", "Off whenever the playground opens; it could remember the last choice."],
      ["Choices", "All or only usable elements; it could filter by kind, such as fields or links."],
    ],
    keywords: "toggle checkbox passive elements filter",
  },
  {
    code: "V07",
    name: "Element readout",
    description:
      "The monospaced lines below the page view that describe the element under the pointer: its role, region, predicted click effect and label. Without one, they show a short hint.",
    adjustments: [
      ["Place", "Below the page view now; it could follow the pointer."],
      ["Layout", "One run of facts separated by dots; it could be a small table."],
    ],
    keywords: "hover card tooltip details inspector caption",
  },
  {
    code: "V08",
    name: "Busy veil",
    description:
      "The pale layer and spinning ring over the page view while an action runs. It covers the boxes until the new screenshot arrives.",
    adjustments: [
      [
        "Cover",
        "It pales the whole page view; it could leave the page clear and show only the ring.",
      ],
      [
        "Progress",
        "The ring only turns; it could name the step, such as loading or reading the page.",
      ],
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
      ["Order", "The page view comes first and the side panel below; the panel could come first."],
      [
        "Switching point",
        "It starts well above tablet width; the two columns could last longer with a narrower panel.",
      ],
    ],
    keywords: "responsive narrow tablet small window mobile layout",
  },
  {
    code: "E01",
    name: "Click box",
    description:
      "A blue box over an element that can be clicked, such as a link or button. Clicking it clicks the element in the real page.",
    adjustments: [
      ["Outline", "Always drawn; it could appear only near the pointer on a crowded page."],
      ["Fill", "A faint tint now; it could be an outline alone, so the page stays readable."],
    ],
    keywords: "interactive bounding box link button blue overlay",
  },
  {
    code: "E02",
    name: "Field box",
    description:
      "A green box over a field that takes text. Clicking it fills in the target of the action form and moves the cursor to its text field.",
    adjustments: [
      [
        "Click",
        "It only fills in the action form's target; it could let you type right in the box.",
      ],
      ["Fill", "A faint tint now; it could be an outline alone."],
    ],
    keywords: "editable input green overlay form",
  },
  {
    code: "E03",
    name: "Commit box",
    description:
      "A red box over an element the model expects to have a lasting effect, such as paying. Clicking it brings up the Commit Gate alert when the gate stops the action.",
    adjustments: [
      ["Marking", "Only the color sets it apart; it could also carry a warning sign."],
      ["Click", "The click is tried at once and the gate answers; it could ask first."],
    ],
    keywords: "danger irreversible payment red overlay commit gate",
  },
  {
    code: "E04",
    name: "Passive box",
    description:
      "A dashed grey box over an element that is only read, such as a price or heading. It appears while “show all nodes” is ticked.",
    adjustments: [
      ["Pointer", "It highlights like any other box; it could stay still, since it can't be used."],
      ["Outline", "Dashed all around; it could be a line under the text."],
    ],
    keywords: "static non-interactive dashed grey text overlay",
  },
  {
    code: "E05",
    name: "Highlighted box",
    description:
      "The thicker, more strongly tinted box of the element under the pointer. Pointing at a row of the elements table highlights its box in the same way.",
    adjustments: [
      ["Fill", "Always blue, whatever the box's own color; it could keep green or red."],
      [
        "Match in the table",
        "Pointing at a row marks the box, but not the other way round; it could work both ways.",
      ],
    ],
    keywords: "hover focus selected active linked row",
  },
  {
    code: "E06",
    name: "Handle tag",
    description:
      "The small label on top of a highlighted box, with the element's @number and role. The number is what the action form accepts as a target.",
    adjustments: [
      ["Contents", "Number and role now; it could be the number alone."],
      ["Showing", "Only while highlighted; it could stay on every box."],
    ],
    keywords: "id badge label number at sign role",
  },
  {
    code: "P01",
    name: "Action form",
    description:
      "The row at the top of the side panel: a target such as @8, the text to type, and the Type, Type + Enter and Click buttons.",
    adjustments: [
      ["Main button", "All three look alike; Type could stand out when the target is a field."],
      ["Target", "A typed number now; it could be a list of the page's elements."],
    ],
    keywords: "type submit click target controls command",
  },
  {
    code: "P02",
    name: "Commit Gate alert",
    description:
      "The red message under the action form after the gate stopped an action that looked irreversible. It names the element and the model's verdict.",
    adjustments: [
      ["Length", "The whole explanation at once; it could show one line and unfold the verdict."],
      ["Next step", "It only reports; it could offer to approve the action."],
    ],
    keywords: "blocked warning payment approval safety banner",
  },
  {
    code: "P03",
    name: "Error alert",
    description:
      "The same red message when an action fails, for example because no element has the given number. It stays until the next action succeeds.",
    adjustments: [
      ["Distinction", "It looks just like the Commit Gate alert; it could have a look of its own."],
      [
        "Wording",
        "The raw technical message now; it could be a plain sentence with the details below.",
      ],
    ],
    keywords: "failure problem not found banner message",
  },
  {
    code: "P04",
    name: "Panel tabs",
    description:
      "The Cyclade-1D, Elements and Stats tabs under the action form. The open tab is filled in blue.",
    adjustments: [
      ["Style", "Filled buttons now; it could be a line under the open tab."],
      ["First tab", "Cyclade-1D opens each time; it could be the tab used last."],
    ],
    keywords: "switcher views navigation sections",
  },
  {
    code: "P05",
    name: "Cyclade-1D text",
    description:
      "The page as compact text, the way an agent receives it instead of a screenshot. Usable elements appear in brackets with their @number.",
    adjustments: [
      ["Emphasis", "Plain text of one color; numbers and commit marks could stand out."],
      ["Link to the page", "Not connected now; pointing at a number could highlight its box."],
    ],
    keywords: "projection transcript monospace output agent view text1d",
  },
  {
    code: "P06",
    name: "Elements table",
    description:
      "One row for each visible element, with its number, label, role with confidence, region and click effect. Clicking a row acts like clicking its box.",
    adjustments: [
      ["Order", "As the elements come on the page; it could sort by any column."],
      [
        "Row height",
        "Long labels wrap onto a second line; they could be cut off to keep rows even.",
      ],
    ],
    keywords: "nodes list rows grid inspector",
  },
  {
    code: "P07",
    name: "Element filter",
    description:
      "The search field above the elements table. It keeps only the rows whose number, label, role, region or effect contains the text.",
    adjustments: [
      ["Count", "It doesn't say how many rows remain; it could."],
      ["Reach", "It narrows only the table; it could hide the other boxes on the page as well."],
    ],
    keywords: "search find query narrow",
  },
  {
    code: "P08",
    name: "Stats list",
    description:
      "Pairs of names and values about the last observation: address, element counts, sizes, compression and timings.",
    adjustments: [
      ["Grouping", "One long list; it could be split into page, size and time."],
      ["Comparison", "Only the latest action; it could show the change since the one before."],
    ],
    keywords: "metrics numbers performance compression tokens inference",
  },
];
