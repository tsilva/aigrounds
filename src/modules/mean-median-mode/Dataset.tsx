import type { CSSProperties } from "react";
import { NumberLinePoint, useNumberLineLayout } from "@/components/learning-page/number-line-controls";
import { DatasetHeading, LessonSummaries, PointValueEditor } from "@/components/learning-page/learning-page";
import shared from "@/components/learning-page/learning-page.module.css";
import type { DataPoint, TypicalValuesAnalysis } from "./mean-median-mode-engine";
import styles from "./playground.module.css";

const format = (n: number) => Number.isInteger(n) ? String(n) : n.toFixed(1);
const position = (value: number) => ({ left: value + "%" });

function SortedRow({ points, label }: { points: DataPoint[]; label: string }) {
  const sorted = [...points].sort((a, b) => a.value - b.value);
  return <div className={styles.order}>
    <strong>{label}</strong>
    <ol aria-label={label}>{sorted.map((p, i) => {
      const middle = Math.abs(i - (sorted.length - 1) / 2) <= .5;
      return <li key={p.id} data-middle={middle} aria-label={`Position ${i+1}, ${p.label}, ${p.value}${middle ? ", middle" : ""}`}>
        <small>{p.label}</small>{p.value}
      </li>;
    })}</ol>
  </div>;
}

function Towers({ points, analysis }: { points: DataPoint[]; analysis: TypicalValuesAnalysis }) {
  const scores = [...new Set(analysis.sortedValues)];
  return <div className={styles.diagram}>
    <h3>Mode · {analysis.modeValues.join(" & ") || "No repeats"}</h3>
    <p>One block per student. A star marks each tallest stack with more than one block.</p>
    <ol className={styles.towers} aria-label="Score frequencies">{scores.map(score => {
      const group = points.filter(p => p.value === score);
      const winner = analysis.modeValues.includes(score);
      return <li key={score} data-winner={winner}
        aria-label={`Score ${score}, count ${group.length}${winner ? ", mode" : ""}`}>
        {winner && <strong>★</strong>}
        {group.map(p => <span key={p.id} style={{ "--tint": p.color } as CSSProperties}>{p.label}</span>)}
        <b>{score}</b>
      </li>;
    })}</ol>
  </div>;
}

export function Dataset({ points, start, current, before, selected, level, target, onSelect, onMove }: {
  points: DataPoint[]; start: TypicalValuesAnalysis; current: TypicalValuesAnalysis; before: DataPoint[];
  selected: DataPoint; level: number; target?: number;
  onSelect: (id: string) => void; onMove: (id: string, value: number) => void;
}) {
  const { trackRef, lanes, laneHeight } = useNumberLineLayout(points, 46, 800);
  const { sum, count, median, mean, modeValues, modeFrequency, sortedValues } = current;
  const middle = Math.floor(count / 2);
  const changed = points.length !== before.length || points.some((p,i) => p.value !== before[i].value);
  return <section className={styles.dataset} aria-label="Interactive class scores">
    <DatasetHeading showHand />
    <div className={styles.plotFrame}>
      <div ref={trackRef} className={styles.plot} style={{ height: Math.max(84, lanes.count * laneHeight + 20) + (target !== undefined ? 24 : 0) }}>
        {target !== undefined && <span className={styles.target} aria-hidden="true" style={position(target)}>↓ {target}</span>}
        <div className={styles.axis} />
        {[0, 25, 50, 75, 100].map(tick => <span key={tick} className={styles.tick} style={position(tick)}><span>{tick}</span></span>)}
        {points.map(point => <span key={point.id} className={styles.weightLine} aria-hidden="true"
          style={{ ...position(point.value), height: (lanes.positions.get(point.id) ?? 0) * laneHeight }} />)}
        {points.map(point => <NumberLinePoint key={point.id} point={point} selected={selected.id === point.id}
          mode={level >= 3 && modeValues.includes(point.value)} helpId="dataset-keyboard-help"
          trackRef={trackRef} onSelect={onSelect} onMove={onMove}
          style={{ bottom: 10 + (lanes.positions.get(point.id) ?? 0) * laneHeight }} />)}
        <span aria-hidden="true" className={styles.pivot} style={position(mean)} />
      </div>
    </div>
    <p className={styles.balance}>▲ Mean · {mean.toFixed(1)} <span>Each dot weighs the same. The support follows the balance point.</span></p>
    <PointValueEditor label={selected.label} value={selected.value} helpId="dataset-keyboard-help"
      onChange={value => onMove(selected.id, value)} />
    {level >= 2 && <div className={styles.diagram}>
      <h3>Median · {median}</h3>
      <p>{count % 2 ? "The gold seat marks the middle after sorting." : "Average the two gold seats. Three students stand on each side of the pair."}</p>
      {changed && <SortedRow points={before} label="Before" />}
      <SortedRow points={points} label={changed ? "Now" : "Sorted"} />
    </div>}
    {level >= 3 && <Towers points={points} analysis={current} />}
    <details className={shared.evidence}>
      <summary>Show the math</summary>
      <p className={shared.math}>{points.map(p => p.value).join(" + ")} = {sum}</p>
      <LessonSummaries label="Live summaries" summaries={[
        { label: "Mean", color: "#1755ab", value: mean.toFixed(1), definition: "Share the total equally.", formula: `${sum} ÷ ${count} ${sum % count ? "≈" : "="} ${mean.toFixed(1)}` },
        { label: "Median", color: "#5031dc", value: format(median), definition: "Find the middle after sorting.",
          formula: count % 2 ? `Position ${middle + 1} = ${median}` : `(${sortedValues[middle - 1]} + ${sortedValues[middle]}) ÷ 2 = ${median}` },
        { label: "Mode", color: "#835300", value: modeValues.join(", ") || "None", definition: "Count matching scores.",
          formula: !modeValues.length ? "No repeats" : `${modeFrequency} occurrences per mode` },
      ].slice(0, level)} />
      {start.count === count && start.sum !== sum && <p>The total changed by {sum - start.sum}. Divide by {count} to get the change in mean, approximately {format(mean - start.mean)}.</p>}
    </details>
    <p className={shared.liveUpdate} role="status" aria-atomic="true">Mean {mean.toFixed(1)}.
      {level >= 2 && ` Median ${median}.`}{level >= 3 && (modeValues.length ? ` Mode ${modeValues.join(", ")}, count ${modeFrequency}.` : " No mode.")}</p>
  </section>;
}
