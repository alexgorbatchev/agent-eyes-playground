import { readFile } from "node:fs/promises";

// The made-up shop as the real model saw it. demo/record.ts makes these files.
const demo = async (name) => readFile(new URL(`demo/${name}.json`, import.meta.url), "utf8");

const html = (text) => `src/client/index.html#${text}`;
const code = (text) => `src/client/app.ts#${text}`;

const showTab = (name) => (page) => page.click(`[data-tab="${name}"]`);
const hoverBox = (index) => (page) => page.hover(`[data-idx="${index}"]`);
const highlightRow = async (page) => {
  await showTab("nodes")(page);
  await page.hover("#node-rows tr:nth-child(14)");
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
    ...["shop", "mobile", "blocked", "failed"].map((name) => `glossary/demo/${name}.json`),
  ],

  screens: {
    "Page open": {
      path: "/?demo=shop",
      parts: [
        "N01",
        "N02",
        "N03",
        "N04",
        "V02",
        "V04",
        "V05",
        "V06",
        "V07",
        "E01",
        "E02",
        "E03",
        "P01",
        "P04",
        "P05",
      ],
    },
    "Elements tab, all nodes shown": {
      path: "/?demo=shop",
      prepare: async (page) => {
        await page.check("#all-boxes");
        await highlightRow(page);
      },
      parts: ["V06", "V07", "E04", "E05", "E06", "P04", "P06", "P07"],
    },
    "Stats tab": { path: "/?demo=shop", prepare: showTab("stats"), parts: ["P01", "P04", "P08"] },
    "No page open": { path: "/", parts: ["N01", "N02", "V01", "V04", "V05", "V07"] },
    "Stopped by the Commit Gate": { path: "/?demo=blocked", parts: ["V05", "E03", "P02"] },
    "Failed action": { path: "/?demo=failed", parts: ["V05", "P01", "P03"] },
    "Mobile page": {
      path: "/?demo=mobile",
      viewport: { width: 1280, height: 1000 },
      parts: ["N03", "V03", "V07"],
    },
    "Narrow window": {
      path: "/?demo=shop",
      viewport: { width: 1000, height: 1000 },
      parts: ["V09"],
    },
  },

  captures: {
    N01: {
      source: html('<header class="bar">'),
      path: "/?demo=shop",
      target: ".bar",
      viewport: { width: 1110, height: 800 },
      spotlight: true,
      padding: 0,
    },
    N02: {
      source: [html('<form id="nav"'), code('el<HTMLFormElement>("nav")')],
      path: "/?demo=shop",
      target: "#nav",
      spotlight: true,
    },
    N03: {
      source: [
        html('<div class="segmented"'),
        code('querySelectorAll<HTMLButtonElement>("[data-viewport]").forEach'),
      ],
      path: "/?demo=shop",
      target: ".segmented",
      spotlight: true,
    },
    N04: {
      source: [
        html('<div class="scroll-buttons"'),
        code('querySelectorAll<HTMLButtonElement>("[data-scroll]").forEach'),
      ],
      path: "/?demo=shop",
      target: ".scroll-buttons",
      spotlight: true,
    },

    V01: {
      source: [html('<div id="viewport"'), code("if (existing) {")],
      target: "#viewport",
      spotlight: true,
      viewport: { width: 1280, height: 511 },
    },
    V02: {
      source: [html('<div id="viewport"'), code("function render("), code("function renderBoxes")],
      path: "/?demo=shop",
      target: "#viewport",
      spotlight: true,
    },
    V03: {
      source: [html('<div id="viewport"'), code("function render(")],
      path: "/?demo=mobile",
      target: "#viewport",
      spotlight: true,
      viewport: { width: 1600, height: 1000 },
    },
    V04: {
      source: [html('<span id="scene"'), code("sceneEl.textContent =")],
      path: "/?demo=shop",
      target: "#scene",
      spotlight: true,
    },
    V05: {
      source: [html('<span id="status"'), code("function render("), code("async function send")],
      path: "/?demo=shop",
      target: "#status",
      spotlight: true,
    },
    V06: {
      source: [html('<label class="toggle"'), code("function renderBoxes")],
      path: "/?demo=shop",
      target: ".toggle",
      spotlight: true,
    },
    V07: {
      source: [html('<div id="hover"'), code("function describe")],
      path: "/?demo=shop",
      target: "#hover",
      spotlight: true,
      prepare: hoverBox(21),
    },
    V08: {
      source: [html('<div id="busy"'), code("async function send")],
      path: "/?demo=shop",
      target: "#viewport",
      seconds: 1.6,
      prepare: (page) => page.click("#reload"),
      frame: (page, t) =>
        page.evaluate((ms) => {
          for (const animation of document.getAnimations()) {
            animation.pause();
            animation.currentTime = ms;
          }
        }, t * 1600),
    },
    V09: {
      source: [html('<main class="layout">'), "src/client/styles.css#@media (max-width: 1100px)"],
      path: "/?demo=shop",
      target: "body",
      viewport: { width: 1000, height: 1000 },
      padding: 0,
    },

    E01: {
      source: [code("function renderBoxes"), code("function activate")],
      path: "/?demo=shop",
      target: '[data-idx="2"]',
      spotlight: true,
      viewport: { width: 1800, height: 1100 },
    },
    E02: {
      source: [code("function renderBoxes"), code("function activate")],
      path: "/?demo=shop",
      target: '[data-idx="10"]',
      spotlight: true,
      viewport: { width: 1800, height: 1100 },
    },
    E03: {
      source: code("function renderBoxes"),
      path: "/?demo=shop",
      target: '[data-idx="21"]',
      spotlight: true,
      viewport: { width: 1800, height: 1100 },
    },
    E04: {
      source: code("function renderBoxes"),
      path: "/?demo=shop",
      target: '[data-idx="17"]',
      spotlight: true,
      viewport: { width: 1800, height: 1100 },
      prepare: (page) => page.check("#all-boxes"),
    },
    E05: {
      source: [code("function renderBoxes"), code("function highlight")],
      path: "/?demo=shop",
      target: '[data-idx="13"]',
      // No spotlight: its outline would cut through the handle tag, which always sits on this box.
      viewport: { width: 1800, height: 1100 },
      prepare: highlightRow,
    },
    E06: {
      source: code("function renderBoxes"),
      path: "/?demo=shop",
      target: ".box:is(:hover, .focused) .tag",
      spotlight: true,
      viewport: { width: 1800, height: 1100 },
      prepare: hoverBox(21),
    },

    P01: {
      source: [html('<form id="act"'), code('el<HTMLFormElement>("act")')],
      path: "/?demo=shop",
      target: "#act",
      spotlight: true,
      prepare: async (page) => {
        await page.fill("#target", "@8");
        await page.fill("#text", "Rosa Lindqvist");
        await page.evaluate(() => document.activeElement.blur());
      },
    },
    P02: {
      source: [
        html('<div id="alert"'),
        code("if (obs.commitGate) {"),
        code("function actionTarget"),
      ],
      path: "/?demo=blocked",
      target: "#alert",
      spotlight: true,
    },
    P03: {
      source: [html('<div id="alert"'), code("function showAlert")],
      path: "/?demo=failed",
      target: "#alert",
      spotlight: true,
    },
    P04: {
      source: [
        html('<div class="tabs"'),
        code('querySelectorAll<HTMLButtonElement>("[data-tab]").forEach((b)'),
      ],
      path: "/?demo=shop",
      target: ".tabs",
      spotlight: true,
    },
    P05: {
      source: [html('<pre id="tab-text"'), code("textTab.textContent =")],
      path: "/?demo=shop",
      target: "#tab-text",
      spotlight: true,
      viewport: { width: 1280, height: 560 },
    },
    P06: {
      source: [html('<table class="nodes">'), code("function renderRows")],
      path: "/?demo=shop",
      target: ".nodes",
      spotlight: true,
      prepare: async (page) => {
        await showTab("nodes")(page);
        await page.fill("#filter", "top_bar");
        await page.evaluate(() => document.activeElement.blur());
      },
    },
    P07: {
      source: [html('<input id="filter"'), code("function renderRows")],
      path: "/?demo=shop",
      target: "#filter",
      spotlight: true,
      prepare: async (page) => {
        await showTab("nodes")(page);
        await page.fill("#filter", "input");
        await page.evaluate(() => document.activeElement.blur());
      },
    },
    P08: {
      source: [html('<dl id="tab-stats"'), code("function renderStats")],
      path: "/?demo=shop",
      target: "#tab-stats",
      spotlight: true,
      viewport: { width: 1280, height: 560 },
      prepare: showTab("stats"),
    },
  },
};
