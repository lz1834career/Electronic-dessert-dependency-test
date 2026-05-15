/**
 * 将 assets/*.png 转为压缩 WebP（限制长边），并删除原 PNG。
 * 运行：npm install && npm run assets:compress
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import sharp from "sharp";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const assetsDir = path.join(__dirname, "..", "assets");

function maxWidthForFile(name) {
  const n = name.toLowerCase();
  if (n.startsWith("tag-")) return 560;
  return 880;
}

const files = fs.readdirSync(assetsDir).filter((f) => f.endsWith(".png"));
if (files.length === 0) {
  console.log("未找到 PNG，跳过。");
  process.exit(0);
}

for (const f of files) {
  const input = path.join(assetsDir, f);
  const outName = f.replace(/\.png$/i, ".webp");
  const output = path.join(assetsDir, outName);
  const before = fs.statSync(input).size;
  const maxW = maxWidthForFile(f);

  let pipeline = sharp(input);
  const meta = await pipeline.metadata();
  if (meta.width && meta.width > maxW) {
    pipeline = pipeline.resize({ width: maxW, withoutEnlargement: true });
  }
  await pipeline.webp({ quality: 82, effort: 6 }).toFile(output);
  const after = fs.statSync(output).size;
  fs.unlinkSync(input);
  console.log(`${f} -> ${outName}  ${(before / 1024).toFixed(0)}KB -> ${(after / 1024).toFixed(0)}KB`);
}

console.log("完成。请确认 app.js / index.html 已使用 .webp 路径。");
