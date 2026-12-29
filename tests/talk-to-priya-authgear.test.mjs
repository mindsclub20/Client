import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const auth = await readFile(new URL("../public/js/auth.js", import.meta.url), "utf8");

test("Talk to Priya sends visitors to the Authgear sign-in start route", () => {
  assert.match(auth, /AUTHGEAR_START\s*=\s*["']\/api\/auth\/authgear\/start["']/);
  assert.match(auth, /talk\s+to\s+priya/i);
  assert.match(auth, /addEventListener\(["']click["'][\s\S]*?true\)/);
});
