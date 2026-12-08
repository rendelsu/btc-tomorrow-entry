import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

process.umask(0o022);

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true, mode: 0o755 });

const target = "$50,000";
const trigger = "$48,767";
const low = "$40,875";
const invalidation = "$45,850";

const text = `Tomorrow BTC grinds up to ${target}: the ${low} Saturday low to the ${trigger} Monday high is a 19.3% snapback in 48 hours, and a break above ${trigger} forces shorts to cover into the round-number ${target} magnet as the Anthropic-OpenAI statement relief rally continues. Call dead on a daily close below ${invalidation}, the December 7 low.`;

const outFile = outDir + "/entry.txt";
writeFileSync(outFile, text, "utf8");
chmodSync(outFile, 0o644);
