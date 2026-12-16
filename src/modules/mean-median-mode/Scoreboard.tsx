import Image from "next/image";
import type { DataPoint, TypicalValuesAnalysis } from "./mean-median-mode-engine";
import styles from "./playground.module.css";

function frequencyNote(start: TypicalValuesAnalysis, current: TypicalValuesAnalysis) {
  const { modeValues, modeFrequency } = current;
  if (!modeValues.length) return "Every score is different";
  if (modeValues.length > 1) return `Tie for most common · ${modeFrequency} of each`;
  const score = modeValues[0];
  const before = start.sortedValues.filter(value => value === score).length;
  return before === modeFrequency
    ? `${modeFrequency} students scored ${score}`
    : `Students scoring ${score}  ·  ${before} → ${modeFrequency}`;
}

export function Scoreboard({ points, start, current, startingScores, prompt }: {
  points: DataPoint[];
  start: TypicalValuesAnalysis;
  current: TypicalValuesAnalysis;
  startingScores: number[];
  prompt: string;
}) {
  const edits = points.flatMap(({ label, value }, i) =>
    value === startingScores[i] ? [] : [`Score ${label}  ·  ${startingScores[i]} → ${value}`]
  );
  const heading = edits.length === 0 ? prompt : edits.length === 1 ? edits[0] : `${edits.length} scores changed`;
  const mode = (data: TypicalValuesAnalysis) => data.modeValues.join(", ") || "None";
  const values = [
    { name: "Mean", value: current.mean.toFixed(1), before: start.mean.toFixed(1), hint: "Average" },
    { name: "Median", value: String(current.median), before: String(start.median), hint: "Middle score" },
    { name: "Mode", value: mode(current), before: mode(start), hint: "Most frequent" },
  ];

  return <section className={styles.board} aria-label="Class scoreboard">
    <Image src="/lesson-assets/classroom.22c5b9b25f0d3554.png" width={2172} height={724} alt="" sizes="(max-width: 1099px) 100vw, 65vw" loading="eager" />
    <h2>{heading}</h2>
    <dl>{values.map(({ name, value, before, hint }) => (
      <div key={name} data-changed={value !== before}>
        <dt>{name}</dt>
        <dd>
          <strong data-long={value.length > 5}>{value}</strong>
          <span>{!edits.length ? hint : value !== before ? `Was ${before}` : "Unchanged"}</span>
        </dd>
      </div>
    ))}</dl>
    <p>{frequencyNote(start, current)}</p>
  </section>;
}
