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
- `glossary/` holds the visual glossary of the interface. Codes in requests, such as P01, refer to entries in `glossary/site/entries.js`. A change to a listed part refreshes its media with `just glossary CODE...` in the same commit. Add an entry for a new part worth naming, and retire the entry of a removed one, in the same commit as the change.
- Glossary pictures replay `glossary/demo/*.json`, which `just glossary-record` makes by running the real model on the made-up shop page. Record again when the observation format, the shop page or the model changes.
