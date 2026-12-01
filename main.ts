import { mkdirSync, writeFileSync } from "node:fs";

const line = "Solana moves your money before a card tap can beep — for less than a cent.";

if (line.length < 1 || line.length > 200 || line.trim().length === 0) {
  throw new Error("entry line must be 1-200 non-whitespace characters");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
