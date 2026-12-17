import { analyzeTypicalValues, makePoints, type DataPoint } from "./mean-median-mode-engine";

export const sections = [
  { id: "discover", label: "Discover", shortLabel: "One class" },
  { id: "challenges", label: "Challenges", shortLabel: "Your turn" },
  { id: "timing", label: "AI timing", shortLabel: "Real decisions" },
];

export const original = [18, 24, 30, 36, 42, 48, 54, 60, 66];
export const retake = [...original.slice(0, 8), 90];
export const crossing = [...original.slice(0, 8), 33];
export const repeat = [...original.slice(0, 8), 30];
export const extreme = repeat.map((v, i) => i === 7 ? 96 : v);
export const tie = repeat.map((v, i) => i === 7 ? 54 : v);
export const eight = tie.slice(0, 8);
export const times = [1, 2, 2, 3, 4, 5, 6, 8, 41];
export const slower = [...times.slice(0, 8), 90];

export function countEdits(points: DataPoint[], start: number[]) {
  return points.filter((p, i) => p.value !== start[i]).length;
}

export const challenges = [
  { title: "Lift the average", task: "Raise the mean above 42 while keeping the median at 42.", start: original,
    hint: "Which values can grow without moving the fifth score?",
    why: "A larger total raised the mean. The fifth score is still 42." },
  { title: "Move the middle", task: "Make the median smaller than 40.", start: original,
    hint: "How many scores need to be below 40 for the fifth one to be below 40?",
    why: "At least five of the nine scores are now below 40." },
  { title: "Make a tie", task: "Create exactly two modes. They must share the highest count.", start: repeat,
    hint: "Compare the two tallest towers. A three-way tie doesn’t count.",
    why: "Two different scores share the highest frequency. Both are modes." },
  { title: "Make all three agree", task: "Make the mean, median and a single mode exactly equal. Can you do it by changing just one student’s score?", start: retake,
    hint: "Try a value already on the line. For a mean of x, the total must be nine times x.",
    why: "The balance point, middle score and most frequent score now coincide." },
];

export function checkChallenge(index: number, points: DataPoint[]) {
  const challenge = challenges[index]!;
  const edits = countEdits(points, challenge.start);
  const { sum, count, median, modeValues } = analyzeTypicalValues(points);
  let error = "";
  switch (index) {
    case 0:
      if (median !== 42) error = "The middle moved to " + median + ". Keep 42 in fifth place.";
      else if (sum <= count * 42) error = "The middle is right. Increase the total above 378.";
      break;
    case 1:
      if (median >= 40) error = "The fifth score is " + median + ". It must be strictly below 40.";
      break;
    case 2:
      if (modeValues.length !== 2) error = modeValues.length === 0 ? "No score repeats yet."
        : modeValues.length === 1 ? "Only " + modeValues[0] + " has the highest count."
        : modeValues.length + " scores are tied. Keep only two at the top.";
      break;
    case 3:
      if (modeValues.length !== 1) error = "First make one score more frequent than every other score.";
      else if (modeValues[0] !== median) error = "The mode is " + modeValues[0] + " but the middle is " + median + ".";
      else if (sum !== count * median) error = "Median and mode agree. The total is " + sum + " and needs to be " + (count * median) + " for that mean.";
      break;
    default: throw new Error("Unknown challenge");
  }
  return { error, edits, solved: !error };
}

export const summary = (values: number[]) => analyzeTypicalValues(makePoints(values));
