"use client";

import Link from "next/link";
import { memo, useEffect, useMemo, useState, useSyncExternalStore } from "react";
import { formatPlaygroundUpdateLabel, RELATIVE_UPDATE_WINDOW_MS } from "@/lib/playground-update-label";
import { experimentalLessons, selectExperiments } from "@/lib/experimental-lessons";
import { useLearningProgress } from "@/lib/learning-progress-store";

import { selectCatalogue, unpackHomeCatalogue, type PackedHomeCatalogue, type HomePlaygroundCard } from "@/lib/home-catalogue";

type HomePageProps = {
  catalogue: PackedHomeCatalogue;
  learningPathIds: string[];
  learningPathTitles: string[];
  phaseQuestions: string[];
  version: string;
};

// Keep the initial catalog static. Restore path filters on hydration and Back.
function subscribeToFilters(refresh: () => void) {
  window.addEventListener("popstate", refresh);
  window.addEventListener("catalog-filters", refresh);
  return () => {
    window.removeEventListener("popstate", refresh);
    window.removeEventListener("catalog-filters", refresh);
  };
}

function updateFilters(path: string | undefined, availableOnly: boolean) {
  const url = new URL(window.location.href);
  if (path) url.searchParams.set("path", path);
  else url.searchParams.delete("path");
  if (availableOnly) url.searchParams.set("available", "1");
  else url.searchParams.delete("available");
  if (url.href === window.location.href) return;
  window.history.replaceState(null, "", url);
  window.dispatchEvent(new Event("catalog-filters"));
}

export function HomePage({ catalogue, learningPathIds, learningPathTitles, phaseQuestions, version }: HomePageProps) {
  const playgrounds = useMemo(() => unpackHomeCatalogue(catalogue), [catalogue]);
  const [query, setQuery] = useState("");
  const search = useSyncExternalStore(subscribeToFilters, () => window.location.search, () => "");
  const params = new URLSearchParams(search);
  const selectedPath = learningPathIds.indexOf(params.get("path") ?? "");
  const availableOnly = params.get("available") === "1";
  const [sortOrder, setSortOrder] = useState<"curriculum" | "updated">("curriculum");
  const [now, setNow] = useState<number | null>(null);
  const [recallGoals, setRecallGoals] = useState<Record<string, string> | null>(null);
  const progress = useLearningProgress(learningPathIds);
  const hasTransferHistory = Object.keys(progress.transfers).length > 0;
  const dueRecall = now === null ? [] : Object.entries(progress.transfers)
    .filter(([slug, time]) => now - time >= 86_400_000 && playgrounds.some(card =>
      card.status === "live" && (card.slug === slug || card.chapters.some(chapter => chapter.slug === slug))))
    .sort((a, b) => a[1] - b[1])
    .slice(0, 3);
  const hasDueRecall = dueRecall.length > 0;

  useEffect(() => {
    const refresh = () => {
      const time = Date.now();
      const needsClock = hasTransferHistory || playgrounds.some(({ status, lastUpdated }) => {
        if (status !== "live" || !lastUpdated) return false;
        const age = time - Date.parse(lastUpdated);
        return age >= 0 && age <= RELATIVE_UPDATE_WINDOW_MS;
      });
      // Calendar dates stay stable until there is a relative date or recall to show.
      setNow(needsClock ? time : null);
    };
    const initialRefresh = window.setTimeout(refresh, 0);
    const interval = window.setInterval(refresh, 60_000);
    return () => {
      window.clearTimeout(initialRefresh);
      window.clearInterval(interval);
    };
  }, [hasTransferHistory, playgrounds]);

  useEffect(() => {
    if (!hasDueRecall || recallGoals !== null) return;
    const controller = new AbortController();
    void fetch("/recall-prompts.json", { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error("Could not load recall prompts.");
        return response.json() as Promise<Record<string, string>>;
      })
      .then(
        (goals) => { if (!controller.signal.aborted) setRecallGoals(goals); },
        () => { if (!controller.signal.aborted) setRecallGoals({}); },
      );
    return () => controller.abort();
  }, [hasDueRecall, recallGoals]);

  const updateLabels = useMemo(() => {
    const labels = new Map<string, string | null>();
    for (const { status, lastUpdated } of playgrounds) {
      if (status === "live" && lastUpdated && !labels.has(lastUpdated)) {
        labels.set(lastUpdated, formatPlaygroundUpdateLabel(lastUpdated, now));
      }
    }
    return labels;
  }, [now, playgrounds]);

  const { visible: visiblePlaygrounds, pathIndex, pathCards } = useMemo(
    () => selectCatalogue(playgrounds, learningPathTitles, { selectedPath, query, availableOnly, sortOrder }),
    [playgrounds, learningPathTitles, selectedPath, query, availableOnly, sortOrder],
  );
  const experiments = selectExperiments(query, pathIndex);
  const experimentCount = pathIndex < 0 ? experimentalLessons.length : 0;
  const visibleCount = visiblePlaygrounds.length + experiments.length;
  const pathId = learningPathIds[pathIndex];
  const phaseQuestion = phaseQuestions[pathIndex - 1];
  const pathOptions = learningPathTitles.map((title, index) =>
    <option key={learningPathIds[index]} value={index}>{title}</option>);
  const available = pathCards.filter(card => card.status === "live");
  const passed = available.filter(card => card.chapters.length
    ? card.chapters.every(chapter => progress.testPasses[chapter.slug])
    : progress.testPasses[card.slug]);

  return (
    <main className="min-h-screen bg-[#f7faff] px-4 py-5 text-slate-950 sm:px-6 lg:px-10">
      <div className="mx-auto flex min-h-[calc(100vh-2.5rem)] w-full max-w-7xl flex-col gap-8">
        <header className="relative flex flex-col gap-5 border-b border-blue-100 pb-6 md:flex-row md:items-end md:justify-between">
          <a
            href="https://github.com/tsilva/aigrounds"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open AI Grounds on GitHub"
            className="absolute top-0 right-0 flex size-11 items-center justify-center rounded-lg border border-blue-100 bg-white text-slate-700 shadow-[0_12px_30px_rgba(79,70,229,0.08)] transition hover:border-indigo-200 hover:text-slate-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="size-5"
              fill="currentColor"
            >
              <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.38 7.86 10.9.58.1.79-.25.79-.56v-2.01c-3.2.7-3.88-1.38-3.88-1.38-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.71.08-.71 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a10.9 10.9 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.69 5.4-5.25 5.68.41.36.78 1.06.78 2.14v3.04c0 .31.21.67.79.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
            </svg>
          </a>

          <div className="min-w-0 pr-14 md:pr-0">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-indigo-600">
              AI Grounds
            </p>
            <h1 className="mt-2 text-5xl leading-none font-semibold text-slate-950 sm:text-6xl">
              AI Grounds
            </h1>
            <p className="mt-3 max-w-2xl text-base leading-7 text-slate-600">
              Start with 60 foundations across eight phases, or choose a specialization.
            </p>
          </div>

          <label className="w-full max-w-md md:self-end">
            <span className="sr-only">Search playgrounds</span>
            <input
              type="search"
              value={query}
              onChange={event => {
                const value = event.target.value;
                setQuery(value);
                if (selectedPath < 0 || learningPathTitles[selectedPath].toLowerCase() === query.trim().toLowerCase()) {
                  const match = learningPathTitles.findIndex(title => title.toLowerCase() === value.trim().toLowerCase());
                  updateFilters(learningPathIds[match], availableOnly);
                }
              }}
              placeholder="Search playgrounds"
              className="h-12 w-full rounded-xl border border-blue-200 bg-white px-4 font-mono text-sm text-slate-900 shadow-[0_12px_30px_rgba(79,70,229,0.08)] transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
            />
          </label>
        </header>

        {hasDueRecall && <section aria-label="Recall practice" className="rounded-xl border border-blue-100 bg-white p-5">
          <h2 className="text-lg font-semibold">Recall an earlier idea</h2>
          <p className="mt-1 text-sm text-slate-600">Explain one idea from memory before reopening its experiment.</p>
          {dueRecall.map(([slug]) => {
            const lesson = playgrounds.find(item => item.slug === slug || item.chapters.some(chapter => chapter.slug === slug));
            if (!lesson) return null;
            const chapter = lesson.chapters.find(chapter => chapter.slug === slug);
            const title = chapter?.title ?? lesson.title;
            const goal = lesson.chapters.length && !chapter ? undefined : recallGoals?.[slug];
            return <div key={slug} className="mt-3 border-t border-blue-100 pt-3 text-sm">
              <p className="font-semibold">{title}</p>
              <p className="mt-1">From memory: {goal ?? "Explain what you changed, what changed as a result, and why."}</p>
              <Link href={`/playgrounds/${slug}`} className="mt-2 inline-block text-indigo-700! underline! underline-offset-2">Revisit the experiment →</Link>
            </div>;
          })}
        </section>}

        <div className="flex flex-wrap items-center gap-4">
          <label className="flex min-w-0 flex-1 basis-72 flex-col gap-1 text-sm font-medium">
            Learning path
            <select
              value={pathIndex}
              onChange={event => {
                updateFilters(learningPathIds[Number(event.target.value)], availableOnly);
                setQuery("");
                setSortOrder("curriculum");
              }}
              className="min-h-11 w-full rounded-xl border border-blue-200 bg-white px-3 text-slate-900"
            >
              <option value={-1}>All playgrounds</option>
              {pathOptions[0]}
              <optgroup label="Foundation phases">
                {pathOptions.slice(1, phaseQuestions.length + 1)}
              </optgroup>
              <optgroup label="Specializations">
                {pathOptions.slice(phaseQuestions.length + 1)}
              </optgroup>
            </select>
          </label>
          <label className="flex min-h-11 items-center gap-2 self-end text-sm font-medium">
            <input type="checkbox" className="size-4 accent-indigo-600" checked={availableOnly}
              onChange={event => updateFilters(pathId, event.target.checked)} />
            Available now
          </label>
          <div role="group" aria-label="Sort playgrounds" className="flex flex-wrap self-end items-center gap-1 rounded-xl border border-blue-200 bg-white p-1">
            {([
              ["curriculum", "Curriculum order"],
              ["updated", "Last updated"],
            ] as const).map(([value, label]) => (
              <button
                key={value}
                type="button"
                aria-pressed={sortOrder === value}
                onClick={() => setSortOrder(value)}
                className={`rounded-lg px-3 py-2 text-sm font-medium transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 ${
                  sortOrder === value
                    ? "bg-indigo-50 text-indigo-700!"
                    : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <p role="status" aria-atomic="true" className="-mt-4 text-sm text-slate-600">
          {phaseQuestion && <strong className="mb-1 block text-base text-slate-950">{phaseQuestion}</strong>}
          Showing {visibleCount} of {pathCards.length + experimentCount} · {available.length + experimentCount} available
          {pathId && <span> · {passed.length} passed in this path</span>}
        </p>
        {visiblePlaygrounds.length > 0 && <section aria-label="Playgrounds" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {visiblePlaygrounds.map((playground) => {
            const updateLabel = playground.status === "live" && playground.lastUpdated
              ? updateLabels.get(playground.lastUpdated) ?? null
              : null;
            return <PlaygroundTile key={playground.slug} playground={playground} pathId={pathId} updateLabel={updateLabel} progress={progress} />;
          })}
        </section>}

        {experiments.length > 0 && (
          <section id="experimental-lessons" aria-labelledby="experimental-title" className="scroll-mt-6 border-t border-blue-100 pt-7">
            <h2 id="experimental-title" className="text-3xl font-semibold tracking-tight">Experimental lessons</h2>
            <p className="mt-2 text-base text-slate-600">Try new ways to explore AI outside the learning paths.</p>
            <div className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {experiments.map(lesson => (
                <Link
                  key={lesson.slug}
                  href={`/experimental/${lesson.slug}`}
                  prefetch={false}
                  className="catalog-card catalog-card--live"
                >
                  <div className="catalog-card-header">
                    <p className="catalog-card-tag">{lesson.tag}</p>
                    <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5 text-indigo-600" fill="none" stroke="currentColor" strokeWidth="2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4 12h16m-7-7 7 7-7 7" />
                    </svg>
                  </div>
                  <h3 className="catalog-card-title">{lesson.title}</h3>
                  <p className="catalog-card-outcome">{lesson.summary}</p>
                  {progress.testPasses[lesson.slug] && <p className="mt-2 text-xs font-semibold text-emerald-700!">Test passed · 100%</p>}
                </Link>
              ))}
            </div>
          </section>
        )}

        {visibleCount === 0 ? (
          <div className="rounded-xl border border-dashed border-blue-200 bg-white px-5 py-8 text-center text-sm text-slate-500">
            {availableOnly && available.length === 0
              ? "All lessons in this path are planned. Clear Available now to see the roadmap."
              : "No playgrounds match these filters."}
          </div>
        ) : null}

        <footer className="mt-auto border-t border-blue-100 pt-5 font-mono text-xs text-slate-500">
          v{version}
        </footer>
      </div>
    </main>
  );
}

const PlaygroundTile = memo(function PlaygroundTile({ playground, pathId, updateLabel, progress }: {
  pathId?: string;
  playground: HomePlaygroundCard;
  updateLabel: string | null;
  progress: ReturnType<typeof useLearningProgress>;
}) {
  const isComingSoon = playground.status === "coming-soon";
  const chapters = playground.chapters.length ? playground.chapters.map(chapter => chapter.slug) : [playground.slug];
  const checked = chapters.filter(slug => progress.transfers[slug]).length;
  const reviewedCount = chapters.filter(slug => progress.reviewed.includes(slug)).length;
  const content = (
    <>
      <div className="catalog-card-header">
        <div>
          <p className="catalog-card-level">
            {playground.level}
          </p>
          <h2 className="catalog-card-title">
            {playground.title}
          </h2>
        </div>
        {!playground.reference && (pathId || playground.level !== "Specialization") && <span className="catalog-card-step">{String(playground.step).padStart(2, "0")}</span>}
      </div>

      <div className="catalog-card-tags">
        <p className="catalog-card-tag">
          {playground.tag}
        </p>
        {isComingSoon ? (
          <span className="catalog-card-soon">
            coming soon
          </span>
        ) : null}
      </div>
      <p className="catalog-card-outcome">
        {playground.outcome}.
      </p>
      {!isComingSoon && <p className="catalog-card-duration">{playground.duration}</p>}
      {chapters.every(slug => progress.testPasses[slug]) && <p className="mt-2 text-xs font-semibold text-emerald-700!">Test passed · 100%</p>}
      {checked > 0 ? <p className="mt-2 text-xs font-medium text-indigo-700!">{checked}/{chapters.length} transfer checks explained</p> : reviewedCount > 0 ? <p className="mt-2 text-xs text-slate-500">{chapters.length > 1 ? `${reviewedCount}/${chapters.length} chapters marked reviewed` : "Marked reviewed"}</p> : chapters.some(slug => progress.visited.includes(slug)) ? <p className="mt-2 text-xs text-slate-500">Visited</p> : null}
      {!isComingSoon ? (
        <p className="catalog-card-updated">
          {playground.lastUpdated && updateLabel ? (
            <>
              Updated{" "}
              <time dateTime={playground.lastUpdated} title={new Date(playground.lastUpdated).toUTCString()}>
                {updateLabel}
              </time>
            </>
          ) : "Update date unavailable"}
        </p>
      ) : null}
    </>
  );

  if (!isComingSoon) {
    return (
      <Link
        href={pathId ? { pathname: "/playgrounds/" + playground.slug, query: { path: pathId } } : "/playgrounds/" + playground.slug}
        prefetch={false}
        className="group catalog-card catalog-card--live"
      >
        {content}
      </Link>
    );
  }

  return <article className="group catalog-card catalog-card--planned">{content}</article>;
});
