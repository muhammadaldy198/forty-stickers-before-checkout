import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
// One line, one betrayal: the replacement was shopped on this screen.

const entry =
  "Forty stickers in, you shopped for my replacement on my own screen, so at one percent I'm dying before checkout.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
chmodSync("/output/entry.txt", 0o644);
