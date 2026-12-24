# agent-eyes-playground

POC mode: merge directly to main; skip tests unless requested.

Interactive demo of the Cyclade-1 local web perception model (`@cyclade/engine`). A Bun server drives one headless Chromium page; the browser UI shows the live screenshot with Cyclade-1's detected elements and its Cyclade-1D text projection, and lets the user click, type, scroll and navigate through the model's element handles.

## Commands
- Setup (deps, Chromium, verified model pull into `.cache/cyclade/`): `just setup`
- Run behind devhost: `just run`; directly on `PORT`: `just serve`
- Validate: `just check`
- Refresh the interface glossary's pictures: `just glossary [CODE...]`

## Notes
- `CYCLADE_HOME` points at the ignored `.cache/cyclade/`; never rely on `~/.cyclade`.
- Chromium comes from the shared Playwright cache via `playwright-core` (pinned to the workspace version); override with `CYCLADE_CHROMIUM_PATH`.
- `onnxruntime-node`'s postinstall stays untrusted: it only fetches optional CUDA providers, and the CPU binary is bundled.
- The server holds a single shared browser session; actions are serialized because the model tracks t-1 → t page state.
- Codes such as `P03` refer to entries in `glossary/site/entries.js`; `glossary/captures.mjs` names their source. In the same commit as an interface change, run `just glossary CODE...` for the changed parts, look at the new pictures and correct the text. Give a new part an entry and a capture. For a removed part, delete its entry, capture and media, and add its code to `retired`. Never renumber or reuse a code.
- The files listed in `glossary/tool.json` belong to the glossary tool and stay unedited; formatter and linter skip them.
- Glossary pictures replay `glossary/demo/*.json`, which `just glossary-record` makes by running the real model on the made-up shop page. Record again when the observation format, the shop page or the model changes.
