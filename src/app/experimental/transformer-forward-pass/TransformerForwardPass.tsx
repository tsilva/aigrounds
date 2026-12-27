"use client";

import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { LessonTest } from "@/components/lesson-test/lesson-test";
import { transformerForwardPass as lesson } from "@/lib/experimental-lessons";
import { testBank } from "./test-bank";
import styles from "./lesson.module.css";

const desktopQuery = "(min-width: 768px)";

function subscribe(notify: () => void) {
  const media = window.matchMedia(desktopQuery);
  media.addEventListener("change", notify);
  return () => media.removeEventListener("change", notify);
}

export function TransformerForwardPass() {
  const desktop = useSyncExternalStore(subscribe, () => window.matchMedia(desktopQuery).matches, () => false);

  const frame = useRef<HTMLIFrameElement>(null);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    function onProgress(event: MessageEvent) {
      if (event.origin !== window.location.origin || !frame.current || event.source !== frame.current.contentWindow) return;
      if (event.data?.type === "transformer-lesson-progress") setFinished(event.data.finished === true);
    }
    window.addEventListener("message", onProgress);
    return () => window.removeEventListener("message", onProgress);
  }, []);

  return (
    <main className={styles.page}>
      <nav className={styles.nav} aria-label="Lesson navigation">
        <Link prefetch={false} href="/#experimental-lessons">← All lessons</Link>
        <span>Experimental lesson</span>
        {desktop && finished && <TestButton />}
      </nav>
      <section className={styles.summary}>
        <h1>{lesson.title}</h1>
        <p>{lesson.summary}</p>
        <p>Open this page on a desktop or laptop to use the interactive playground.</p>
        <h2>What you’ll learn</h2>
        <ul>{lesson.goals.map(goal => <li key={goal}>{goal}</li>)}</ul>
      </section>
      {desktop && (
        <iframe
          ref={frame}
          onLoad={() => setFinished(false)}
          className={styles.board}
          title={lesson.title}
          src={`/experimental/${lesson.slug}.html`}
        />
      )}
    </main>
  );
}

function TestButton() {
  const [testing, setTesting] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setTesting(true)}>Take lesson test</button>
      {testing && <LessonTest bank={testBank} onClose={() => setTesting(false)} />}
    </>
  );
}
