import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const page = await readFile(new URL("../app/page.tsx", import.meta.url), "utf8");
const layout = await readFile(new URL("../app/layout.tsx", import.meta.url), "utf8");
const source = `${page}\n${layout}`;

assert.match(source, /Alex Rivera/);
assert.match(source, /hello@example\.com/);
assert.doesNotMatch(source, /Mara Ellis|maraellis\.studio/);
assert.match(page, /mailto:hello@example\.com/);
assert.match(layout, /title: "Alex Rivera — Photographer"/);
