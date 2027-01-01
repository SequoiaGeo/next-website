import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";

const root = fileURLToPath(new URL("../", import.meta.url));

async function inspect(relative) {
  for (const entry of await readdir(path.join(root, relative), { withFileTypes: true })) {
    const name = path.join(relative, entry.name);
    assert.doesNotMatch(name, /fraunces/i);
    if (entry.isDirectory()) await inspect(name);
    else if (/\.(?:css|html|tsx?|jsx?|svg|mjs|json)$/i.test(name)) {
      assert.ok(!/fraunces/i.test(await readFile(path.join(root, name), "utf8")), name);
    }
  }
}

test("Marketing pages and standalone tools keep the retired display face out of the site", async () => {
  for (const dir of ["src", "public"]) await inspect(dir);
  assert.doesNotMatch(await readFile(path.join(root, "tailwind.config.js"), "utf8"), /fraunces/i);
  for (const name of ["src/app/globals.css", "public/scorecard-assets/check.css"]) {
    assert.match(await readFile(path.join(root, name), "utf8"), /sequoia-inter-latin\.woff2/);
  }
});
