import type { ActionRequest, NodeSummary, Observation } from "../types.ts";

function el<T extends HTMLElement>(id: string): T {
  const found = document.getElementById(id);
  if (!found) throw new Error(`Missing #${id}`);
  return found as T;
}

const urlInput = el<HTMLInputElement>("url");
const shot = el<HTMLImageElement>("shot");
const overlay = el<HTMLDivElement>("overlay");
const viewportEl = el<HTMLDivElement>("viewport");
const busy = el<HTMLDivElement>("busy");
const sceneEl = el<HTMLSpanElement>("scene");
const statusEl = el<HTMLSpanElement>("status");
const hoverCard = el<HTMLDivElement>("hover");
const alertEl = el<HTMLDivElement>("alert");
const targetInput = el<HTMLInputElement>("target");
const textInput = el<HTMLInputElement>("text");
const allBoxes = el<HTMLInputElement>("all-boxes");
const filterInput = el<HTMLInputElement>("filter");
const nodeRows = el<HTMLTableSectionElement>("node-rows");
const textTab = el<HTMLPreElement>("tab-text");
const statsTab = el<HTMLDListElement>("tab-stats");

const HOVER_HINT = "Hover an element to see what Cyclade-1 thinks it is. Click to act on it.";

let current: Observation | null = null;
let pending = false;

const pct = (v: number): string => `${Math.round(v * 100)}%`;
const ms = (v: number): string => `${Math.round(v)} ms`;
const kb = (v: number): string => `${(v / 1024).toFixed(1)} KB`;

function describe(node: NodeSummary): string {
  const parts = [
    `@${node.idx} ${node.role} ${pct(node.roleConf)}`,
    `region ${node.region}`,
    `on click → ${node.causal} ${pct(node.causalConf)}`,
  ];
  if (node.delta !== "UNCHANGED") parts.push(`Δ ${node.delta}`);
  if (node.icon) parts.push(`icon "${node.icon}"`);
  if (node.commit) parts.push("⚡ COMMIT GATE");
  if (node.disabled) parts.push("disabled");
  return `${parts.join(" · ")}\n<${node.tag.toLowerCase()}> "${node.label}"`;
}

async function send(action: ActionRequest): Promise<void> {
  if (pending) return;
  pending = true;
  busy.hidden = false;
  statusEl.textContent = `${action.kind}…`;
  try {
    const res = await fetch("/api/action", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(action),
    });
    const body = (await res.json()) as Observation | { error: string };
    if (!res.ok || !("nodes" in body)) {
      showAlert("error" in body ? body.error : `HTTP ${res.status}`);
      return;
    }
    render(body);
  } catch (err) {
    showAlert(err instanceof Error ? err.message : String(err));
  } finally {
    pending = false;
    busy.hidden = true;
  }
}

function showAlert(message: string | null): void {
  alertEl.hidden = !message;
  alertEl.textContent = message ?? "";
}

function render(obs: Observation): void {
  current = obs;
  if (obs.url) urlInput.value = obs.url;
  if (obs.screenshot) shot.src = obs.screenshot;
  viewportEl.classList.toggle("mobile", obs.viewport.width < 600);
  document
    .querySelectorAll<HTMLButtonElement>("[data-viewport]")
    .forEach((b) =>
      b.classList.toggle("active", (b.dataset.viewport === "mobile") === obs.viewport.width < 600),
    );

  sceneEl.textContent = obs.scene ? `${obs.scene} ${pct(obs.sceneConf)}` : "no page";
  const verdict = obs.ok ? "ok" : "failed";
  const changed = obs.noOpAction
    ? "no visible effect"
    : obs.pageChanged
      ? "page changed"
      : "same page";
  statusEl.textContent = `${obs.action.kind} ${verdict} · ${changed} · ${ms(obs.totalMs)} total · ${ms(obs.inferMs)} model`;

  if (obs.commitGate) {
    const what = actionTarget(obs.action);
    showAlert(
      `Commit Gate blocked ${obs.action.kind}${what}: the model flagged it as an irreversible action (payment, donation, order or deletion), which needs out-of-band approval. Verdict: ${obs.commitGate.reason}`,
    );
  } else if (obs.error) {
    showAlert(obs.error);
  } else if (obs.antiBot) {
    showAlert(`Anti-bot wall detected: ${obs.antiBot}`);
  } else {
    showAlert(null);
  }

  hoverCard.textContent = HOVER_HINT;
  textTab.textContent = obs.text1d;
  renderBoxes();
  renderRows();
  renderStats(obs);
}

function actionTarget(action: ActionRequest): string {
  if (!("target" in action)) return "";
  const idx = typeof action.target === "number" ? action.target : Number.NaN;
  const node = current?.nodes.find((n) => n.idx === idx);
  return node ? ` on @${node.idx} "${node.label}"` : ` on "${String(action.target)}"`;
}

function renderBoxes(): void {
  overlay.replaceChildren();
  if (!current) return;
  const { width, height } = current.viewport;
  for (const node of current.nodes) {
    if (!node.interactive && !allBoxes.checked) continue;
    const [x, y, w, h] = node.rect;
    const box = document.createElement("div");
    box.className = "box";
    if (!node.interactive) box.classList.add("passive");
    if (node.editable) box.classList.add("editable");
    if (node.commit) box.classList.add("commit");
    box.dataset.idx = String(node.idx);
    box.style.left = `${(x / width) * 100}%`;
    box.style.top = `${(y / height) * 100}%`;
    box.style.width = `${(w / width) * 100}%`;
    box.style.height = `${(h / height) * 100}%`;
    const tag = document.createElement("span");
    tag.className = "tag";
    tag.textContent = `@${node.idx} ${node.role}`;
    box.append(tag);
    box.addEventListener("mouseenter", () => {
      hoverCard.textContent = describe(node);
    });
    box.addEventListener("click", () => activate(node));
    overlay.append(box);
  }
}

function renderRows(): void {
  nodeRows.replaceChildren();
  if (!current) return;
  const q = filterInput.value.trim().toLowerCase();
  for (const node of current.nodes) {
    const hay =
      `${node.idx} ${node.label} ${node.role} ${node.region} ${node.causal}`.toLowerCase();
    if (q && !hay.includes(q)) continue;
    const tr = document.createElement("tr");
    const cells = [
      `@${node.idx}`,
      node.label || `<${node.tag.toLowerCase()}>`,
      `${node.role} `,
      node.region,
      node.interactive ? node.causal : "",
    ];
    for (const [i, value] of cells.entries()) {
      const td = document.createElement("td");
      td.textContent = value;
      if (i === 2) {
        const conf = document.createElement("span");
        conf.className = "conf";
        conf.textContent = pct(node.roleConf);
        td.append(conf);
      }
      tr.append(td);
    }
    tr.addEventListener("mouseenter", () => highlight(node.idx));
    tr.addEventListener("click", () => activate(node));
    nodeRows.append(tr);
  }
}

function highlight(idx: number): void {
  overlay.querySelectorAll(".focused").forEach((b) => b.classList.remove("focused"));
  overlay.querySelector(`[data-idx="${idx}"]`)?.classList.add("focused");
  const node = current?.nodes.find((n) => n.idx === idx);
  if (node) hoverCard.textContent = describe(node);
}

function renderStats(obs: Observation): void {
  const rows: Array<[string, string]> = [
    ["URL", obs.url],
    ["Title", obs.title],
    ["Scene", `${obs.scene} (${pct(obs.sceneConf)})`],
    ["HTTP status", obs.httpStatus === null ? "—" : String(obs.httpStatus)],
    ["Nodes (total / visible)", `${obs.totalNodes} / ${obs.nodes.length}`],
    ["Interactive", String(obs.interactiveCount)],
    ["Raw DOM size", kb(obs.htmlBytes)],
    ["Cyclade-1D size", kb(obs.text1dBytes)],
    [
      "Compression",
      obs.text1dBytes ? `${(obs.htmlBytes / obs.text1dBytes).toFixed(1)}× smaller` : "—",
    ],
    ["Token estimate", String(obs.tokenEstimate)],
    ["Retina capture", ms(obs.captureMs)],
    ["Model inference", ms(obs.inferMs)],
    ["Action round-trip", ms(obs.totalMs)],
    ["Multilingual vocab", obs.potionLoaded ? "loaded" : "missing"],
    ["Scroll", `${Math.round(obs.scroll.y)} / ${Math.round(obs.scroll.docHeight)} px`],
  ];
  statsTab.replaceChildren(
    ...rows.flatMap(([k, v]) => {
      const dt = document.createElement("dt");
      dt.textContent = k;
      const dd = document.createElement("dd");
      dd.textContent = v;
      return [dt, dd];
    }),
  );
}

function activate(node: NodeSummary): void {
  targetInput.value = `@${node.idx}`;
  if (node.editable) {
    textInput.focus();
    hoverCard.textContent = `${describe(node)}\nTarget set — enter text and press Type.`;
    return;
  }
  if (!node.interactive) return;
  void send({ kind: "click", target: node.idx });
}

el<HTMLFormElement>("nav").addEventListener("submit", (e) => {
  e.preventDefault();
  if (urlInput.value.trim()) void send({ kind: "goto", url: urlInput.value });
});

el<HTMLFormElement>("act").addEventListener("submit", (e) => {
  e.preventDefault();
  const op = (e.submitter as HTMLButtonElement | null)?.value ?? "type";
  const target = targetInput.value.trim();
  if (!target) {
    showAlert("Pick an element (click a box) or enter an @id first.");
    return;
  }
  if (op === "click") {
    void send({ kind: "click", target });
    return;
  }
  void send({ kind: "type", target, text: textInput.value, submit: op === "submit" });
});

el<HTMLButtonElement>("back").addEventListener("click", () => void send({ kind: "back" }));
el<HTMLButtonElement>("reload").addEventListener("click", () => void send({ kind: "reload" }));

document.querySelectorAll<HTMLButtonElement>("[data-scroll]").forEach((b) =>
  b.addEventListener("click", () => {
    const direction = b.dataset.scroll === "up" ? "up" : "down";
    void send({ kind: "scroll", direction });
  }),
);

document.querySelectorAll<HTMLButtonElement>("[data-viewport]").forEach((b) =>
  b.addEventListener("click", () => {
    const preset = b.dataset.viewport === "mobile" ? "mobile" : "desktop";
    void send({ kind: "viewport", preset });
  }),
);

document.querySelectorAll<HTMLButtonElement>("[data-tab]").forEach((b) =>
  b.addEventListener("click", () => {
    document.querySelectorAll<HTMLButtonElement>("[data-tab]").forEach((t) => {
      t.classList.toggle("active", t === b);
      el(`tab-${t.dataset.tab}`).hidden = t !== b;
    });
  }),
);

allBoxes.addEventListener("change", renderBoxes);
filterInput.addEventListener("input", renderRows);

const existing = (await fetch("/api/state").then((r) => r.json())) as Observation | null;
if (existing) {
  render(existing);
} else {
  urlInput.value = "https://news.ycombinator.com";
  urlInput.focus();
}
