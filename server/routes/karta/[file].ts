import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { defineEventHandler, getRouterParam, setResponseHeader, setResponseStatus } from "h3";

/**
 * Obrazki kart linków (og:image / twitter:image).
 *
 * CDN Hostingera zamienia pliki /img/*.jpg i *.png na WebP, gdy klient wysyła
 * Accept: image/webp, a odpowiedź nie ma Vary: Accept. Roboty podglądu linków
 * (X) potrafią wtedy nie pokazać obrazka. Ta trasa oddaje oryginalny plik
 * z Cache-Control: no-transform, przez co CDN nie zmienia formatu.
 *
 * /karta/<plik>  -> public/img/<plik>
 * /karta/og.jpg  -> public/og.jpg
 */
const TYPES: Record<string, string> = {
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  png: "image/png",
};

export default defineEventHandler(async (event) => {
  const file = getRouterParam(event, "file") ?? "";
  const ext = /\.([a-z0-9]+)$/i.exec(file)?.[1]?.toLowerCase() ?? "";
  if (!/^[A-Za-z0-9._-]+$/.test(file) || file.includes("..") || !TYPES[ext]) {
    setResponseStatus(event, 404);
    return "not found";
  }
  const path = file === "og.jpg" ? join(process.cwd(), "public", file) : join(process.cwd(), "public", "img", file);
  try {
    const buf = await readFile(path);
    setResponseHeader(event, "content-type", TYPES[ext]);
    setResponseHeader(event, "cache-control", "public, max-age=604800, no-transform");
    return buf;
  } catch {
    setResponseStatus(event, 404);
    return "not found";
  }
});
