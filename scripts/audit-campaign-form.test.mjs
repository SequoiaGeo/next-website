import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const appRoot = fileURLToPath(new URL("../src/app", import.meta.url));

async function pageFiles(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];

  for (const entry of entries) {
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) files.push(...(await pageFiles(fullPath)));
    if (entry.isFile() && entry.name === "page.tsx") files.push(fullPath);
  }

  return files;
}

const auditPage = await readFile(new URL("../src/app/audit/page.tsx", import.meta.url), "utf8");
const aiAssessmentPage = await readFile(
  new URL("../src/app/ai-search-assessment/page.tsx", import.meta.url),
  "utf8",
);
const formComponent = await readFile(
  new URL("../src/components/InlineLeadForm.tsx", import.meta.url),
  "utf8",
);

test("the audit campaign asks which business should be reviewed", () => {
  assert.match(auditPage, /source="audit_page"/);
  assert.match(auditPage, /collectCompany/);
  assert.match(auditPage, /companyLabel="Business name"/);
  assert.doesNotMatch(auditPage, /companyRequired/);
});

test("the AI Search assessment asks which business should be reviewed", () => {
  assert.match(aiAssessmentPage, /source="ai_search_assessment_page"/);
  assert.match(aiAssessmentPage, /collectCompany/);
  assert.match(aiAssessmentPage, /companyLabel="Business name"/);
  assert.doesNotMatch(aiAssessmentPage, /companyRequired/);
});

test("the shared form sends company while keeping the field opt in", () => {
  assert.match(formComponent, /collectCompany = false/);
  assert.match(formComponent, /company: ""/);
  assert.match(formComponent, /\{collectCompany && \(/);
  assert.match(formComponent, /name="company"/);
  assert.doesNotMatch(formComponent, /companyRequired/);
  assert.match(formComponent, /autoComplete="organization"/);
});

test("only designated intake pages collect company details", async () => {
  const inlineFormPages = [];

  for (const filename of await pageFiles(appRoot)) {
    const source = await readFile(filename, "utf8");
    if (!source.includes("InlineLeadForm")) continue;
    inlineFormPages.push(path.relative(appRoot, filename));
    if (["hvac", "plumbing", "roofing"].some(trade => path.relative(appRoot, filename) === path.join(trade + "-seo","page.tsx"))) {
      assert.match(source, /collectCompany/);
      assert.match(source, /source="(hvac|plumbing|roofing)_seo_page"/);
      continue;
    }
    if (["page.tsx", path.join("auto-detailing-marketing","page.tsx")].includes(path.relative(appRoot, filename))) {
      assert.match(source, /collectCompany/);
      continue;
    }
    if (
      path.normalize(filename) === path.join(appRoot, "audit", "page.tsx") ||
      path.normalize(filename) === path.join(appRoot, "ai-search-assessment", "page.tsx")
    ) continue;
    assert.doesNotMatch(source, /collectCompany|companyRequired/, filename);
  }

  assert.equal(inlineFormPages.length, 16);
  // The comparison guides now use the dedicated Snapshot flow.
  assert.ok(!inlineFormPages.some(page => page.startsWith("best-") && page.includes("agencies")));
  assert.match(await readFile(path.join(appRoot,"../components/AgencyTable.tsx"), "utf8"), /href="\/ai-search-assessment#assessment-form"/);
  assert.match(await readFile(path.join(appRoot,"ai-search-assessment/page.tsx"), "utf8"), /id="assessment-form"/);
  assert.ok(inlineFormPages.includes("page.tsx"));
  assert.match(await readFile(path.join(appRoot,"page.tsx"),"utf8"), /source="homepage_top"/);
});
