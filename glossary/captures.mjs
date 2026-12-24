import { readFile } from "node:fs/promises";

// The made-up shop as the real model saw it. demo/record.ts makes these files.
const demo = async (name) => readFile(new URL(`demo/${name}.json`, import.meta.url), "utf8");

const app = ["src/client/index.html", "src/client/app.ts", "src/client/styles.css"];

const showTab = (name) => (page) => page.click(`[data-tab="${name}"]`);
const hoverBox = (index) => (page) => page.hover(`[data-idx="${index}"]`);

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

  captures: {
    N01: {
      source: app,
      path: "/?demo=shop",
      target: ".bar",
      viewport: { width: 1110, height: 800 },
      spotlight: true,
      padding: 0,
    },
    N02: { source: app, path: "/?demo=shop", target: "#nav", spotlight: true },
    N03: { source: app, path: "/?demo=shop", target: ".segmented", spotlight: true },
    N04: { source: app, path: "/?demo=shop", target: ".scroll-buttons", spotlight: true },

    V01: { source: app, target: ".stage", viewport: { width: 1280, height: 511 }, padding: 0 },
    V02: { source: app, path: "/?demo=shop", target: "#viewport" },
    V03: {
      source: app,
      path: "/?demo=mobile",
      target: "#viewport",
      viewport: { width: 1600, height: 1000 },
    },
    V04: { source: app, path: "/?demo=shop", target: "#scene", spotlight: true },
    V05: { source: app, path: "/?demo=shop", target: "#status", spotlight: true },
    V06: { source: app, path: "/?demo=shop", target: ".toggle", spotlight: true },
    V07: {
      source: app,
      path: "/?demo=shop",
      target: "#hover",
      spotlight: true,
      prepare: hoverBox(21),
    },
    V08: {
      source: app,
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
      source: app,
      path: "/?demo=shop",
      target: "body",
      viewport: { width: 1000, height: 1000 },
      padding: 0,
    },

    E01: {
      source: app,
      path: "/?demo=shop",
      target: '[data-idx="2"]',
      viewport: { width: 1800, height: 1100 },
    },
    E02: {
      source: app,
      path: "/?demo=shop",
      target: '[data-idx="10"]',
      viewport: { width: 1800, height: 1100 },
    },
    E03: {
      source: app,
      path: "/?demo=shop",
      target: '[data-idx="21"]',
      viewport: { width: 1800, height: 1100 },
    },
    E04: {
      source: app,
      path: "/?demo=shop",
      target: '[data-idx="17"]',
      viewport: { width: 1800, height: 1100 },
      prepare: (page) => page.check("#all-boxes"),
    },
    E05: {
      source: app,
      path: "/?demo=shop",
      target: '[data-idx="13"]',
      prepare: async (page) => {
        await showTab("nodes")(page);
        await page.hover("#node-rows tr:nth-child(14)");
      },
    },
    E06: {
      source: app,
      path: "/?demo=shop",
      target: '[data-idx="13"] .tag',
      spotlight: true,
      prepare: hoverBox(13),
    },

    P01: {
      source: app,
      path: "/?demo=shop",
      target: "#act",
      spotlight: true,
      prepare: async (page) => {
        await page.fill("#target", "@8");
        await page.fill("#text", "Rosa Lindqvist");
        await page.evaluate(() => document.activeElement.blur());
      },
    },
    P02: { source: app, path: "/?demo=blocked", target: "#alert", spotlight: true },
    P03: { source: app, path: "/?demo=failed", target: "#alert", spotlight: true },
    P04: { source: app, path: "/?demo=shop", target: ".tabs", spotlight: true },
    P05: {
      source: app,
      path: "/?demo=shop",
      target: "#tab-text",
      viewport: { width: 1280, height: 560 },
    },
    P06: {
      source: app,
      path: "/?demo=shop",
      target: "#node-rows tr:nth-child(5)",
      prepare: showTab("nodes"),
    },
    P07: {
      source: app,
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
      source: app,
      path: "/?demo=shop",
      target: "#tab-stats",
      viewport: { width: 1280, height: 560 },
      prepare: showTab("stats"),
    },
  },
};
