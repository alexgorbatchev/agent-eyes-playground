import { readFile } from "node:fs/promises";

// The made-up shop as the real model saw it. demo/record.ts makes these files.
const demo = async (name) => readFile(new URL(`demo/${name}.json`, import.meta.url), "utf8");

const part = (name) => (text) => `src/client/components/${name}.tsx#${text}`;
const topBar = part("TopBar");
const pageView = part("PageView");
const elementBox = part("ElementBox");
const actionForm = part("ActionForm");
const tabs = part("ObservationTabs");
const table = part("ElementsTable");
const stats = part("StatsList");
const playground = (text) => `src/client/templates/Playground.tsx#${text}`;
const format = (text) => `src/client/format.ts#${text}`;

const testId = (id) => `[data-testid="${id}"]`;
const box = (index) => `${testId("ElementBox")}[data-index="${index}"]`;

const showTab = (name) => (page) => page.getByRole("tab", { name }).click();
const hoverBox = (index) => (page) => page.hover(box(index));
const highlightRow = async (page) => {
  await showTab("Elements")(page);
  await page.hover(`${testId("ElementsTable")} tbody tr:nth-child(14)`);
};

// How to photograph each entry of site/entries.js. `node refresh.mjs --help` lists the commands.
export default {
  url: process.env.GLOSSARY_URL ?? "http://127.0.0.1:47391",
  serve: ["env", "PORT=47391", "NODE_ENV=production", "bun", "src/server.ts"],
  root: new URL("..", import.meta.url),

  // Nothing here reaches the server's browser or the model. `?demo=NAME` picks the page the
  // playground shows, and without it nothing is open yet.
  async setup(page) {
    await page.route("**/api/state", async (route) => {
      const name = new URL(page.url()).searchParams.get("demo");
      await route.fulfill({
        contentType: "application/json",
        body: name ? await demo(name) : "null",
      });
    });
    // An action never answers, so the interface stays busy.
    await page.route("**/api/action", () => {});
  },

  shared: [
    "src/client/styles.css",
    "src/client/main.tsx",
    "bun.lock",
    ...["shop", "mobile", "blocked", "failed"].map((name) => `glossary/demo/${name}.json`),
  ],

  screens: {
    "Page open": {
      path: "/?demo=shop",
      parts: ["N01", "N02", "N03", "N04", "V02", "V04", "V05", "V06", "V07", "E01", "E02", "E03", "P01", "P04", "P05"],
    },
    "Elements tab, all nodes shown": {
      path: "/?demo=shop",
      prepare: async (page) => {
        await page.getByRole("checkbox", { name: "show all nodes" }).click();
        await highlightRow(page);
      },
      parts: ["V06", "V07", "E04", "E05", "E06", "P04", "P06", "P07"],
    },
    "Stats tab": { path: "/?demo=shop", prepare: showTab("Stats"), parts: ["P01", "P04", "P08"] },
    "No page open": { path: "/", parts: ["N01", "N02", "V01", "V04"] },
    "Stopped by the Commit Gate": { path: "/?demo=blocked", parts: ["V05", "E03", "P02"] },
    "Failed action": { path: "/?demo=failed", parts: ["V05", "P01", "P03"] },
    "Mobile page": {
      path: "/?demo=mobile",
      viewport: { width: 1280, height: 1000 },
      parts: ["N03", "V03", "V07"],
    },
    "Narrow window": {
      path: "/?demo=shop",
      viewport: { width: 1000, height: 1200 },
      parts: ["V09"],
    },
  },

  captures: {
    N01: {
      source: topBar("<header"),
      path: "/?demo=shop",
      target: testId("TopBar"),
      viewport: { width: 1110, height: 800 },
      spotlight: true,
      padding: 0,
    },
    N02: {
      source: [topBar('data-testid="TopBar--address"'), topBar("const handleSubmit")],
      path: "/?demo=shop",
      target: testId("TopBar--address"),
      spotlight: true,
    },
    N03: {
      source: topBar('data-testid="TopBar--viewport"'),
      path: "/?demo=shop",
      target: testId("TopBar--viewport"),
      spotlight: true,
    },
    N04: {
      source: topBar('data-testid="TopBar--scroll"'),
      path: "/?demo=shop",
      target: testId("TopBar--scroll"),
      spotlight: true,
    },

    V01: {
      source: pageView("<EmptyTitle>"),
      target: testId("PageView--viewport"),
      spotlight: true,
      viewport: { width: 1280, height: 511 },
    },
    V02: {
      source: pageView('data-testid="PageView--viewport"'),
      path: "/?demo=shop",
      target: testId("PageView--viewport"),
      spotlight: true,
    },
    V03: {
      source: [pageView('data-testid="PageView--viewport"'), playground("const isMobile")],
      path: "/?demo=mobile",
      target: testId("PageView--viewport"),
      spotlight: true,
      viewport: { width: 1600, height: 1000 },
    },
    V04: {
      source: pageView('data-testid="PageView--scene"'),
      path: "/?demo=shop",
      target: testId("PageView--scene"),
      spotlight: true,
    },
    V05: {
      source: [pageView("function readStatus"), format("function describeOutcome")],
      path: "/?demo=shop",
      target: testId("PageView--status"),
      spotlight: true,
    },
    V06: {
      source: pageView('data-testid="PageView--show-all"'),
      path: "/?demo=shop",
      target: testId("PageView--show-all"),
      spotlight: true,
    },
    V07: {
      source: [pageView('data-testid="PageView--readout"'), format("function describeNode")],
      path: "/?demo=shop",
      target: testId("PageView--readout"),
      spotlight: true,
      prepare: hoverBox(21),
    },
    V08: {
      source: [pageView('data-testid="PageView--busy"'), playground("const act = ")],
      path: "/?demo=shop",
      target: testId("PageView--viewport"),
      seconds: 1.6,
      prepare: (page) => page.click("[aria-label=Reload]"),
      frame: (page, t) =>
        page.evaluate((ms) => {
          for (const animation of document.getAnimations()) {
            animation.pause();
            animation.currentTime = ms;
          }
        }, t * 1600),
    },
    V09: {
      source: playground("<main"),
      path: "/?demo=shop",
      target: "body",
      viewport: { width: 1000, height: 1200 },
      padding: 0,
    },

    E01: {
      source: [elementBox("function readKindClasses"), playground("const activate")],
      path: "/?demo=shop",
      target: box(2),
      spotlight: true,
      viewport: { width: 1800, height: 1100 },
    },
    E02: {
      source: [elementBox("function readKindClasses"), playground("const activate")],
      path: "/?demo=shop",
      target: box(10),
      spotlight: true,
      viewport: { width: 1800, height: 1100 },
    },
    E03: {
      source: elementBox("function readKindClasses"),
      path: "/?demo=shop",
      target: box(21),
      spotlight: true,
      viewport: { width: 1800, height: 1100 },
    },
    E04: {
      source: [elementBox("function readKindClasses"), pageView("node.interactive || isShowingAll")],
      path: "/?demo=shop",
      target: box(17),
      spotlight: true,
      viewport: { width: 1800, height: 1100 },
      prepare: (page) => page.getByRole("checkbox", { name: "show all nodes" }).click(),
    },
    E05: {
      source: [elementBox("data-highlighted:z-2"), playground("const highlight")],
      path: "/?demo=shop",
      target: box(13),
      // No spotlight: its outline would cut through the handle tag, which always sits on this box.
      viewport: { width: 1800, height: 1100 },
      prepare: highlightRow,
    },
    E06: {
      source: elementBox('data-testid="ElementBox--handle"'),
      path: "/?demo=shop",
      target: `${testId("ElementBox")}:is(:hover, [data-highlighted]) ${testId("ElementBox--handle")}`,
      spotlight: true,
      viewport: { width: 1800, height: 1100 },
      prepare: hoverBox(21),
    },

    P01: {
      source: [actionForm("<form"), playground("const run = ")],
      path: "/?demo=shop",
      target: testId("ActionForm"),
      spotlight: true,
      prepare: async (page) => {
        await page.fill('[placeholder="@id"]', "@8");
        await page.fill('[placeholder="text to type"]', "Rosa Lindqvist");
        await page.evaluate(() => document.activeElement.blur());
      },
    },
    P02: {
      source: [playground('data-testid="Playground--notice"'), format("function readNotice")],
      path: "/?demo=blocked",
      target: testId("Playground--notice"),
      spotlight: true,
    },
    P03: {
      source: [playground('data-testid="Playground--notice"'), format("function readNotice")],
      path: "/?demo=failed",
      target: testId("Playground--notice"),
      spotlight: true,
    },
    P04: {
      source: tabs("<TabsList"),
      path: "/?demo=shop",
      target: testId("ObservationTabs--list"),
      spotlight: true,
    },
    P05: {
      source: tabs('data-testid="ObservationTabs--text"'),
      path: "/?demo=shop",
      target: testId("ObservationTabs--text"),
      spotlight: true,
      viewport: { width: 1280, height: 560 },
    },
    P06: {
      source: table("function ElementsTable"),
      path: "/?demo=shop",
      target: testId("ElementsTable"),
      spotlight: true,
      prepare: async (page) => {
        await showTab("Elements")(page);
        await page.fill("[type=search]", "top_bar");
        await page.evaluate(() => document.activeElement.blur());
      },
    },
    P07: {
      source: [tabs('data-testid="ObservationTabs--filter"'), tabs("function matchesFilter")],
      path: "/?demo=shop",
      target: testId("ObservationTabs--filter"),
      spotlight: true,
      prepare: async (page) => {
        await showTab("Elements")(page);
        await page.fill("[type=search]", "input");
        await page.evaluate(() => document.activeElement.blur());
      },
    },
    P08: {
      source: stats("function readStats"),
      path: "/?demo=shop",
      target: testId("StatsList"),
      spotlight: true,
      viewport: { width: 1280, height: 560 },
      prepare: showTab("Stats"),
    },
  },
};
