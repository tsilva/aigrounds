export type HomePlaygroundCard = {
  step: number;
  slug: string;
  title: string;
  tag: string;
  outcome: string;
  duration: string;
  level: string;
  concepts: string[];
  status: "live" | "coming-soon";
  lastUpdated: string | null;
  pathSteps: [pathIndex: number, step: number][];
  chapters: { slug: string; title: string }[];
  reference: boolean;
};

type Text = string | number;
type PackedCard = [
  step: number, slug: string, title: string, tag: Text, outcome: string,
  duration: Text, level: Text, concepts: Text[], flags: number,
  lastUpdated: Text | null, pathSteps: HomePlaygroundCard["pathSteps"], chapters: [slug: string, title: string][],
];
export type PackedHomeCatalogue = { words: string[]; cards: PackedCard[] };

// Only the wire format changes. Search, progress and rendering receive the same data.
export function packHomeCatalogue(cards: HomePlaygroundCard[]): PackedHomeCatalogue {
  const counts = new Map<string, number>();
  for (const card of cards) {
    for (const text of [card.tag, card.duration, card.level, ...card.concepts, ...(card.lastUpdated ? [card.lastUpdated] : [])]) {
      counts.set(text, (counts.get(text) ?? 0) + 1);
    }
  }
  const words: string[] = [];
  const indexes = new Map<string, number>();
  function text(value: string): Text {
    if (value.length < 4 || (counts.get(value) ?? 0) < 2) return value;
    let index = indexes.get(value);
    if (index === undefined) { index = words.length; words.push(value); indexes.set(value, index); }
    return index;
  }
  return { words, cards: cards.map(card => [
    card.step, card.slug, card.title, text(card.tag), card.outcome,
    text(card.duration), text(card.level), card.concepts.map(text),
    (card.status === "live" ? 1 : 0) | (card.reference ? 2 : 0),
    card.lastUpdated === null ? null : text(card.lastUpdated),
    card.pathSteps, card.chapters.map(chapter => [chapter.slug, chapter.title]),
  ]) };
}

export function unpackHomeCatalogue({ words, cards }: PackedHomeCatalogue): HomePlaygroundCard[] {
  const text = (value: Text): string => typeof value === "number" ? words[value] : value;
  return cards.map(([step, slug, title, tag, outcome, duration, level, concepts, flags, lastUpdated, pathSteps, chapters]) => ({
    step, slug, title, tag: text(tag), outcome, duration: text(duration), level: text(level),
    concepts: concepts.map(text), status: flags & 1 ? "live" : "coming-soon",
    lastUpdated: lastUpdated === null ? null : text(lastUpdated), pathSteps,
    chapters: chapters.map(([slug, title]) => ({ slug, title })), reference: Boolean(flags & 2),
  }));
}

export function selectCatalogue(
  cards: HomePlaygroundCard[], titles: string[],
  filters: { query: string; selectedPath: number; availableOnly: boolean; sortOrder: "curriculum" | "updated" },
) {
  const query = filters.query.trim().toLowerCase();
  // An exact path search should give the same order as the path picker.
  const pathIndex = filters.selectedPath >= 0 || !query
    ? filters.selectedPath
    : titles.findIndex(title => title.toLowerCase() === query);
  const pathCards = pathIndex < 0 ? cards : cards.flatMap(card => {
    const membership = card.pathSteps.find(([index]) => index === pathIndex);
    if (!membership) return [];
    return [{ ...card, step: membership[1], level: pathIndex === 0 ? card.level : "path step" }];
  });
  const visible = pathCards.filter(card => {
    if (filters.availableOnly && card.status !== "live") return false;
    if (!query) return true;
    return [
      card.title, card.slug, card.tag, card.outcome, card.duration, card.level, card.status,
      ...card.concepts, ...card.chapters.map(chapter => chapter.title),
      ...card.pathSteps.map(([index]) => titles[index]),
    ].join(" ").toLowerCase().includes(query);
  });
  visible.sort((a, b) => {
    if (filters.sortOrder === "updated") {
      if (a.status !== b.status) return a.status === "live" ? -1 : 1;
      const difference = (b.lastUpdated ? Date.parse(b.lastUpdated) : 0) - (a.lastUpdated ? Date.parse(a.lastUpdated) : 0);
      if (difference) return difference;
    }
    return a.step - b.step;
  });
  return { visible, pathIndex, pathCards };
}

export function cataloguePage(cards: HomePlaygroundCard[], requested: number) {
  const size = 6;
  const pages = Math.max(1, Math.ceil(cards.length / size));
  const page = Number.isSafeInteger(requested) ? Math.min(pages, Math.max(1, requested)) : 1;
  return { page, pages, items: cards.slice((page - 1) * size, page * size) };
}
