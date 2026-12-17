"use client";

import { useState, useSyncExternalStore } from "react";
import { groundsFonts, GroundsStar } from "@/app/grounds-brand";
import { LessonTest, TestInvitation } from "@/components/lesson-test/lesson-test";
import { ExperimentButton, ExperimentChoices, ExperimentRail, ExperimentResult, LearningPage, LessonToolbar } from "@/components/learning-page/learning-page";
import shared from "@/components/learning-page/learning-page.module.css";
import { TransferCompletion } from "@/components/curriculum/lesson-journey";
import { useLessonGuide } from "@/lib/playground-assistant-context";
import { analyzeTypicalValues, clampValue, makePoints, movePoint } from "./mean-median-mode-engine";
import { challenges, checkChallenge, countEdits, sections, slower, times } from "./scenario";
import { decisions, discoveries, type Question } from "./learning-experiments";
import { meanMedianModeTestBank } from "./test-bank";
import { Scoreboard } from "./Scoreboard";
import { Dataset } from "./Dataset";
import { Timing } from "./Timing";
import styles from "./playground.module.css";

const testNavigationEvent = "aigrounds-test-navigation";
function subscribeTestLocation(notify: () => void) {
  window.addEventListener("popstate", notify);
  window.addEventListener(testNavigationEvent, notify);
  return () => { window.removeEventListener("popstate", notify); window.removeEventListener(testNavigationEvent, notify); };
}

function showTest(open: boolean) {
  const url = new URL(window.location.href);
  if (open) url.searchParams.set("test", "1");
  else url.searchParams.delete("test");
  window.history.pushState(null, "", url.pathname + url.search + url.hash);
  window.dispatchEvent(new Event(testNavigationEvent));
}

function Answers({ question, value, onChange, name }: {
  question: Question; value: number | null; onChange: (choice: number) => void; name: string;
}) {
  return <>
    <p>{question.prompt}</p>
    <ExperimentChoices legend={question.prompt} name={name}
      choices={question.choices.map((label, i) => ({ id: String(i), label }))}
      value={value === null ? null : String(value)} onChange={choice => onChange(Number(choice))} />
  </>;
}

function focusActivity(id: string) {
  const target = document.getElementById(id);
  target?.focus({ preventScroll: true });
  target?.scrollIntoView({ block: "start", behavior: "instant" });
}

const lengths = [discoveries.length, challenges.length, decisions.length];
const labels = ["Discovery", "Challenge", "AI decision"];
const subtitles = [
  "Nine students took a quiz. What counts as a typical score?",
  "You set the scores. Find a solution, then check it against the goal.",
  "An AI assistant answered nine requests. Which number tells the right story?",
];

export function MeanMedianModePlayground() {
  const testing = useSyncExternalStore(subscribeTestLocation, () => new URLSearchParams(window.location.search).get("test") === "1", () => false);
  const [section, setSection] = useState(0);
  const [positions, setPositions] = useState([0, 0, 0]);
  const [mistakes, setMistakes] = useState<string[]>([]);
  const index = positions[section]!;
  function go(nextSection: number, position: number) {
    setSection(nextSection);
    setPositions(old => old.map((p, i) => i === nextSection ? position : p));
    requestAnimationFrame(() => focusActivity("lesson-task"));
  }

  return <>
    <Activity key={section + "-" + index} section={section} index={index} go={go}
      selectSection={id => {
        const tab = sections.findIndex(s => s.id === id);
        if (section !== tab) go(tab, positions[tab]!);
      }}
      mistakes={mistakes} remember={note => setMistakes(old => [...new Set([...old, note])].slice(-5))} />
    {testing && <LessonTest bank={meanMedianModeTestBank} onClose={() => showTest(false)} />}
  </>;
}

function Activity({ section, index, go, selectSection, mistakes, remember }: {
  section: number; index: number; go: (section: number, index: number) => void;
  selectSection: (id: string) => void; mistakes: string[]; remember: (note: string) => void;
}) {
  const lesson = section === 0 ? discoveries[index] : undefined;
  const challenge = section === 1 ? challenges[index] : undefined;
  const timing = section === 2 ? decisions[index] : undefined;
  const activity = lesson ?? challenge ?? timing!;
  const label = `${labels[section]} ${index + 1} of ${lengths[section]}`;
  const last = index === lengths[section]! - 1;
  const original = lesson?.before ?? challenge?.start ?? times;
  const before = makePoints(original);
  const start = analyzeTypicalValues(before);
  const editIndex = lesson ? original.findIndex((v,i) => v !== lesson.after[i]) : original.length - 1;
  const focusPoint = before[editIndex]!;
  const [points, setPoints] = useState(before);
  const [selectedId, setSelectedId] = useState(focusPoint.id);
  const [prediction, setPrediction] = useState<number | null>(null);
  const [answer, setAnswer] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const [hint, setHint] = useState(false);
  const selected = points.find(p => p.id === selectedId) ?? points.at(-1)!;
  const current = analyzeTypicalValues(points);
  const edits = countEdits(points, original);
  const reached = lesson && prediction !== null && points.length === lesson.after.length &&
    points.every((p,i) => p.value === lesson.after[i]);
  const result = challenge ? checkChallenge(index, points) : null;
  const complete = lesson ? Boolean(reached && answer === lesson.explain.correct) :
    timing ? answer === timing.correct : Boolean(checked && result?.solved);
  const finished = Boolean(timing && last && complete);
  const level = lesson ? Math.min(3, index + 1) : 3;
  const phase = prediction === null ? 0 : reached ? 2 : 1;
  const target = lesson && phase === 1 ? lesson.after[editIndex] : undefined;
  const note = (text: string) => remember(activity.title + " · " + text);

  function reset() {
    setPoints(before);
    setSelectedId(focusPoint.id);
    setPrediction(null);
    setAnswer(null);
    setChecked(false);
    setHint(false);
  }
  function move(id: string, value: number) {
    if (points.find(p => p.id === id)?.value === clampValue(value)) return;
    setPoints(old => movePoint(old, id, value));
    setAnswer(null);
    setChecked(false);
  }
  function predict(choice: number) {
    if (!lesson) return;
    reset();
    setPrediction(choice);
  }
  function respond(choice: number) {
    const question = lesson?.explain ?? timing;
    if (!question) return;
    setAnswer(choice);
    if (choice !== question.correct) note("Chose “" + question.choices[choice] + "”. " + question.feedback[choice]);
  }
  function check() {
    setChecked(true);
    if (result?.error) note(result.error);
  }

  const next = last ? ["Start challenges", "Try AI timing", ""][section] : ["Next discovery", "Next challenge", "Next decision"][section];
  function nextStep() {
    if (lesson && prediction !== null && prediction !== lesson.question.correct) {
      note("Predicted “" + lesson.question.choices[prediction] + "”. " + observation);
    }
    if (last) go(section + 1, 0);
    else go(section, index + 1);
  }
  const observation = lesson && prediction !== null ? lesson.question.feedback[prediction] : "";
  const wrongAnswer = answer !== null && !complete ? (lesson?.explain ?? timing)?.feedback[answer] : null;
  const instructions = lesson ? (phase === 0 ? lesson.question.prompt : phase === 1 ? lesson.action : lesson.explain.prompt)
    : challenge?.task ?? timing!.prompt;
  const cue = complete ? activity.title + " is solved. What would you like to check?" :
    wrongAnswer || (checked && result?.error) || (reached && observation) || instructions;
  const liveValues = timing && finished ? slower : points.map(p => p.value);
  const past = mistakes.findLast(m => !m.startsWith(activity.title));
  useLessonGuide({
    title: label + " · " + activity.title,
    opening: [cue, past && !past.includes(cue) ? "We can also revisit your earlier attempt. " + past : ""].filter(Boolean).join("\n\n"),
    snapshot: [
      "Task: " + instructions, complete ? "Solved" : "In progress",
      timing ? "Request durations in seconds" : "Quiz scores A onward, each from 0 to 100. Drag a dot or edit its Point value. Reset restores this step.",
      "Before: " + original.join(", "), "Now: " + liveValues.join(", "),
      lesson?.idea, prediction !== null && lesson ? "Predicted " + lesson.question.choices[prediction] : "",
      reached ? observation : "", challenge ? "Check my solution evaluates the current scores. " + challenge.hint : "",
      "Feedback: " + cue, "Previous attempts (may now be corrected): " + mistakes.join(" / "),
    ].filter(Boolean).join("\n"),
  });

  const heading = points.length !== before.length ? "Eight students" : edits === 1
    ? points.map((p,i) => p.value !== original[i] ? `Score ${p.label} · ${original[i]} → ${p.value}` : "").join("")
    : edits > 1 ? edits + " scores changed" : lesson && phase === 1 ? lesson.action : "What’s a typical score?";

  const rail = <ExperimentRail titleId="lesson-task" activityLabel={labels[section]} label={label} title={activity.title} phase={lesson ? phase : undefined}>
    <button className={shared.jump} onClick={() => focusActivity("lesson-data")}>{timing ? "↑ View times" : "↑ View scores"}</button>
    {lesson && <>
      {!reached && <>
        <h3>Make a prediction</h3>
        <p>{lesson.idea}</p>
        <Answers name="prediction" question={lesson.question} value={prediction} onChange={predict} />
        {edits > 0 && <p className={shared.small}>Choosing a prediction restores this step’s starting scores.</p>}
        {prediction !== null && <>
          <ExperimentButton arrow onClick={() => {
            setPoints(makePoints(lesson.after));
            setSelectedId(lesson.after.length < original.length ? before[0].id : focusPoint.id);
            setAnswer(null);
            requestAnimationFrame(() => focusActivity("lesson-task"));
          }}>{lesson.action}</ExperimentButton>
          {target !== undefined && <p className={shared.small}>Or drag {focusPoint.label} to {target} on the beam.</p>}
        </>}
      </>}
      {reached && prediction !== null && <>
        <p className={shared.observation} role="status"><strong>{prediction === lesson.question.correct ? "You called it. " : "Check your prediction. "}</strong>{observation}</p>
        <h3>Explain the change</h3>
        <Answers name="explanation" question={lesson.explain} value={answer} onChange={respond} />
      </>}
    </>}
    {challenge && result && <>
      <p>{challenge.task}</p>
      <p className={shared.small}>Drag any dot or edit its value. {index === 3 && `Students changed: ${edits}.`}</p>
      {!complete && <ExperimentButton arrow onClick={check}>Check my solution</ExperimentButton>}
      {checked && result.error && <p className={shared.feedback} role="status">{result.error}</p>}
      {!complete && (hint ? <p className={shared.small}>{challenge.hint}</p> :
        <button className={shared.quietAction} onClick={() => setHint(true)}>Give me a hint</button>)}
    </>}
    {timing && <>
      <Answers name="decision" question={timing} value={answer} onChange={respond} />
    </>}
    {wrongAnswer && <p role="status" className={shared.feedback}>{wrongAnswer}</p>}
    {complete && <>
      <ExperimentResult title={finished ? "AI timing complete" : challenge ? "Goal reached" : "That’s right"}>
        {lesson?.takeaway ?? timing?.takeaway ?? challenge?.why}
        {challenge && index === 3 && (edits === 1 ? " One edit is the minimum!" : " Solved in " + edits + " edits. Try Reset for a one-student solution.")}
      </ExperimentResult>
      {finished && <TransferCompletion />}
      {!finished && <ExperimentButton arrow onClick={nextStep}>{next}</ExperimentButton>}
    </>}
    {index > 0 && <button className={shared.quietAction} onClick={() => go(section, index - 1)}>← Previous step</button>}
    {finished ? <TestInvitation bank={meanMedianModeTestBank} onOpen={() => showTest(true)} appearance="classroom" /> :
      <button className={shared.quietAction} onClick={() => showTest(true)}>Take lesson test →</button>}
  </ExperimentRail>;

  return <LearningPage title={<>Mean, Median &amp; <span>Mode</span></>} subtitle={subtitles[section]!}
    classroom={{ fonts: groundsFonts, mark: <GroundsStar /> }} rail={rail}>
    <LessonToolbar scenarios={sections} selectedId={sections[section]!.id} label="Lesson sections" onSelect={selectSection} onReset={reset} />
    <button className={shared.jump} onClick={() => focusActivity("lesson-task")}>{label} · {activity.title} ↓</button>
    <div id="lesson-data" tabIndex={-1} aria-label={timing ? "AI response times" : "Class scores"} role="group">
    {timing ? <Timing index={index} answered={complete} /> : <>
      <div className={styles.workspace}><Scoreboard start={start} current={current} heading={heading} level={level} /></div>
      <Dataset points={points} start={start} current={current} before={before} selected={selected}
        level={level} target={target} onSelect={setSelectedId} onMove={move} />
    </>}
    </div>
  </LearningPage>;
}
