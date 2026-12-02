import { mkdirSync, writeFileSync } from "node:fs";

const line = "The Bone Orchard";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
