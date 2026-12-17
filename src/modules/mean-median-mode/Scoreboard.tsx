import { ChalkboardArt } from "@/app/grounds-brand";
import type { TypicalValuesAnalysis } from "./mean-median-mode-engine";
import styles from "./playground.module.css";

export function Scoreboard({ start, current, heading, level, timing = false }: {
  start: TypicalValuesAnalysis;
  current: TypicalValuesAnalysis;
  heading: string;
  level: number;
  timing?: boolean;
}) {
  const mode = (data: TypicalValuesAnalysis) => data.modeValues.join(", ") || "None";
  const values = [
    { name: "Mean", value: current.mean.toFixed(1), before: start.mean.toFixed(1), hint: "Balance point" },
    { name: "Median", value: String(current.median), before: String(start.median), hint: "Middle after sorting" },
    { name: "Mode", value: mode(current), before: mode(start), hint: "Most frequent" },
  ];
  const note = level === 1 ? `${current.sum} points shared by ${current.count} students`
    : level === 2 ? "Four scores on each side of the middle"
    : !current.modeValues.length ? "Every score is different"
    : current.modeValues.length > 1 ? `Tie for most common · ${current.modeFrequency} of each`
    : `${current.modeFrequency} students scored ${mode(current)}`;

  return <section className={styles.board} aria-label={timing ? "AI response times" : "Class scoreboard"}>
    <ChalkboardArt />
    <h2>{heading}</h2>
    <dl style={{ gridTemplateColumns: `repeat(${level}, minmax(0, 1fr))` }}>
      {values.slice(0, level).map(({ name, value, before, hint }) => (
        <div key={name} data-changed={value !== before}>
          <dt>{name}</dt>
          <dd><strong data-long={value.length > 5}>{value}</strong>
            <span>{value !== before ? `Was ${before}` : hint}</span>
          </dd>
        </div>
      ))}
    </dl>
    <p>{timing ? "Seconds per request" : note}</p>
  </section>;
}
