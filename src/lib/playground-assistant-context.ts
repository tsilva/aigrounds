"use client";

import { createContext, useContext, useLayoutEffect } from "react";

export const PlaygroundAssistantContext = createContext<(() => void) | null>(null);

export function useOpenPlaygroundAssistant() {
  const open = useContext(PlaygroundAssistantContext);
  if (!open) {
    throw new Error("Playground assistance must be used inside its shell.");
  }
  return open;
}

// A lesson can supply its current task instead of advancing on every chat turn.
export type LessonGuide = { title: string; opening: string; snapshot: string };
export const LessonGuideContext = createContext<((guide: LessonGuide | null) => void) | null>(null);

export function useLessonGuide({ title, opening, snapshot }: LessonGuide) {
  const update = useContext(LessonGuideContext);
  useLayoutEffect(() => {
    update?.({ title, opening, snapshot });
    return () => update?.(null);
  }, [update, title, opening, snapshot]);
}
