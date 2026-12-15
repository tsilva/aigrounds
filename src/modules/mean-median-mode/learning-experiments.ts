import type { DataPoint } from "./mean-median-mode-engine";
import type { TypicalPreset } from "./scenario";

type Choice = { id: string; label: string };

export type LearningExperiment = {
  title: string;
  question: string;
  pointLabel: string;
  target: number;
  predictions: Choice[];
  correctPrediction: string;
  explanationQuestion: string;
  explanations: Choice[];
  correctExplanation: string;
  takeaway: string;
  retryHint: string;
};

export const learningExperiments: Record<string, LearningExperiment> = {
  balanced: {
    title: "One student retakes the quiz",
    question: "Student I improves from 66 to 90. Which numbers on the scoreboard will change?",
    pointLabel: "I",
    target: 90,
    predictions: [
      { id: "all", label: "All three" },
      { id: "mean", label: "Only the mean" },
      { id: "median", label: "Only the median" },
    ],
    correctPrediction: "mean",
    explanationQuestion: "Why did the mean change while the median stayed at 42?",
    explanations: [
      { id: "middle", label: "The total changed, but the fifth score stayed at 42." },
      { id: "ignore", label: "The mean ignores the largest value." },
      { id: "same", label: "Mean and median always have to agree." },
    ],
    correctExplanation: "middle",
    takeaway: "One student gained 24 points. Shared across nine students, that raises the mean by about 2.7 points. The fifth score is still 42.",
    retryHint: "Open Show the math. Compare the total with the outlined fifth score in Sorted values.",
  },
  "repeated-peak": {
    title: "Another student scores 24",
    question: "Three students scored 24. What happens to the mode if student A also scores 24?",
    pointLabel: "A",
    target: 24,
    predictions: [
      { id: "value", label: "The mode moves to a higher value" },
      { id: "frequency", label: "It stays at 24, with one more occurrence" },
      { id: "none", label: "There is no longer a mode" },
    ],
    correctPrediction: "frequency",
    explanationQuestion: "Why is 24 still the mode?",
    explanations: [
      { id: "middle", label: "It is always the middle value." },
      { id: "frequency", label: "It occurs more often than any other value." },
      { id: "largest", label: "It is the largest value." },
    ],
    correctExplanation: "frequency",
    takeaway: "Four students now share the score of 24. The count increased from three to four, but the most common score stayed the same.",
    retryHint: "Count occurrences in the sorted values. Which score appears the most?",
  },
  outlier: {
    title: "A score was entered wrong",
    question: "Student I scored 28, but the teacher entered 92. Which summary values will change when you correct it?",
    pointLabel: "I",
    target: 28,
    predictions: [
      { id: "all", label: "All three" },
      { id: "mean", label: "Only the mean" },
      { id: "median", label: "Only the median" },
    ],
    correctPrediction: "mean",
    explanationQuestion: "Why did the median and mode stay at 24?",
    explanations: [
      { id: "never", label: "Median and mode can never change." },
      { id: "ignore", label: "All three summaries ignore outliers." },
      { id: "middle", label: "The middle value and most frequent value stayed the same." },
    ],
    correctExplanation: "middle",
    takeaway: "The mean fell from 30.9 to 23.8 because every value contributes to the sum. The median stayed at 24 and 24 remained most frequent. Moving other points can change either one.",
    retryHint: "Check the 5th sorted value and count the most frequent value. What happened to the three scores of 24?",
  },
};

// Certify the intended single-point experiment, not just its destination.
export function isExperimentDataset(
  points: DataPoint[],
  preset: TypicalPreset,
  experiment: LearningExperiment,
) {
  return points.length === preset.values.length && points.every((point, index) =>
    point.label === String.fromCharCode(65 + index) &&
    point.value === (point.label === experiment.pointLabel ? experiment.target : preset.values[index]),
  );
}
