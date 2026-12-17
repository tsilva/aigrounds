import { ChalkboardArt } from "@/app/grounds-brand";
import { slower, summary, times } from "./scenario";
import { Scoreboard } from "./Scoreboard";
import styles from "./playground.module.css";

export function Timing({ index, answered }: { index: number; answered: boolean }) {
  const changed = index === 3 && answered;
  const values = changed ? slower : times;
  const shown = index + Number(answered);
  return <div className={styles.workspace}>
    {shown >= 3
      ? <Scoreboard timing start={summary(times)} current={summary(values)}
          heading={changed ? "41 → 90 seconds" : "Three ways to report time"} level={3} />
      : <section className={styles.board} aria-label="Response times">
          <ChalkboardArt />
          <h2>How long did AI take?</h2>
          <div className={styles.timeList}>{values.map((value, i) => <span key={i}>{value}</span>)}</div>
          <p>9 requests · seconds</p>
        </section>}
    <section className={styles.dataset} aria-label="Request durations">
      <h2>Fastest to slowest</h2>
      <p>Each bar shows one AI response in seconds.</p>
      <ol className={styles.bars}>
        {values.map((value, i) => <li key={i}>
          <span>{String.fromCharCode(65+i)}</span>
          <div><div style={{width: value / 90 * 100 + "%"}} data-highlight={answered && (
            index === 0 ? i === 4 : index === 1 ? true : index === 2 ? value === 2 : i === 8
          )} /></div>
          <b>{value} s</b>
        </li>)}
      </ol>
      {answered && <p className={styles.caption}>{[
        "The fifth bar marks the median wait.",
        "Add the lengths of all nine bars to get the total.",
        "B and C took the same time. No other duration repeats.",
        "Only the last bar grew. The middle and the matching pair stayed put.",
      ][index]}</p>}
    </section>
  </div>;
}
