// Zapisuje prawdziwe wymiary obrazków z public/ do src/lib/og-image-dims.json,
// żeby meta og:image:width / og:image:height zgadzały się z plikiem.
// Uruchamiane na początku `npm run build`. Bez zewnętrznych zależności.
import { readdir, readFile, writeFile } from "node:fs/promises";
import { join, relative } from "node:path";

const root = process.cwd();
const pub = join(root, "public");
const out = join(root, "src", "lib", "og-image-dims.json");
const exts = /\.(jpe?g|png|webp|gif)$/i;

function png(b) {
  if (b.length < 24 || b.readUInt32BE(0) !== 0x89504e47) return null;
  return [b.readUInt32BE(16), b.readUInt32BE(20)];
}

function gif(b) {
  if (b.length < 10 || b.toString("ascii", 0, 3) !== "GIF") return null;
  return [b.readUInt16LE(6), b.readUInt16LE(8)];
}

function webp(b) {
  if (b.length < 30 || b.toString("ascii", 0, 4) !== "RIFF" || b.toString("ascii", 8, 12) !== "WEBP") return null;
  const chunk = b.toString("ascii", 12, 16);
  if (chunk === "VP8X") return [1 + b.readUIntLE(24, 3), 1 + b.readUIntLE(27, 3)];
  if (chunk === "VP8 ") return [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff];
  if (chunk === "VP8L") {
    const bits = b.readUInt32LE(21);
    return [1 + (bits & 0x3fff), 1 + ((bits >> 14) & 0x3fff)];
  }
  return null;
}

function jpeg(b) {
  if (b.length < 4 || b[0] !== 0xff || b[1] !== 0xd8) return null;
  let i = 2;
  let orientation = 1;
  while (i + 9 < b.length) {
    if (b[i] !== 0xff) { i++; continue; }
    const marker = b[i + 1];
    if (marker === 0xd8 || marker === 0x01 || (marker >= 0xd0 && marker <= 0xd7)) { i += 2; continue; }
    const len = b.readUInt16BE(i + 2);
    if (marker === 0xe1 && b.toString("ascii", i + 4, i + 10) === "Exif\0\0") {
      const t = i + 10;
      const le = b.toString("ascii", t, t + 2) === "II";
      const u16 = (o) => (le ? b.readUInt16LE(o) : b.readUInt16BE(o));
      const u32 = (o) => (le ? b.readUInt32LE(o) : b.readUInt32BE(o));
      try {
        const ifd = t + u32(t + 4);
        const n = u16(ifd);
        for (let k = 0; k < n; k++) {
          const e = ifd + 2 + k * 12;
          if (u16(e) === 0x0112) orientation = u16(e + 8);
        }
      } catch {
        // uszkodzony EXIF: zostaje orientacja domyślna
      }
    }
    const sof = marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker);
    if (sof) {
      const h = b.readUInt16BE(i + 5);
      const w = b.readUInt16BE(i + 7);
      return orientation >= 5 ? [h, w] : [w, h];
    }
    i += 2 + len;
  }
  return null;
}

function dimsOf(b) {
  return png(b) ?? jpeg(b) ?? gif(b) ?? webp(b);
}

async function walk(dir) {
  const files = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) files.push(...(await walk(p)));
    else if (exts.test(e.name)) files.push(p);
  }
  return files;
}

const dims = {};
for (const file of (await walk(pub)).sort()) {
  const d = dimsOf(await readFile(file));
  if (d && d[0] && d[1]) dims["/" + relative(pub, file).split("\\").join("/")] = d;
}
const json = "{\n" + Object.entries(dims).map(([k, v]) => JSON.stringify(k) + ":" + JSON.stringify(v)).join(",\n") + "\n}\n";
let prev = "";
try { prev = await readFile(out, "utf8"); } catch {
  // plik jeszcze nie istnieje
}
if (prev !== json) await writeFile(out, json);
console.log("[og-image-dims] " + Object.keys(dims).length + " obrazków");
