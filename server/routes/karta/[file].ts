import { readFile } from "node:fs/promises";
import { join, normalize } from "node:path";
import { defineEventHandler, getRouterParam, setResponseHeader, setResponseStatus } from "h3";

// Test: czy obraz oddany przez serwer Node omija konwersję WebP na CDN Hostingera.
export default defineEventHandler(async (event) => {
  const file = getRouterParam(event, "file") ?? "";
  if (!/^[a-z0-9._-]+\.(jpg|jpeg|png)$/i.test(file) || normalize(file) !== file) {
    setResponseStatus(event, 404);
    return "not found";
  }
  try {
    const buf = await readFile(join(process.cwd(), "public", "img", file));
    setResponseHeader(event, "content-type", file.endsWith(".png") ? "image/png" : "image/jpeg");
    setResponseHeader(event, "cache-control", "public, max-age=300, no-transform");
    return buf;
  } catch {
    setResponseStatus(event, 404);
    return "not found";
  }
});
