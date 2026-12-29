import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const sitemap = await readFile(new URL("../app/sitemap.ts", import.meta.url), "utf8");
const metadata = await readFile(new URL("../app/layout.tsx", import.meta.url), "utf8");

test("sitemap includes every public MAXWEB page and excludes private dashboards", () => {
  for (const path of [
    "https://maxxweb.in",
    "https://maxxweb.in/demos/restaurant",
    "https://maxxweb.in/demos/business",
    "https://maxxweb.in/demos/portfolio",
  ]) {
    assert.ok(sitemap.includes(path), `sitemap should include ${path}`);
  }
  assert.doesNotMatch(sitemap, /\/admin|\/client/);
});

test("site metadata defines canonical origin and social sharing metadata", () => {
  assert.match(metadata, /metadataBase:\s*new URL\(["']https:\/\/maxxweb\.in["']\)/);
  assert.match(metadata, /alternates:\s*\{\s*canonical:/);
  assert.match(metadata, /openGraph:/);
});
