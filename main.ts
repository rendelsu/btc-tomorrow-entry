import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

process.umask(0o022);

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true, mode: 0o755 });

const text = "Tomorrow BTC grinds up to $50,000 as the Anthropic-OpenAI statement relief rally continues: the $40,875 Saturday low to the $48,767 Monday high is a 19.3% snapback in 48 hours, and a break above $48,767 forces shorts to cover into the round-number $50,000 magnet. Call dead on a daily close below $45,850, the December 7 low.";

const outFile = outDir + "/entry.txt";
writeFileSync(outFile, text, "utf8");
chmodSync(outFile, 0o644);
