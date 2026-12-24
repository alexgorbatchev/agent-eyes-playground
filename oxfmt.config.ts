import createOxfmtConfig from "@alexgorbatchev/typescript-ai-policy/oxfmt-config";
import { ignorePatterns } from "./tooling.config.ts";

export default createOxfmtConfig(() => ({ ignorePatterns }));
