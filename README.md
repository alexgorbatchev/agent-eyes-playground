# agent-eyes-playground

Interactive playground for [Cyclade-1](https://huggingface.co/Cyclade-AI/cyclade-1), a 28M-parameter CPU web perception model. Enter a URL and the page shows what the model sees: element roles, regions, predicted click effects, the Commit Gate verdict, and the compact Cyclade-1D text an agent would receive instead of a screenshot. Click boxes or table rows to drive the page.

```bash
just setup   # bun install, Chromium, verified model download
just run     # devhost stack
```

[`glossary/`](glossary) names and pictures every part of the interface. `just run` serves it beside the playground, on the host with `-glossary` added; `just glossary` photographs the interface again.
