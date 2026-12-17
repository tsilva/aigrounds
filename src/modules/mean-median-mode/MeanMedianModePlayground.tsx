"use client";

import { useMemo, useState, useSyncExternalStore, type CSSProperties } from "react";
import { groundsFonts, GroundsStar } from "@/app/grounds-brand";
import { LessonTest, TestInvitation } from "@/components/lesson-test/lesson-test";
import { meanMedianModeTestBank } from "./test-bank";
import { NumberLinePoint, useNumberLineLayout } from "@/components/learning-page/number-line-controls";
import { pointLanes } from "@/lib/number-line";
import { DatasetHeading, ExperimentButton, ExperimentChoices, ExperimentRail, ExperimentResult, LearningPage, LessonSummaries, LessonToolbar, PointValueEditor } from "@/components/learning-page/learning-page";
import sharedStyles from "@/components/learning-page/learning-page.module.css";
import { analyzeTypicalValues, clampValue, movePoint, type DataPoint, type TypicalValuesAnalysis } from "./mean-median-mode-engine";
import { initialTypicalPreset, pointsForPreset, typicalPresets, type TypicalPreset } from "./scenario";
import { isExperimentDataset, learningExperiments, type LearningExperiment } from "./learning-experiments";
import { Scoreboard } from "./Scoreboard";
import styles from "./playground.module.css";

const ticks = [0, 25, 50, 75, 100];
const colors = { mean: "#1760db", median: "#5031dc", mode: "#976000" };
const formatValue = (value: number) => Number.isInteger(value) ? String(value) : value.toFixed(1);
const position = (value: number) => ({ left: `${value}%` });
const testNavigationEvent = "aigrounds-test-navigation";
function subscribeTestLocation(notify: () => void) {
  window.addEventListener("popstate", notify);
  window.addEventListener(testNavigationEvent, notify);
  return () => { window.removeEventListener("popstate", notify); window.removeEventListener(testNavigationEvent, notify); };
}

function DatasetChart({ points, analysis, selectedId, onSelect, onMove, target }: {
  target?: number;
  points: DataPoint[]; analysis: TypicalValuesAnalysis; selectedId: string;
  onSelect: (id: string) => void; onMove: (id: string, value: number) => void;
}) {
  const { trackRef, width, lanes, laneHeight } = useNumberLineLayout(points, 46, 800);
  const chartHeight = Math.max(86, lanes.count * laneHeight + 16);
  const markers = [
    { label: "Mean", values: [analysis.mean], color: colors.mean },
    { label: "Median", values: [analysis.median], color: colors.median },
    { label: "Mode", values: analysis.modeValues, color: colors.mode },
  ];
  return (
    <section aria-label="Interactive dataset and summary number lines">
      <DatasetHeading showHand />
      <div className={styles.plotFrame}>
        <div ref={trackRef} className={styles.plot} style={{ height: chartHeight + (target !== undefined ? 24 : 0) }}>
          <div className={styles.axis} />
          {target !== undefined && <span className={styles.target} aria-hidden="true" style={position(target)}>↓ {target}</span>}
          {ticks.map((tick) => <span key={tick} className={styles.tick} style={position(tick)}><span>{tick}</span></span>)}
          {points.map((point) => <NumberLinePoint key={point.id} point={point} selected={selectedId === point.id} mode={analysis.modeValues.includes(point.value)}
          helpId="dataset-keyboard-help" trackRef={trackRef} onSelect={onSelect} onMove={onMove}
          style={{ bottom: 12 + (lanes.positions.get(point.id) ?? 0) * laneHeight }} />)}
        </div>
        <div className={styles.markerTracks} aria-hidden="true">
          {markers.map((marker) => {
            const layout = pointLanes(marker.values.map((value) => ({ id: String(value), value })), width, 18);
            return <div key={marker.label} className={styles.markerLane} style={{ "--marker-color": marker.color, height: 16 + Math.max(0, layout.count - 1) * 18 } as CSSProperties}>
            <span className={styles.markerLabel}>{marker.label}</span><div className={styles.markerAxis} />
            {marker.values.map((value) => <span key={value} className={styles.marker} style={{ ...position(value), top: 7 + (layout.positions.get(String(value)) ?? 0) * 18 }} />)}
            {!marker.values.length && <span className={styles.noMarker}>No repeated value</span>}
          </div>; })}
        </div>
      </div>
    </section>
  );
}

function Summaries({ analysis }: { analysis: TypicalValuesAnalysis }) {
  const { count, sum, mean, modeValues, modeFrequency } = analysis;
  const sign = sum % count === 0 ? "=" : "≈";
  return <LessonSummaries label="Live summaries" summaries={[
      { label: "Mean", color: colors.mean, value: analysis.mean.toFixed(1), definition: "Add all the scores and divide by the class size.", formula: `${sum} ÷ ${count} ${sign} ${mean.toFixed(1)}` },
      { label: "Median", color: colors.median, value: formatValue(analysis.median), definition: "Sort the scores and take the one in the middle.", formula: `${Math.floor(analysis.count / 2) + 1}th sorted value = ${formatValue(analysis.median)}` },
      { label: "Mode", color: colors.mode, value: analysis.modeValues.length ? analysis.modeValues.join(", ") : "None", definition: "Find the most common score. Repeated scores can tie for first.", formula: !modeValues.length ? "No values repeat" : modeValues.length === 1 ? `${modeValues[0]} appears ${modeFrequency} times` : `${modeFrequency} occurrences each` },
    ]} />;
}

function TypicalExperiment({ experiment, points, preset, prediction, explanation, onPredict, onExplain, onNext, onTest }: {
  experiment: LearningExperiment; points: DataPoint[]; preset: TypicalPreset; prediction: string | null; explanation: string | null;
  onPredict: (id: string) => void; onExplain: (id: string) => void; onNext: () => void; onTest: () => void;
}) {
  const reachedTarget = prediction !== null && isExperimentDataset(points, preset, experiment);
  const offTarget = points.find((point, index) =>
    point.label !== experiment.pointLabel && point.value !== preset.values[index]);
  const complete = reachedTarget && explanation === experiment.correctExplanation;
  const phase = !prediction ? 0 : !reachedTarget ? 1 : 2;
  return <ExperimentRail label={`Experiment ${typicalPresets.findIndex((item) => item.id === preset.id) + 1} of ${typicalPresets.length}`} title={experiment.title} phase={phase}>
      <h3>{reachedTarget ? "What did you notice?" : prediction ? "Test your prediction" : "Make a prediction"}</h3>
      {!reachedTarget && <>
        <p>{experiment.question}</p>
        <ExperimentChoices legend="Your prediction" name="prediction" choices={experiment.predictions} value={prediction} onChange={onPredict} />
        <p className={sharedStyles.small}>Choosing a prediction restores the starting dataset.</p>
      </>}
      {prediction && !reachedTarget && <div className={sharedStyles.actionPrompt}>
        <p><strong>Now try it.</strong> Move point {experiment.pointLabel} to {experiment.target}. Watch the scoreboard.</p>
        {offTarget
          ? <p className={sharedStyles.feedback} role="status">Point {offTarget.label} also moved. Return it to {preset.values[points.indexOf(offTarget)]} or use Reset to start again.</p>
          : <p className={sharedStyles.small}>Drag the dot to the arrow or type {experiment.target} in the Point {experiment.pointLabel} value field.</p>}
      </div>}
      {reachedTarget && <>
        <p className={sharedStyles.observation} role="status">{prediction === experiment.correctPrediction ? "Your prediction matches the result." : "Your prediction was different. Compare the scoreboard with the starting values."}</p>
        <h3>{experiment.explanationQuestion}</h3>
        <ExperimentChoices legend="Your explanation" name="explanation" choices={experiment.explanations} value={explanation} onChange={onExplain} />
        {explanation && !complete && <p className={sharedStyles.feedback} role="status">Try again. {experiment.retryHint}</p>}
      </>}
      {complete && <ExperimentResult>{experiment.takeaway}</ExperimentResult>}
      {complete && <ExperimentButton arrow onClick={onNext}>Try another dataset</ExperimentButton>}
      <TestInvitation bank={meanMedianModeTestBank} onOpen={onTest} appearance="classroom" />
    </ExperimentRail>;
}

export function MeanMedianModePlayground() {
  const testing = useSyncExternalStore(subscribeTestLocation, () => new URLSearchParams(window.location.search).get("test") === "1", () => false);
  const [preset, setPreset] = useState(initialTypicalPreset);
  const [points, setPoints] = useState(() => pointsForPreset(initialTypicalPreset));
  const [selectedId, setSelectedId] = useState("point-9");
  const [prediction, setPrediction] = useState<string | null>(null);
  const [explanation, setExplanation] = useState<string | null>(null);
  const analysis = useMemo(() => analyzeTypicalValues(points), [points]);
  const start = useMemo(() => analyzeTypicalValues(pointsForPreset(preset)), [preset]);
  const experiment = learningExperiments[preset.id]!;
  const selected = points.find((point) => point.id === selectedId)!;
  const sorted = [...points].sort((a, b) => a.value - b.value);
  function reset(nextPreset = preset) {
    setPreset(nextPreset); setPoints(pointsForPreset(nextPreset));
    setSelectedId(nextPreset.id === "repeated-peak" ? "point-1" : "point-9"); setPrediction(null); setExplanation(null);
  }
  function move(id: string, value: number) {
    if (points.find((point) => point.id === id)?.value === clampValue(value)) return;
    setPoints((current) => movePoint(current, id, value)); setExplanation(null);
  }
  function showTest(open: boolean) {
    const url = new URL(window.location.href);
    if (open) url.searchParams.set("test", "1");
    else url.searchParams.delete("test");
    window.history.pushState(null, "", url.pathname + url.search + url.hash);
    window.dispatchEvent(new Event(testNavigationEvent));
  }
  return <><LearningPage title={<>Mean, Median &amp; <span>Mode</span></>} subtitle="Nine students took a quiz. How much can one score change the class average?"
    classroom={{ fonts: groundsFonts, mark: <GroundsStar /> }}
    rail={<TypicalExperiment experiment={experiment} points={points} preset={preset} prediction={prediction} explanation={explanation} onPredict={(id) => {
      setPrediction(id); setExplanation(null); setPoints(pointsForPreset(preset)); setSelectedId(preset.id === "repeated-peak" ? "point-1" : "point-9");
    }} onExplain={setExplanation} onNext={() => reset(typicalPresets[(typicalPresets.findIndex((item) => item.id === preset.id) + 1) % typicalPresets.length]!)} onTest={() => showTest(true)} />}>
        <LessonToolbar scenarios={typicalPresets} selectedId={preset.id}
          onSelect={(id) => reset(typicalPresets.find((item) => item.id === id)!)} onReset={() => reset()} />
        <div className={styles.workspace}>
          <Scoreboard points={points} start={start} current={analysis} startingScores={preset.values}
            prompt={prediction ? `Move ${experiment.pointLabel} to ${experiment.target}` : "What’s a typical score?"} />
        </div>
        <div className={styles.dataset}>
          <DatasetChart target={prediction && !isExperimentDataset(points, preset, experiment) ? experiment.target : undefined}
            points={points} analysis={analysis} selectedId={selectedId} onSelect={setSelectedId} onMove={move} />
          <PointValueEditor label={selected.label} value={selected.value} helpId="dataset-keyboard-help" onChange={(value) => move(selectedId, value)} />
          <section className={styles.sorted} aria-label="Sorted values">
            <h2>Sorted values</h2>
            <ol>{sorted.map((point, index) => <li key={point.id} data-middle={index === Math.floor(points.length / 2)} data-mode={analysis.modeValues.includes(point.value)} aria-label={`${point.label}: ${point.value}${index === Math.floor(points.length / 2) ? ", middle value" : ""}`}>{point.value}</li>)}</ol>
          </section>
          <details key={preset.id} className={sharedStyles.evidence}>
            <summary>Show the math</summary>
            <p className={sharedStyles.math}>{points.map(point => point.value).join(" + ")} = {analysis.sum}</p>
            <Summaries analysis={analysis} />
            {start.sum !== analysis.sum && <p>
              The total {analysis.sum > start.sum ? "rose" : "fell"} by {Math.abs(analysis.sum - start.sum)}.
              {" "}Spread that change across {analysis.count} students and the mean {analysis.sum > start.sum ? "rises" : "falls"} by{" "}
              {Math.abs(analysis.sum - start.sum) % analysis.count !== 0 && "about "}
              {formatValue(Math.abs(start.mean - analysis.mean))} {Math.abs(analysis.sum - start.sum) === analysis.count ? "point" : "points"}.
            </p>}
          </details>
        </div>
        <p className={sharedStyles.liveUpdate} role="status" aria-live="polite" aria-atomic="true">Mean {analysis.mean.toFixed(1)}; median {formatValue(analysis.median)}; {analysis.modeValues.length ? `mode ${analysis.modeValues.join(", ")}, each appearing ${analysis.modeFrequency} times` : "no mode: no values repeat"}.</p>
  </LearningPage>{testing && <LessonTest bank={meanMedianModeTestBank} onClose={() => showTest(false)} />}</>;
}
