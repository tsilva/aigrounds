import type { HomePlaygroundCard } from "@/lib/home-catalogue";

function dots(points: number[][], fill: string) {
  return points.map(([cx, cy]) => <circle key={cx + "," + cy} cx={cx} cy={cy} r="4.7" fill={fill} />);
}

// Keep art tied to the concept even when path numbering or sort order changes.
function sketch(slug: string) {
  switch (slug) {
    case "mean-median-mode":
      return (
        <>
          <path d="M9 49h112M14 45v9m25-9v9m25-9v9m25-9v9m25-9v9" />
          {dots(
            [
              [14, 36],
              [39, 36],
              [39, 24],
              [64, 36],
              [64, 24],
              [89, 36],
              [114, 36],
            ],
            "#49ceaf",
          )}
          <circle cx="64" cy="12" r="5" fill="#ffdf64" />
        </>
      );
    case "variance-standard-deviation":
    case "normal-distribution-z-scores":
      return (
        <>
          <path fill="#c6a9f6" d="M8 50C41 50 42 11 65 11s24 39 57 39Z" />
          <path d="M5 50h120M65 6v46M41 32v18m48-18v18" strokeDasharray="3 4" />
          <path d="M40 23h50m-6-4 6 4-6 4m-38 0-6-4 6-4" />
        </>
      );
    case "quartiles-distributions-outliers":
      return (
        <>
          <path d="M12 30h89m-89-9v18m89-18v18" />
          <rect x="30" y="16" width="52" height="28" rx="4" fill="#ffac84" />
          <path d="M53 16v28" />
          <circle cx="118" cy="30" r="4.8" fill="#fff6a8" />
        </>
      );
    case "sampling-representativeness":
      return (
        <>
          {dots(
            Array.from({ length: 15 }, (_, i) => [21 + (i % 5) * 15, 14 + Math.floor(i / 5) * 15]),
            "#aacbff",
          )}
          <circle cx="66" cy="29" r="22" fill="#ffffff55" strokeWidth="3" />
          <path d="m82 45 17 12" strokeWidth="6" />
        </>
      );
    case "covariance-correlation":
    case "linear-regression-line-fitting":
      return (
        <>
          <path d="M13 6v47h105M22 46l86-35" />
          {dots(
            [
              [24, 37],
              [36, 44],
              [48, 26],
              [63, 34],
              [77, 19],
              [91, 25],
              [105, 9],
            ],
            "#ffca42",
          )}
        </>
      );
    case "simpsons-paradox-confounding":
      return (
        <>
          <path d="M12 5v48h107M21 27l35-17M70 46l39-20" />
          {dots(
            [
              [24, 25],
              [38, 16],
              [53, 12],
            ],
            "#ff9080",
          )}
          {dots(
            [
              [73, 43],
              [86, 38],
              [104, 26],
            ],
            "#9ae6dd",
          )}
        </>
      );
    case "probability-rules":
      return (
        <>
          <circle cx="48" cy="30" r="24" fill="#ffda60" />
          <circle cx="79" cy="30" r="24" fill="#9981e4" fillOpacity=".72" />
        </>
      );
    case "conditional-probability":
    case "bayes-rule":
      return (
        <>
          <path d="M12 31h30L82 11h30M42 31l40 19h30" />
          {dots(
            [
              [12, 31],
              [42, 31],
              [82, 11],
              [82, 50],
              [112, 11],
              [112, 50],
            ],
            "#dfaaff",
          )}
        </>
      );
  }
}

export function LessonArt({ lesson }: { lesson: HomePlaygroundCard }) {
  const chart = sketch(lesson.slug);
  return (
    <div className="catalog-art">
      {!lesson.reference && lesson.level !== "Specialization" && (
        <span className="catalog-num">{String(lesson.step).padStart(2, "0")}</span>
      )}
      {chart ? (
        <svg viewBox="0 0 130 60" aria-hidden="true">
          {chart}
        </svg>
      ) : (
        <span className="catalog-tag">{lesson.tag}</span>
      )}
    </div>
  );
}
