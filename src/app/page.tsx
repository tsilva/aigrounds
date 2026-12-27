import "./catalog.css";
import { HomePage } from "@/app/home-page";
import { packHomeCatalogue, type HomePlaygroundCard } from "@/lib/home-catalogue";
import { activePlaygroundMetadata, upcomingPlaygrounds } from "@/lib/playground-metadata";
import { dashboardLessonPlanOrder, getLessonGroup, learningPaths, referenceSlugs, foundationPhases } from "@/lib/curriculum";
import playgroundUpdates from "@/lib/playground-updates.json";
import packageJson from "../../package.json";

export const dynamic = "error";

export default function Home() {
  const live = new Map<string, (typeof activePlaygroundMetadata)[number]>(activePlaygroundMetadata.map(item => [item.slug, item]));
  const planned = new Map(upcomingPlaygrounds.map(item => [item.slug, item]));
  const catalog = new Map<string, (typeof activePlaygroundMetadata)[number] | (typeof upcomingPlaygrounds)[number]>([...live, ...planned]);
  const phaseTitles = new Map<string, string>(foundationPhases.flatMap(phase =>
    phase.lessons.map(slug => [slug, phase.title] as const)));
  const playgrounds: HomePlaygroundCard[] = dashboardLessonPlanOrder.flatMap((slug, index) => {
    const item = live.get(slug) ?? planned.get(slug);
    if (!item) return [];
    const group = getLessonGroup(slug);
    const chapters = group?.chapters.map(chapter => catalog.get(chapter)).filter(chapter => chapter !== undefined) ?? [];
    const phase = phaseTitles.get(slug);
    const reference = referenceSlugs.some(item => item === slug);
    const dates = [slug, ...(group?.chapters ?? [])].map(item => (playgroundUpdates as Record<string, string>)[item]).filter(Boolean).sort();
    return [{
      step: index + 1, slug, title: group?.title ?? item.title, tag: item.tag,
      description: item.cardDescription,
      outcome: group ? chapters.map(chapter => chapter.summary.split(".")[0]).join(". ") : item.summary.split(".")[0],
      duration: live.has(slug) ? (chapters.length ? "Two short chapters" : live.get(slug)!.estimatedDuration) : "coming soon",
      level: reference ? (slug === "ai-concept-atlas" ? "reference" : "explore extra") : phase ? "Phase " + phase : "Specialization",
      pathSteps: learningPaths.flatMap<[number, number]>((path, index) => {
        const step = path.lessons.indexOf(slug) + 1;
        return step ? [[index, step]] : [];
      }),
      chapters: chapters.map(chapter => ({ slug: chapter.slug, title: chapter.title })), reference,
      concepts: [...new Set([...item.concepts, ...chapters.flatMap(chapter => chapter.concepts)])],
      status: live.has(slug) ? "live" as const : "coming-soon" as const,
      lastUpdated: dates.at(-1) ?? null,
    }];
  });
  return <HomePage
    catalogue={packHomeCatalogue(playgrounds)}
    learningPathIds={learningPaths.map(path => path.id)}
    learningPathTitles={learningPaths.map(path => path.title)}
    phaseQuestions={foundationPhases.map(phase => phase.summary)}
    version={packageJson.version}
  />;
}
