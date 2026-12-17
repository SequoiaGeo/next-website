import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { runInNewContext } from "node:vm";
import test from "node:test";
import ts from "typescript";
import { createElement as h } from "react";

const module = { exports: {} };
const source = readFileSync(new URL("../src/lib/article-markdown.ts", import.meta.url), "utf8");
const compiled = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS } }).outputText;
runInNewContext(compiled, { exports: module.exports, module, require: createRequire(import.meta.url), URL });
const { articleMarkdown } = module.exports;
const url = "https://www.sequoiageo.com/blog/example";

test("authored HTML FAQs survive while schema and unused props stay private", () => {
  const result = articleMarkdown([
    h("p", { dangerouslySetInnerHTML: { __html: "Scope includes <strong>prep</strong>." } }),
    h("script", { dangerouslySetInnerHTML: { __html: "hidden-schema" } }),
    h("div", { "data-internal": "hidden-prop" }, "Public copy"),
  ], url);
  assert.match(result, /Scope includes <strong>prep<\/strong>\./);
  assert.match(result, /Public copy/);
  assert.doesNotMatch(result, /hidden-schema|hidden-prop/);
});

test("alternate preserves nested article text and resolves source links", () => {
  const body = h("div", null, h("h2", null, "Measure inquiries"), h("p", null, "A ", h("strong", null, "call click"), " is not a booked job. ", h("a", { href: "/proof-system" }, "Evidence")));
  const result = articleMarkdown(body, url);
  assert.match(result, /## Measure inquiries/);
  assert.match(result, /A \*\*call click\*\* is not a booked job/);
  assert.match(result, /\[Evidence\]\(https:\/\/www.sequoiageo.com\/proof-system\)/);
});

test("tables preserve cells and markdown header separator", () => {
  const result = articleMarkdown(h("table", null, h("thead", null, h("tr", null, h("th", null, "Stage"), h("th", null, "Count"))), h("tbody", null, h("tr", null, h("td", null, "Qualified"), h("td", null, 12)))), url);
  assert.match(result, /\| Stage \| Count \|/);
  assert.match(result, /\| --- \| --- \|/);
  assert.match(result, /\| Qualified \| 12 \|/);
});

test("videos and interactive forms direct readers to real destinations", () => {
  function Media() { return null; }
  const result = articleMarkdown([h(Media, { videoId: "abc", title: "Walkthrough", key: 1 }), h(Media, { key: 2 })], url);
  assert.match(result, /youtube.com\/watch\?v=abc/);
  assert.match(result, /Open the interactive content on the article/);
  assert.doesNotMatch(result, /undefined/);
});

test("definition terms remain separate and mobile-only duplicate headings are omitted", () => {
  const result = articleMarkdown(h("dl", null,
    h("dt", null, "Public sources"), h("dd", null, "Check sources."),
    h("strong", {"aria-hidden": "true"}, "Repeated header")), url);
  assert.equal(result, "**Public sources**\n\nCheck sources.");
});
