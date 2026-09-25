import { createRequire } from "node:module";
const require = createRequire(new URL("../.qa/package.json", import.meta.url));
const sharp = require("sharp");
import { mkdir, stat } from "node:fs/promises";

const assets = [
  [
    "public/images/amine-profile.jpg",
    "public/images/optimized/amine-profile.webp",
    900,
  ],
  [
    "public/images/projects/novasql.png",
    "public/images/optimized/novasql.webp",
    1400,
  ],
  [
    "public/images/projects/auditflow.png",
    "public/images/optimized/auditflow.webp",
    1100,
  ],
  [
    "public/images/projects/calisthenicsx.png",
    "public/images/optimized/calisthenicsx.webp",
    1100,
  ],
];
await mkdir("public/images/optimized", { recursive: true });
for (const [source, output, width] of assets) {
  await sharp(source)
    .resize({ width, withoutEnlargement: true })
    .webp({ quality: 84 })
    .toFile(output);
  console.log(`${output}: ${Math.round((await stat(output)).size / 1024)} KB`);
}
