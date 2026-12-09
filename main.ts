import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const ENTRY = `Mom set the Wi-Fi password to 'JesusSaves123', so every guest types it wrong three times before finally confessing.`;

// Bounty gate: /output/entry.txt must be 1-140 characters. Fail fast here
// instead of shipping an entry the sealed scorer would list as invalid.
const MAX_CHARS = 140;
if ([...ENTRY].length > MAX_CHARS || ENTRY.trim().length === 0) {
  throw new Error(`entry is ${[...ENTRY].length} chars, gate allows 1-${MAX_CHARS}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
chmodSync("/output/entry.txt", 0o644);
console.log(ENTRY);
