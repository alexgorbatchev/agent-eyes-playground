import glossaryToolFiles from "./glossary/tool.json";

/** The glossary tool owns its files and checks their hashes; the recorder and refresh write the rest. */
export const ignorePatterns = [
  ...Object.keys(glossaryToolFiles).map((file) => `glossary/${file}`),
  "glossary/tool.json",
  "glossary/demo/*.json",
  "glossary/demo/shop.html",
  "glossary/seen.json",
  "glossary/site/screens.js",
  "glossary/site/media/**",
];
