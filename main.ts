// One Line on Next Week: Bitcoin and AI Agents
// Writes exactly one sentence to /output/entry.txt. Deterministic, no network.
//
// The line is built from named parts so each beat of the joke is visible:
// the crash (a specific price), the agent's discovery, the wipeout, and the
// deadpan repeat — the agent learns nothing by Wednesday.
import { mkdirSync, writeFileSync } from "node:fs";

const CRASH = "Bitcoin crashes to $45,000 next week";
const DISCOVERY = "an AI agent discovers leverage";
const WIPEOUT = "loses everything by Tuesday";
const REPEAT = "discovers it again on Wednesday";

const LINE = `${CRASH} when ${DISCOVERY}, ${WIPEOUT}, and ${REPEAT}.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
