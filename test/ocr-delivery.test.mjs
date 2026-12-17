import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { mkdtempSync, readFileSync, rmSync, symlinkSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

test("OCR worker pins the exact WASM binary only in R2 builds", t => {
  const cwd = mkdtempSync(join(tmpdir(), "ocr-delivery-"));
  t.after(() => rmSync(cwd, { recursive: true, force: true }));
  for (const path of ["node_modules", "src"]) symlinkSync(resolve(path), join(cwd, path), "dir");
  const path = "ocr-line-detection/vendor/ort-wasm-simd-threaded.wasm";
  for (const enabled of ["true", "false"]) {
    execFileSync(process.execPath, [resolve("scripts/prepare-ocr-assets.mjs")], {
      cwd, env: { NEXT_R2: enabled },
    });
    const worker = readFileSync(join(cwd, "public/ocr-line-detection/runtime/inference-worker.js"), "utf8");
    const digest = createHash("sha256").update(readFileSync(join(cwd, "public", path))).digest("hex");
    const url = "https://assets-aigrounds.tsilva.eu/site-assets/" + digest + "/" + path + "?v=" + digest;
    assert.equal(worker.includes(url), enabled === "true");
    assert.equal(worker.includes("assets-aigrounds.tsilva.eu"), enabled === "true");
    assert.ok(worker.includes("importScripts('/ocr-line-detection/vendor/ort.wasm.min.js')"));
  }
});

test("the owner receipt is scoped to this repository and the successful storage attempt", () => {
  const workflow = readFileSync(".github/workflows/public-asset-receipt.yml", "utf8");
  assert.ok(workflow.includes('run-name: R2 ${{ inputs.run_id }}-${{ inputs.attempt }} ${{ inputs.manifest }}'));
  assert.ok(workflow.includes('"$GITHUB_REPOSITORY_ID" == 1176162073'));
  assert.ok(workflow.includes('api="repos/tsilva/aigrounds/actions/runs/$RELEASE"'));
  assert.ok(workflow.includes('"$attempt" == "$EXPECTED_ATTEMPT"'));
  assert.match(workflow, /Publish and verify immutable storage"[\s\S]*?\.conclusion == "success"/);
  assert.ok(workflow.includes('name="public-assets-$RELEASE-$attempt-$DIGEST"'));
  assert.doesNotMatch(workflow, /actions\/checkout|id-token: write/);
});

test("the homepage and first lesson share hashed fonts and same-origin chalkboard artwork", () => {
  const brand = readFileSync("src/app/grounds-brand.tsx", "utf8");
  const names = [...brand.matchAll(/src: "\.\/catalog\/([a-f0-9]{16})\.woff2"/g)];
  assert.equal(names.length, 2);
  for (const [, hash] of names) {
    const bytes = readFileSync("src/app/catalog/" + hash + ".woff2");
    assert.equal(createHash("sha256").update(bytes).digest("hex").slice(0, 16), hash);
  }
  for (const view of ["src/app/catalog/featured-lesson.tsx", "src/modules/mean-median-mode/Scoreboard.tsx"]) {
    assert.match(readFileSync(view, "utf8"), /<ChalkboardArt\b/);
  }
  const art = brand.match(/src="(\/lesson-assets\/chalkboard\.([a-f0-9]{16})\.webp)"/);
  assert.ok(art);
  assert.equal(createHash("sha256").update(readFileSync("public" + art[1])).digest("hex").slice(0, 16), art[2]);
  assert.doesNotMatch(readFileSync("src/app/catalog.css", "utf8"), /url\([^)]*chalkboard/);
});
