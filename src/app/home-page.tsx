"use client";

import Link from "next/link";
import { memo, useRef, useEffect, useMemo, useState, useSyncExternalStore } from "react";
import { formatPlaygroundUpdateLabel, RELATIVE_UPDATE_WINDOW_MS } from "@/lib/playground-update-label";
import { experimentalLessons, selectExperiments } from "@/lib/experimental-lessons";
import { useLearningProgress } from "@/lib/learning-progress-store";

import localFont from "next/font/local";
import { ArrowRightIcon, ChevronDownIcon, MagnifyingGlassIcon } from "@heroicons/react/24/outline";
import { CatalogFooter, CatalogHeader } from "./catalog/header";
import { FeaturedLesson } from "./catalog/featured-lesson";
import { LessonArt } from "./catalog/lesson-art";
import { PathPicker } from "./catalog/path-picker";
import {
  cataloguePage,
  selectCatalogue,
  unpackHomeCatalogue,
  type PackedHomeCatalogue,
  type HomePlaygroundCard,
} from "@/lib/home-catalogue";

// Production accepts 16-character content hashes for Next font names.
const nunito = localFont({ src: "./catalog/fade5791d7a66f22.woff2", weight: "200 1000", variable: "--catalog-body" });
const caveat = localFont({ src: "./catalog/1c1cfd990e0a8458.woff2", weight: "700", variable: "--catalog-chalk" });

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

function updateFilters(changes: {
  path?: string;
  available?: string;
  sort?: string;
  page?: string;
  q?: string;
}) {
  const url = new URL(window.location.href);
  // New filters always start at the beginning of their results.
  url.searchParams.delete("page");
  for (const [key, value] of Object.entries(changes)) {
    if (value) url.searchParams.set(key, value);
    else url.searchParams.delete(key);
  }
  if (url.href === window.location.href) return;
  window.history.replaceState(null, "", url);
  window.dispatchEvent(new Event("catalog-filters"));
}

export function HomePage({
  catalogue,
  learningPathIds,
  learningPathTitles,
  phaseQuestions,
  version,
}: HomePageProps) {
  const playgrounds = useMemo(() => unpackHomeCatalogue(catalogue), [catalogue]);
  const heading = useRef<HTMLHeadingElement>(null);
  const search = useSyncExternalStore(
    subscribeToFilters,
    () => window.location.search,
    () => "",
  );
  const { query, selectedPath, availableOnly, sortOrder, requestedPage, selection } = useMemo(() => {
    const params = new URLSearchParams(search);
    const filters = {
      selectedPath: learningPathIds.indexOf(params.get("path") ?? ""),
      availableOnly: params.get("available") === "1",
      sortOrder: params.get("sort") === "updated" ? "updated" : "curriculum",
      query: params.get("q") ?? "",
    } as const;
    return {
      ...filters,
      requestedPage: Number(params.get("page")),
      selection: selectCatalogue(playgrounds, learningPathTitles, filters),
    };
  }, [search, learningPathIds, learningPathTitles, playgrounds]);
  const { visible: visiblePlaygrounds, pathIndex, pathCards } = selection;
  const [now, setNow] = useState<number | null>(null);
  const [recallGoals, setRecallGoals] = useState<Record<string, string> | null>(null);
  const progress = useLearningProgress(learningPathIds);
  const hasTransferHistory = Object.keys(progress.transfers).length > 0;
  const dueRecall =
    now === null
      ? []
      : Object.entries(progress.transfers)
          .filter(
            ([slug, time]) =>
              now - time >= 86_400_000 &&
              playgrounds.some(
                (card) =>
                  card.status === "live" &&
                  (card.slug === slug || card.chapters.some((chapter) => chapter.slug === slug)),
              ),
          )
          .sort((a, b) => a[1] - b[1])
          .slice(0, 3);
  const hasDueRecall = dueRecall.length > 0;

  useEffect(() => {
    const refresh = () => {
      const time = Date.now();
      const needsClock =
        hasTransferHistory ||
        playgrounds.some(({ status, lastUpdated }) => {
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
        (goals) => {
          if (!controller.signal.aborted) setRecallGoals(goals);
        },
        () => {
          if (!controller.signal.aborted) setRecallGoals({});
        },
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

  const experiments = selectExperiments(query, pathIndex);
  const experimentCount = pathIndex < 0 ? experimentalLessons.length : 0;
  const visibleCount = visiblePlaygrounds.length + experiments.length;
  const pathId = learningPathIds[pathIndex];
  const phaseQuestion = phaseQuestions[pathIndex - 1];
  const available = pathCards.filter((card) => card.status === "live");
  const passed = available.filter((card) =>
    card.chapters.length
      ? card.chapters.every((chapter) => progress.testPasses[chapter.slug])
      : progress.testPasses[card.slug],
  );

  const { page, pages, items } = cataloguePage(visiblePlaygrounds, requestedPage);
  const totalAvailable =
    playgrounds.filter((card) => card.status === "live").length + experimentalLessons.length;

  function changePage(next: number) {
    updateFilters({ page: next === 1 ? undefined : String(next) });
    heading.current?.focus({ preventScroll: true });
    heading.current?.scrollIntoView({ block: "start" });
  }

  function searchLessons(value: string) {
    const exactPath = learningPathTitles.findIndex(
      (title) => title.toLowerCase() === value.trim().toLowerCase(),
    );
    const searchingPaths =
      selectedPath < 0 || learningPathTitles[selectedPath].toLowerCase() === query.trim().toLowerCase();
    updateFilters({ q: value, path: searchingPaths ? learningPathIds[exactPath] : pathId });
  }

  return (
    <main id="grounds" className={nunito.variable + " " + caveat.variable}>
      <div className="catalog-wrap">
        <CatalogHeader available={totalAvailable} />
        <div className="catalog-layout">
          <PathPicker
            titles={learningPathTitles}
            phases={phaseQuestions.length}
            selected={pathIndex}
            onSelect={(index) =>
              updateFilters({ path: learningPathIds[index], sort: undefined, q: undefined })
            }
          />
          <div className="catalog-main">
            {pathIndex < 0 && !query.trim() && page === 1 && <FeaturedLesson />}

            {hasDueRecall && (
              <section aria-label="Recall practice" className="catalog-recall catalog-panel">
                <h2>Recall an earlier idea</h2>
                <p>Explain one idea from memory before reopening its experiment.</p>
                {dueRecall.map(([slug]) => {
                  const lesson = playgrounds.find(
                    (item) => item.slug === slug || item.chapters.some((chapter) => chapter.slug === slug),
                  );
                  if (!lesson) return null;
                  const chapter = lesson.chapters.find((chapter) => chapter.slug === slug);
                  const title = chapter?.title ?? lesson.title;
                  const goal = lesson.chapters.length && !chapter ? undefined : recallGoals?.[slug];
                  return (
                    <div key={slug}>
                      <p>{title}</p>
                      <p>
                        From memory: {goal ?? "Explain what you changed, what changed as a result, and why."}
                      </p>
                      <Link href={`/playgrounds/${slug}`}>Revisit the experiment →</Link>
                    </div>
                  );
                })}
              </section>
            )}

            <div className="catalog-head">
              <h2 tabIndex={-1} ref={heading}>
                {learningPathTitles[pathIndex] ?? "All playgrounds"}
              </h2>
              <label className="catalog-search">
                <MagnifyingGlassIcon width={18} />
                <input
                  type="search"
                  aria-label="Search playgrounds"
                  placeholder="Search playgrounds"
                  value={query}
                  onChange={(event) => searchLessons(event.target.value)}
                />
              </label>
            </div>
            {phaseQuestion && <p className="catalog-question">{phaseQuestion}</p>}
            <div className="catalog-tools">
              <output aria-live="polite">
                {visibleCount === pathCards.length + experimentCount
                  ? visibleCount + (visibleCount === 1 ? " lesson" : " lessons")
                  : visibleCount + " of " + (pathCards.length + experimentCount)}
                {" · "}{available.length + experimentCount} available
                {pathId && <span> · {passed.length} passed in this path</span>}
              </output>
              <label className="catalog-check">
                <input
                  type="checkbox"
                  checked={availableOnly}
                  onChange={(event) => updateFilters({ available: event.target.checked ? "1" : undefined })}
                />
                Available now
              </label>
              <label className="catalog-sort">
                <select
                  aria-label="Sort playgrounds"
                  value={sortOrder}
                  onChange={(event) =>
                    updateFilters({ sort: event.target.value === "updated" ? "updated" : undefined })
                  }
                >
                  <option value="curriculum">Curriculum order</option>
                  <option value="updated">Last updated</option>
                </select>
                <ChevronDownIcon width={15} />
              </label>
            </div>

            {items.length > 0 && (
              <section aria-label="Playgrounds" className="catalog-grid">
                {items.map((playground) => (
                  <PlaygroundTile
                    key={playground.slug}
                    playground={playground}
                    pathId={pathId}
                    updateLabel={
                      playground.lastUpdated ? (updateLabels.get(playground.lastUpdated) ?? null) : null
                    }
                    progress={progress}
                  />
                ))}
              </section>
            )}
            {pages > 1 && (
              <nav className="catalog-pager" aria-label="Catalogue pages">
                <button disabled={page === 1} onClick={() => changePage(page - 1)}>
                  ← Previous
                </button>
                <select
                  aria-label="Page"
                  value={page}
                  onChange={(event) => changePage(Number(event.target.value))}
                >
                  {Array.from({ length: pages }, (_, i) => (
                    <option key={i} value={i + 1}>
                      {i + 1} of {pages}
                    </option>
                  ))}
                </select>
                <button disabled={page === pages} onClick={() => changePage(page + 1)}>
                  Next →
                </button>
              </nav>
            )}

            {experiments.length > 0 && (
              <section id="experimental-lessons" aria-labelledby="experimental-title">
                <h2 id="experimental-title">Experimental lessons</h2>
                {experiments.map((lesson) => (
                  <Link
                    key={lesson.slug}
                    href={"/experimental/" + lesson.slug}
                    prefetch={false}
                    className="catalog-experiment catalog-panel"
                  >
                    <div>
                      <h3>{lesson.title}</h3>
                      <p>{lesson.summary}</p>
                      {progress.testPasses[lesson.slug] && <strong>Test passed · 100%</strong>}
                    </div>
                    <ArrowRightIcon width={22} />
                  </Link>
                ))}
              </section>
            )}
            {visibleCount === 0 && (
              <p className="catalog-empty">
                {availableOnly && available.length === 0
                  ? "All lessons in this path are planned. Clear Available now to see the roadmap."
                  : "No playgrounds match these filters."}
              </p>
            )}
          </div>
        </div>
        <CatalogFooter version={version} />
      </div>
    </main>
  );
}

const PlaygroundTile = memo(function PlaygroundTile({
  playground,
  pathId,
  updateLabel,
  progress,
}: {
  pathId?: string;
  playground: HomePlaygroundCard;
  updateLabel: string | null;
  progress: ReturnType<typeof useLearningProgress>;
}) {
  const planned = playground.status === "coming-soon";
  const chapters = playground.chapters.length
    ? playground.chapters.map((chapter) => chapter.slug)
    : [playground.slug];
  const checked = chapters.filter((slug) => progress.transfers[slug]).length;
  const reviewedCount = chapters.filter((slug) => progress.reviewed.includes(slug)).length;
  const href = "/playgrounds/" + playground.slug;
  const passed = chapters.every((slug) => progress.testPasses[slug]);
  const visited = chapters.some((slug) => progress.visited.includes(slug));
  const status = checked
    ? `${checked}/${chapters.length} transfer checks explained`
    : reviewedCount
      ? chapters.length > 1
        ? `${reviewedCount}/${chapters.length} chapters marked reviewed`
        : "Marked reviewed"
      : visited
        ? "Visited"
        : null;

  return (
    <article className="catalog-tile">
      <LessonArt lesson={playground} />
      <div className="catalog-caption">
        <h3>
          {planned ? (
            playground.title
          ) : (
            <Link prefetch={false} href={pathId ? { pathname: href, query: { path: pathId } } : href}>
              {playground.title}
            </Link>
          )}
        </h3>
        {passed && <strong>Test passed · 100%</strong>}
        {status && <p>{status}</p>}
        <div className="catalog-meta">
          {planned ? (
            <span className="catalog-soon">Coming soon</span>
          ) : (
            <>
              {playground.duration.replace(" to ", "–").replace(" minutes", " min")}
              <ArrowRightIcon />
            </>
          )}
        </div>
        <details>
          <summary>Lesson details</summary>
          <strong>
            {playground.level} · {playground.tag}
          </strong>
          <p>{playground.outcome}.</p>
          {!planned &&
            (playground.lastUpdated && updateLabel ? (
              <p>
                Updated{" "}
                <time
                  dateTime={playground.lastUpdated}
                  title={new Date(playground.lastUpdated).toUTCString()}
                >
                  {updateLabel}
                </time>
              </p>
            ) : (
              <p>Update date unavailable</p>
            ))}
        </details>
      </div>
    </article>
  );
});
