import { copyFileSync, existsSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const ASSETS = ["khuzaifi.png", "ppkn.jpeg", "unpam.jpeg"];
const rootDir = process.cwd();
const targetDir = join(rootDir, "public", "assets");

mkdirSync(targetDir, { recursive: true });

for (const name of ASSETS) {
  const rootPath = join(rootDir, name);
  const outPath = join(targetDir, name);

  if (existsSync(rootPath)) {
    copyFileSync(rootPath, outPath);
    continue;
  }

  if (!existsSync(outPath)) {
    throw new Error(`Missing required asset: public/assets/${name}`);
  }
}
