import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const page = await readFile(new URL("../app/page.tsx", import.meta.url), "utf8");
const layout = await readFile(new URL("../app/layout.tsx", import.meta.url), "utf8");
const css = await readFile(new URL("../app/globals.css", import.meta.url), "utf8");
const source = `${page}\n${layout}`;
const sourceUnderTest = process.env.TEST_LEGACY_WORDMARK === "1"
  ? source.replace("ALEX <span>RIVERA</span>", "MARA <span>ELLIS</span>")
  : source;

assert.match(sourceUnderTest, /className="wordmark"[^<]*>ALEX <span>RIVERA<\/span><\/a>/);
assert.match(sourceUnderTest, /aria-label="Email Alex Rivera"/);
assert.match(sourceUnderTest, /© 2024 Alex Rivera/);
assert.match(sourceUnderTest, /title: "Alex Rivera — Photographer"/);
assert.doesNotMatch(sourceUnderTest, /\bMara\b|\bEllis\b/i);

const mailtos = [...page.matchAll(/mailto:([^" ]+)/g)].map(([, address]) => address);
assert.deepEqual(mailtos, ["hello@example.com", "hello@example.com", "hello@example.com"]);
assert.match(page, /hello@example\.com <ArrowUpRight/);
assert.match(page, /IntersectionObserver/);
assert.match(page, /aria-current=\{activeSection === "work" \? "page"/);
assert.match(page, /aria-current=\{activeSection === "about" \? "page"/);
assert.match(page, /aria-current=\{activeSection === "contact" \? "page"/);
assert.match(css, /\.nav-links a\[aria-current="page"\]/);
assert.match(css, /:active/);

// Theme accessibility and motion guardrails
assert.match(css, /--page-bg:\s*#050A18/);
assert.match(css, /--accent:\s*#2878FF/);
assert.match(css, /:focus-visible/);
assert.match(css, /prefers-reduced-motion/);
assert.match(css, /overflow-x:\s*hidden/);
assert.match(css, /color-scheme:\s*dark/);
