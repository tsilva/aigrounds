import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, mkdtempSync, readFileSync, rmSync, symlinkSync } from "node:fs";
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

test("the hosted publisher is bound to the AIGrounds release and its cache checks", () => {
  const workflow = readFileSync(".github/workflows/production-delivery.yml", "utf8");
  const publish = workflow.split("\n  publish:\n")[1].split("\n  invalidate:")[0];
  assert.match(publish, /uses: tsilva\/\.github\/\.github\/workflows\/broker-next\.yml@[a-f0-9]{40}\s/);
  assert.doesNotMatch(workflow, /VERCEL_TOKEN|secrets:\s*inherit/);
  assert.ok(publish.includes("needs.eligibility.outputs.publish == 'true'"));
  assert.ok(publish.includes("project_name: aigrounds"));
  assert.ok(publish.includes('production_domains: \'["aigrounds.tsilva.eu"]\''));
  assert.ok(publish.includes("cache-contract: true"));
  assert.ok(publish.includes("purge-homepage: true"));
  assert.equal(existsSync(".github/workflows/public-asset-receipt.yml"), false);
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
