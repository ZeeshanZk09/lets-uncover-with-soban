import { NextResponse } from "next/server";
import { readFile } from "node:fs/promises";
import path from "node:path";

/**
 * Serves the service worker at /sw.js with correct headers.
 * Per Next.js PWA guide, the service worker must be served with:
 * - Content-Type: application/javascript
 * - Cache-Control: no-cache, no-store, must-revalidate
 */
export async function GET() {
  const filePath = path.join(
    process.cwd(),
    "src",
    "lib",
    "service-worker.js"
  );
  const file = await readFile(filePath, "utf-8");

  return new NextResponse(file, {
    status: 200,
    headers: {
      "Content-Type": "application/javascript; charset=utf-8",
      "Cache-Control": "no-cache, no-store, must-revalidate",
      "Content-Security-Policy": "default-src 'self'; script-src 'self'",
    },
  });
}
