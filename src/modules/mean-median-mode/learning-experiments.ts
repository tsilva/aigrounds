import { crossing, eight, extreme, original, repeat, retake, slower, tie, times } from "./scenario";

export type Question = {
  prompt: string;
  choices: string[];
  correct: number;
  feedback: string[];
};

export type Discovery = {
  title: string;
  idea: string;
  before: number[];
  after: number[];
  action: string;
  question: Question;
  explain: Question;
  takeaway: string;
};

export const discoveries: Discovery[] = [
  {
    title: "Find the balance point",
    idea: "A teacher wants one score to describe the class. The mean is what each student would get if everyone shared the points equally.",
    before: original, after: retake, action: "Move I to 90",
    question: {
      prompt: "Student I improves from 66 to 90. What happens to the mean?",
      choices: ["It stays at 42", "It rises by less than 24", "It rises by 24"], correct: 1,
      feedback: ["The middle stayed put, but the total went up by 24. Watch the support under the beam.",
        "The extra points pull the balance point right.",
        "One student gained 24. For everyone to gain 24, the class would need 216 extra points."],
    },
    explain: {
      prompt: "Why did the mean rise by about 2.7?",
      choices: ["The extra 24 points are shared across nine scores", "Only the highest score counts", "The middle student gained 2.7"], correct: 0,
      feedback: ["", "Try moving the lowest score. It also pulls on the beam.", "The fifth score is still 42. Check the change in the total."],
    },
    takeaway: "The total rose from 378 to 402. Every dot has equal weight, so the balance point moved by 24 ÷ 9 ≈ 2.7.",
  },
  {
    title: "Who’s in the middle?",
    idea: "The median is the middle after sorting. With nine students, four stand on each side of the fifth.",
    before: retake, after: crossing, action: "Move I to 33",
    question: {
      prompt: "Student I drops from 90 to 33. What will the new middle score be?",
      choices: ["42, like before", "33, the new score", "36, the former fourth score"], correct: 2,
      feedback: ["42 is now sixth. Follow the student labels as I crosses the middle.",
        "33 lands in fourth place. Count four students on either side of the middle.",
        "I moved ahead of D in the line, putting D in fifth place."],
    },
    explain: {
      prompt: "Why did the median move this time?",
      choices: ["Every change moves the median", "A different score now occupies fifth place", "The median always follows the mean"], correct: 1,
      feedback: ["Compare 66 → 90. Both were already above the middle.", "", "The mean is 38.3. The fifth score is 36."],
    },
    takeaway: "Distance alone didn’t matter. Moving past the middle changed the fifth score from 42 to 36.",
  },
  {
    title: "Find the tallest tower",
    idea: "The mode is the most frequent score. Here we say there’s no mode when every score is different.",
    before: crossing, after: repeat, action: "Move I to 30",
    question: {
      prompt: "Student I joins C at 30. What will the mode be?",
      choices: ["30", "2", "36"], correct: 0,
      feedback: ["Two students now share the same score.", "Two is the count. Which score has that count?", "36 is the middle. Count the blocks above 30."],
    },
    explain: {
      prompt: "Why is 30 the mode?",
      choices: ["It is the middle score", "It occurs twice and every other score occurs once", "The last score you move becomes the mode"], correct: 1,
      feedback: ["D still holds fifth place at 36.", "", "Moving I to 33 gave no repeats. The tower height matters."],
    },
    takeaway: "Three different answers describe the same class. The mean is 38, the median is 36 and the mode is 30.",
  },
  {
    title: "One extreme score",
    idea: "An outlier is unusually far from the other values. Watch how much it pulls on the balance point.",
    before: repeat, after: extreme, action: "Move H to 96",
    question: {
      prompt: "H rises from 60 to 96. Which summaries will change?",
      choices: ["All three", "Only the median", "Only the mean"], correct: 2,
      feedback: ["H stays last and no one joins a tower. Compare fifth place and the tallest stack.",
        "The fifth score is unchanged. Check which summary uses the extra 36 points.",
        "The middle and the most frequent score are unchanged."],
    },
    explain: {
      prompt: "Why are the other two unchanged?",
      choices: ["H stayed last and 30 still occurs most often", "Extreme scores never count", "Median and mode cannot change"], correct: 0,
      feedback: ["", "96 counts toward the total. The mean rose by 4.", "Remember what happened when I crossed the middle and joined C."],
    },
    takeaway: "The mean rose by 36 ÷ 9 = 4. The median stayed at 36 and the mode at 30.",
  },
  {
    title: "Two winning scores?",
    idea: "Two or more values can share the highest frequency.",
    before: extreme, after: tie, action: "Move H to 54",
    question: {
      prompt: "H joins G at 54. Which scores will be modes?",
      choices: ["54 alone", "30 and 54", "Neither"], correct: 1,
      feedback: ["Look at C and I as well. They form another tower of two.", "Both towers have two blocks.", "Ties for the highest repeated count give multiple modes."],
    },
    explain: {
      prompt: "What do the two modes have in common?",
      choices: ["They are the largest scores", "They are closest to the mean", "They each have the highest count"], correct: 2,
      feedback: ["30 is smaller than several other scores.", "The mean uses the total. The mode uses counts.", ""],
    },
    takeaway: "30 and 54 each occur twice. The count is two, and the modes are the scores themselves.",
  },
  {
    title: "An even class",
    idea: "Suppose I was absent. For eight scores, average the two middle scores after sorting.",
    before: tie, after: eight, action: "Remove I",
    question: {
      prompt: "Without I’s 30, which positions will be in the middle?",
      choices: ["Fourth and fifth", "Fifth only", "First and last"], correct: 0,
      feedback: ["Three students stand on either side of the middle pair.", "A single fifth score leaves four before it and three after.", "Those are the extremes. Count inward from both ends."],
    },
    explain: {
      prompt: "How do you get the new median?",
      choices: ["Choose 36 because it comes first", "Average 36 and 42", "Use the most frequent score"], correct: 1,
      feedback: ["Use both highlighted positions equally.", "", "54 is the mode. Look at positions four and five."],
    },
    takeaway: "The median is (36 + 42) ÷ 2 = 39. No student needs to have that score.",
  },
];

const metrics = ["Mean", "Median", "Mode"];
export const decisions = [
  {
    title: "A typical request", prompt: "Nine AI requests finished in the times shown. Which summary tells you how long the middle request took, from fastest to slowest?",
    choices: metrics, correct: 1, feedback: ["The average shares all the seconds, including the slowest wait.", "", "The most common wait can be far from the middle."],
    takeaway: "The fifth request took 4 seconds. Four were faster and four were slower.",
  },
  {
    title: "Budget the work", prompt: "One server handles these requests one after another. Which summary can you multiply by nine to recover the total busy time?",
    choices: metrics, correct: 0, feedback: ["", "The middle wait ignores how far away 41 is.", "A repeat count cannot recover the total."],
    takeaway: "The mean is 8 seconds. Nine requests took 9 × 8 = 72 seconds in total.",
  },
  {
    title: "The most common wait", prompt: "Which summary tells you the response time users saw most often?",
    choices: metrics, correct: 2, feedback: ["The average need not occur at all.", "The middle time occurred once. Which one repeated?", ""],
    takeaway: "2 seconds occurred twice. All the other times occurred once.",
  },
  {
    title: "A slower last reply", prompt: "The slowest request now takes " + slower[8] + " seconds instead of " + times[8] + ". What changes?",
    choices: ["Only the mean rises", "All three rise", "Only the median rises"], correct: 0,
    feedback: ["", "Did the order or the repeated times change?", "The fifth request still took 4 seconds. Which summary uses all the seconds?"],
    takeaway: "The extra 49 seconds raise the mean from 8 to about 13.4 seconds. The median stays at 4 and the mode at 2.",
  },
];
