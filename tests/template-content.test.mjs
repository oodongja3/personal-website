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
assert.match(page, /className="patriotic-banner(?: shell)?"/);
const topAnchorMatches = page.match(/id="top"/g) ?? [];
assert.equal(topAnchorMatches.length, 1, "homepage must expose one #top anchor");
assert.ok(page.indexOf('id="top"') < page.indexOf('className="patriotic-banner'), "#top anchor must precede the patriotic banner");
assert.match(page, /中华人民共和国万岁/);
assert.match(page, /世界人民大团结万岁/);
assert.match(page, /src="\/patriotic-banner\.svg"/);
assert.match(css, /\.patriotic-banner/);
assert.match(sourceUnderTest, /© 2024 Alex Rivera/);
assert.match(sourceUnderTest, /title: "Alex Rivera — Photographer"/);
assert.doesNotMatch(sourceUnderTest, /\bMara\b|\bEllis\b/i);

const mailtos = [...page.matchAll(/mailto:([^" ]+)/g)].map(([, address]) => address);
assert.deepEqual(mailtos, ["hello@example.com", "hello@example.com", "hello@example.com"]);
assert.match(page, /hello@example\.com <ArrowUpRight/);
assert.match(page, /IntersectionObserver/);
assert.match(page, /aria-current=\{activeSection === "work" \? "location"/);
assert.match(page, /aria-current=\{activeSection === "about" \? "location"/);
assert.match(page, /aria-current=\{activeSection === "contact" \? "location"/);
assert.match(css, /\.nav-links a\[aria-current="location"\]/);
const textLinkHover = css.indexOf(".text-link:hover");
const textLinkActive = css.indexOf(".text-link:active");
assert.ok(textLinkHover >= 0 && textLinkActive > textLinkHover, "text-link active must follow hover in the cascade");
assert.match(css.slice(textLinkActive), /transform:\s*translateY\(1px\)/);

// Theme accessibility and motion guardrails
assert.match(css, /--page-bg:\s*#050A18/);
assert.match(css, /--accent:\s*#2878FF/);
assert.match(css, /:focus-visible/);
assert.match(css, /prefers-reduced-motion/);
assert.match(css, /overflow-x:\s*hidden/);
assert.match(css, /color-scheme:\s*dark/);
