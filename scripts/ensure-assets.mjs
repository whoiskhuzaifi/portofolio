import { createHash } from "node:crypto";
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const COMMIT_SHA = "b55df0fca4f60d01e19ea20f49ed7446037da3ad";
const RAW_BASE = `https://raw.githubusercontent.com/whoiskhuzaifi/portofolio/${COMMIT_SHA}/public/assets`;

const ASSETS = [
  {
    name: "khuzaifi.png",
    sha256: "4668e80410c008f698fa6f17e9047aaeb3c1d8f3d3b301c8e4728484548e9f99",
  },
  {
    name: "ppkn.jpeg",
    sha256: "57521295f3a2a8a65a4a61af7492b95747190acede1a01897a42f1e1e7dc59d4",
  },
  {
    name: "unpam.jpeg",
    sha256: "cb6cafd405e355d9d77d4610eafadfa91c8f9f38aea27be5042949ea77760c93",
  },
];

const targetDir = join(process.cwd(), "public", "assets");
mkdirSync(targetDir, { recursive: true });

for (const asset of ASSETS) {
  const outPath = join(targetDir, asset.name);
  if (existsSync(outPath)) continue;

  const url = `${RAW_BASE}/${asset.name}`;
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`Failed to fetch ${asset.name}: HTTP ${res.status}`);
  }
  const buf = Buffer.from(await res.arrayBuffer());
  const digest = createHash("sha256").update(buf).digest("hex");
  if (digest !== asset.sha256) {
    throw new Error(`Checksum mismatch for ${asset.name}`);
  }
  writeFileSync(outPath, buf);
  console.log(`Synced verified asset: public/assets/${asset.name} (${buf.length} bytes)`);
}
