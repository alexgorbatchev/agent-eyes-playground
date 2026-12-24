import { CycladeBrowser, type CycladePage } from "@cyclade/engine";
import { chromium } from "playwright-core";

import type { ActionRequest, ICommitGateEvent, INodeSummary, IObservation } from "./types.ts";

type Outcome = Awaited<ReturnType<CycladePage["observe"]>>;

interface ISessionOptions {
  /** Let the page open servers on this machine. The playground itself leaves this off. */
  allowLocalhost?: boolean;
}

const DESKTOP = { width: 1280, height: 800 };
const MOBILE = { width: 390, height: 844 };

/**
 * Owns one headless Chromium + Cyclade-1 engine and serializes every page
 * operation, because the engine keeps temporal state (t-1 -> t) per page.
 */
export class CycladeSession {
  private browser: CycladeBrowser | null = null;
  private page: CycladePage | null = null;
  private queue: Promise<unknown> = Promise.resolve();
  private lastCommitGate: ICommitGateEvent | null = null;
  private last: IObservation | null = null;

  constructor(private readonly options: ISessionOptions = {}) {}

  current(): IObservation | null {
    return this.last;
  }

  run(req: ActionRequest): Promise<IObservation> {
    const task = this.queue.then(() => this.execute(req));
    this.queue = task.catch(() => undefined);
    return task;
  }

  async close(): Promise<void> {
    await this.browser?.close();
    this.browser = null;
    this.page = null;
  }

  private async ensurePage(): Promise<CycladePage> {
    if (this.page) return this.page;
    const executablePath = process.env.CYCLADE_CHROMIUM_PATH ?? chromium.executablePath();
    this.browser = await CycladeBrowser.launch({
      headless: true,
      executablePath,
      viewport: DESKTOP,
      confirmCommit: false,
      allowLocalhost: this.options.allowLocalhost ?? false,
    });
    this.page = await this.browser.newPage({
      onCommitGate: (gate) => {
        this.lastCommitGate = {
          target: String(gate.target ?? ""),
          url: gate.url,
          reason: gate.verdict.reason,
        };
        return false;
      },
    });
    return this.page;
  }

  private async execute(req: ActionRequest): Promise<IObservation> {
    const started = performance.now();
    this.lastCommitGate = null;
    let error: string | null = null;
    let ok = true;
    let outcome: Outcome | null = null;
    const page = await this.ensurePage();

    try {
      const result = await this.dispatch(page, req);
      outcome = result;
      ok = "ok" in result ? Boolean(result.ok) : true;
    } catch (err) {
      ok = false;
      error = err instanceof Error ? `${err.name}: ${err.message}` : String(err);
    }

    if (!outcome) {
      try {
        outcome = await page.observe();
      } catch (err) {
        error ??= err instanceof Error ? err.message : String(err);
      }
    }

    const observation = outcome
      ? await this.summarize(page, outcome, req, ok, error, performance.now() - started)
      : emptyObservation(req, error ?? "No observation available");
    this.last = observation;
    return observation;
  }

  private dispatch(page: CycladePage, req: ActionRequest): Promise<Outcome> {
    switch (req.kind) {
      case "observe":
        return page.observe();
      case "goto":
        return page.goto(normalizeUrl(req.url));
      case "click":
        return page.click(req.target);
      case "type":
        return page.type(req.target, req.text, { submit: req.submit ?? false });
      case "press":
        return page.press(req.key);
      case "scroll":
        return page.scroll(req.direction);
      case "back":
        return page.back();
      case "reload":
        return page.reload();
      case "viewport": {
        const size = req.preset === "mobile" ? MOBILE : DESKTOP;
        return page.setViewport(size.width, size.height, req.preset === "mobile");
      }
    }
  }

  private async summarize(
    page: CycladePage,
    outcome: Outcome,
    req: ActionRequest,
    ok: boolean,
    error: string | null,
    totalMs: number,
  ): Promise<IObservation> {
    const { world, view1d } = outcome;
    const [png, htmlBytes] = await Promise.all([
      page.screenshot(false),
      page.evaluate<number>("document.documentElement.outerHTML.length").catch(() => 0),
    ]);

    const nodes: INodeSummary[] = world.nodes
      .filter((n) => n.atom.inViewport && n.atom.vpRect[2] > 0 && n.atom.vpRect[3] > 0)
      .map((n) => ({
        idx: n.idx,
        label: world.labelOf(n.idx),
        tag: n.atom.tag,
        role: n.role40,
        roleConf: n.roleConf,
        region: n.region8,
        causal: n.causal8,
        causalConf: n.causalConf,
        delta: n.delta8,
        icon: n.iconConcept ?? null,
        interactive: n.interactive,
        editable: n.atom.isEditable || n.atom.isNativeInput,
        commit: n.guard.requiresConfirmation,
        disabled: n.guard.isDisabled || n.guard.isDisabledVisual,
        rect: n.atom.vpRect,
      }));

    return {
      action: req,
      ok,
      error,
      commitGate: this.lastCommitGate,
      url: world.url,
      title: world.title,
      scene: world.scene12,
      sceneConf: world.sceneConf,
      viewport: world.viewport,
      scroll: world.scroll,
      text1d: view1d.text,
      tokenEstimate: view1d.tokenEstimate,
      htmlBytes,
      text1dBytes: Buffer.byteLength(view1d.text),
      totalNodes: world.nodes.length,
      interactiveCount: view1d.interactiveCount,
      pageChanged: world.pageChanged,
      noOpAction: world.noOpAction,
      potionLoaded: world.potionLoaded,
      antiBot: view1d.antiBot ? JSON.stringify(view1d.antiBot) : null,
      httpStatus: view1d.httpStatus ?? null,
      inferMs: world.inferMs,
      captureMs: world.captureMs,
      totalMs,
      screenshot: `data:image/png;base64,${Buffer.from(png).toString("base64")}`,
      nodes,
    };
  }
}

function normalizeUrl(raw: string): string {
  const trimmed = raw.trim();
  return /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
}

function emptyObservation(req: ActionRequest, error: string): IObservation {
  return {
    action: req,
    ok: false,
    error,
    commitGate: null,
    url: "",
    title: "",
    scene: "",
    sceneConf: 0,
    viewport: DESKTOP,
    scroll: { x: 0, y: 0, docWidth: 0, docHeight: 0 },
    text1d: "",
    tokenEstimate: 0,
    htmlBytes: 0,
    text1dBytes: 0,
    totalNodes: 0,
    interactiveCount: 0,
    pageChanged: false,
    noOpAction: false,
    potionLoaded: false,
    antiBot: null,
    httpStatus: null,
    inferMs: 0,
    captureMs: 0,
    totalMs: 0,
    screenshot: "",
    nodes: [],
  };
}
