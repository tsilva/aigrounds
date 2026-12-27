import { experimentalLessons, selectExperiments } from "../src/lib/experimental-lessons.ts";
import test from "node:test";
import assert from "node:assert/strict";
import { selectCatalogue, packHomeCatalogue, unpackHomeCatalogue } from "../src/lib/home-catalogue.ts";

const original = Array.from({ length: 12 }, (_, i) => ({
  step: i * 2 + 1, slug: `lesson-${i}`, title: `Title ${i}`, tag: "shared tag",
  description: `Short description ${i}.`, outcome: `Outcome ${i} with <symbols> & unicode ∇`, duration: "Ten minutes", level: "optional path",
  concepts: ["shared concept", "0", `unique ${i}`], status: i % 2 ? "coming-soon" : "live",
  lastUpdated: i % 3 ? "2026-11-12T00:00:00Z" : null,
  pathSteps: [[0, 12 - i], [1, i + 1]], chapters: i % 2 ? [{slug:`chapter-${i}`,title:`Chapter ${i}`}] : [], reference: Boolean(i % 3),
}));
test("wire representation preserves every catalogue field, sparse step and status combination", () => {
  const wire = JSON.parse(JSON.stringify(packHomeCatalogue(original)));
  assert.deepEqual(unpackHomeCatalogue(wire), original);
});
test("search matches both short card descriptions and longer lesson outcomes", () => {
  const cards = unpackHomeCatalogue(packHomeCatalogue(original));
  for (const query of ["short description 7.", "outcome 7 with"]) {
    const { visible } = selectCatalogue(cards, [], { query, selectedPath: -1, availableOnly: false, sortOrder: "curriculum" });
    assert.deepEqual(visible, [original[7]]);
  }
});
test("packing leaves caller data unchanged and supports an empty catalogue", () => {
  const saved = structuredClone(original); packHomeCatalogue(original); assert.deepEqual(original, saved);
  assert.deepEqual(unpackHomeCatalogue(packHomeCatalogue([])), []);
});

test("path search and selection use local steps, including gaps for planned lessons", () => {
  const titles = ["Test path", "Other path"];
  const filters = { selectedPath: -1, query: "", availableOnly: false, sortOrder: "curriculum" };
  const select = changes => selectCatalogue(original, titles, { ...filters, ...changes });
  const byName = select({ query: " TEST PATH " });
  assert.equal(byName.pathIndex, 0);
  assert.deepEqual(byName.visible, select({ selectedPath: 0 }).visible);
  assert.deepEqual(byName.visible.map(card => card.slug), original.map(card => card.slug).reverse());
  const live = select({ selectedPath: 0, availableOnly: true });
  assert.deepEqual(live.visible.map(card => card.step), [2, 4, 6, 8, 10, 12]);
  assert.deepEqual(select({ selectedPath: 1, query: "chapter 3" }).visible.map(card => card.step), [4]);
  assert.deepEqual(select({}).visible, original);
  assert.equal(select({ selectedPath: 0, sortOrder: "updated" }).visible[0].status, "live");
});

test("Foundations retains phase labels and a single phase uses local numbering", () => {
  const cards = original.slice(0, 3).map((card, i) => ({
    ...card, level: i === 0 ? "Phase 1. Data" : "Phase 2. Uncertainty",
    pathSteps: i === 0 ? [[0, 1]] : [[0, i + 1], [1, i]],
  }));
  const titles = ["Foundations", "2. Uncertainty"];
  const view = (selectedPath, availableOnly) => selectCatalogue(cards, titles, {
    selectedPath, availableOnly, query: "", sortOrder: "curriculum",
  }).visible;
  assert.deepEqual(view(0, false).map(card => card.level), cards.map(card => card.level));
  assert.deepEqual(view(0, true).map(card => card.step), [1, 3]);
  assert.deepEqual(view(1, true).map(card => card.step), [2]);
});

test("experiments remain searchable outside the numbered learning paths", () => {
  const all = selectExperiments("", -1);
  assert.deepEqual(all, experimentalLessons);
  for (const query of [" EXPERIMENTAL ", "tensor ops", "Transformer Forward Pass", "attention"]) {
    assert.ok(selectExperiments(query, -1).some(card => card.slug === "transformer-forward-pass"));
  }
  assert.deepEqual(selectExperiments("unrelated search", -1), []);
  assert.deepEqual(selectExperiments("", 0), []);
  assert.deepEqual(selectExperiments("transformer", 1), []);
});

test("the full path shows every matching lesson in update order with planned lessons last", () => {
  const { visible } = selectCatalogue(original, ["Test path", "Other path"], {
    selectedPath: 0, query: "", availableOnly: false, sortOrder: "updated",
  });
  assert.equal(visible.length, original.length);
  assert.deepEqual(visible.map(card => card.slug).sort(), original.map(card => card.slug).sort());
  const liveCount = original.filter(card => card.status === "live").length;
  assert.ok(visible.slice(0, liveCount).every(card => card.status === "live"));
});

test("the public build contains live and planned cards, dates and no tutor records", async () => {
  const { generateHomeCatalogue } = await import("../scripts/generate-home-catalogue.mjs");
  const dates = { "mean-median-mode": "2026-01-03T00:00:00Z" };
  const wire = JSON.parse(JSON.stringify(await generateHomeCatalogue(dates)));
  const cards = unpackHomeCatalogue(wire);
  const first = cards.find(card => card.slug === "mean-median-mode");
  assert.equal(first.status, "live");
  assert.equal(first.lastUpdated, dates[first.slug]);
  assert.ok(cards.some(card => card.status === "coming-soon"));
  assert.equal(new Set(cards.map(card => card.slug)).size, cards.length);
  assert.deepEqual(packHomeCatalogue(cards), wire);
  assert.doesNotMatch(JSON.stringify(wire), /"tutorPlan"|"learningGoals"/);
});
