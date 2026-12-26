import createOxlintConfig from "@alexgorbatchev/typescript-ai-policy/oxlint-config";
import { ignorePatterns } from "./tooling.config.ts";

export default createOxlintConfig({
  // Icons beside a text go through IconText or IconSlot, which keep them on its first line.
  jsPlugins: [{ name: "shadcn", specifier: "@alexgorbatchev/shadcn/oxlint" }],
  rules: { "shadcn/icon-text": "error" },
  ignorePatterns,
});
