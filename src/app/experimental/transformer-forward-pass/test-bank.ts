import type { TestBank } from "@/lib/lesson-test";
import { transformerForwardPass as lesson } from "@/lib/experimental-lessons";

export const testBank: TestBank = {
  slug: lesson.slug,
  title: lesson.title,
  version: 1,
  objectives: [
    { id: "inputs", label: "Trace inputs and targets" },
    { id: "weights", label: "Map connections to tensor operations" },
    { id: "context", label: "Follow attention, residuals and loss" },
  ],
  questions: [
    {
      id: "targets", objective: "inputs", family: "shift", level: "foundation", type: "choice",
      prompt: "For the tokens “birds can fly .”, which word is the target at the input position “can”?",
      options: [{ id: "a", label: "birds" }, { id: "b", label: "can" }, { id: "c", label: "fly" }],
      correct: "c", explanation: "Each input predicts the next token. The target sequence starts one place later.",
    },
    {
      id: "ids", objective: "inputs", family: "lookup", level: "foundation", type: "choice",
      prompt: "What does an input token ID select in a learned embedding table?",
      options: [{ id: "row", label: "One row" }, { id: "head", label: "One attention head" }, { id: "prob", label: "A probability" }],
      correct: "row", explanation: "The ID is a row address. The numbers stored in that row are the token’s features.",
    },
    {
      id: "position", objective: "inputs", family: "order", level: "foundation", type: "choice",
      prompt: "The same token appears twice. What can distinguish the two vectors before the first block in this model?",
      options: [{ id: "id", label: "A fresh vocabulary ID for every occurrence" }, { id: "pos", label: "A different position vector" }, { id: "loss", label: "The batch loss" }],
      correct: "pos", explanation: "Both positions use the same token embedding. Their learned position vectors can differ.",
    },
    {
      id: "batch", objective: "inputs", family: "independence", level: "foundation", type: "choice",
      prompt: "With positions, masks and weights fixed, what happens to the first sentence’s predictions when another sentence joins this batch?",
      options: [{ id: "same", label: "They stay the same" }, { id: "mix", label: "They average with the new predictions" }, { id: "reset", label: "They reset to uniform probabilities" }],
      correct: "same", explanation: "The sentences share parameters. Attention and normalization operate within each example.",
    },
    {
      id: "pairs", objective: "inputs", family: "shift", level: "application", type: "number",
      prompt: "A sequence contains 9 tokens including punctuation. How many next-token pairs can you form within it?",
      correct: 8, explanation: "Drop the last token from the inputs and the first from the targets. Both lists have 8 entries.",
    },
    {
      id: "volume", objective: "inputs", family: "embedding-size", level: "application", type: "number",
      prompt: "Three sentences each have 5 input tokens. Each token gets 4 features. How many individual numbers fill the embedding output?",
      correct: 60, explanation: "The three axes contain 3 × 5 × 4 = 60 numbers.",
    },
    {
      id: "offset", objective: "inputs", family: "order", level: "application", type: "number",
      prompt: "One token feature is −2. Its matching position feature is 0.5. What number enters the first block at this coordinate?",
      correct: -1.5, explanation: "Add the two entries at the same coordinate. −2 + 0.5 = −1.5.",
    },
    {
      id: "vocab", objective: "inputs", family: "lookup", level: "application", type: "number",
      prompt: "A table has 50 vocabulary rows and 12 columns. How many features do you get when you look up one ID?",
      correct: 12, explanation: "One ID selects one complete row of 12 values.",
    },
    {
      id: "column", objective: "weights", family: "fan-in", level: "foundation", type: "choice",
      prompt: "In Y = X @ W, tokens occupy rows of X. Where are all incoming weights of output neuron 3?",
      options: [{ id: "in", label: "Row 3 of X" }, { id: "row", label: "Row 3 of W" }, { id: "col", label: "Column 3 of W" }],
      correct: "col", explanation: "Each weight column has one entry for every input feature feeding that output.",
    },
    {
      id: "axis", objective: "weights", family: "contract", level: "foundation", type: "choice",
      prompt: "Which axis is summed over when a token row is multiplied by a weight column?",
      options: [{ id: "b", label: "Examples" }, { id: "t", label: "Token positions" }, { id: "f", label: "Input features" }],
      correct: "f", explanation: "Each input feature contributes one product. Adding them produces one output value.",
    },
    {
      id: "relu", objective: "weights", family: "activation", level: "foundation", type: "number",
      prompt: "What value does ReLU produce for an input of −3?",
      correct: 0, explanation: "ReLU takes the larger of zero and the input.",
    },
    {
      id: "bias", objective: "weights", family: "offset", level: "foundation", type: "choice",
      prompt: "A dense layer adds a bias vector after multiplication. Which entries share one bias value?",
      options: [{ id: "col", label: "All tokens at the same output feature" }, { id: "row", label: "All features of one token" }, { id: "batch", label: "Every number in the batch" }],
      correct: "col", explanation: "A bias value belongs to one output feature and broadcasts across tokens and examples.",
    },
    {
      id: "products", objective: "weights", family: "contract", level: "application", type: "number",
      prompt: "Multiply input row [2, 3] by weight column [4, −1]. What is the result before bias?",
      correct: 5, explanation: "The two incoming wires contribute 8 and −3. Their sum is 5.",
    },
    {
      id: "output", objective: "weights", family: "fan-in", level: "application", type: "number",
      prompt: "A matrix of 6 token rows and 8 features multiplies an 8 × 16 weight matrix. How many numbers are in one output row?",
      correct: 16, explanation: "Each of the 16 weight columns produces one number for this token.",
    },
    {
      id: "unit", objective: "weights", family: "offset", level: "application", type: "number",
      prompt: "Two incoming wires contribute 3 and −5. The neuron has bias 1. What is its value before activation?",
      correct: -1, explanation: "Sum the products and add the bias once. 3 − 5 + 1 = −1.",
    },
    {
      id: "positive", objective: "weights", family: "activation", level: "application", type: "number",
      prompt: "ReLU receives [−3, 0, 2, −1, 4]. How many outputs are strictly positive?",
      correct: 2, explanation: "Only 2 and 4 survive as positive values. The rest are zero.",
    },
    {
      id: "mask", objective: "context", family: "causal", level: "foundation", type: "number",
      prompt: "After causal masking and softmax, what attention weight does a future token get?",
      correct: 0, explanation: "The mask sets its score to negative infinity. Exponentiating gives zero.",
    },
    {
      id: "skip", objective: "context", family: "residual", level: "foundation", type: "choice",
      prompt: "If the attention update is entirely zero, what leaves the first residual addition?",
      options: [{ id: "x", label: "The original input to the block" }, { id: "n", label: "The normalized input" }, { id: "z", label: "A zero vector" }],
      correct: "x", explanation: "The shortcut preserves the unnormalized input and adds the update to it.",
    },
    {
      id: "grade", objective: "context", family: "loss", level: "foundation", type: "choice",
      prompt: "Which probability determines the cross-entropy loss for one next-token target in this lesson?",
      options: [{ id: "max", label: "The largest probability" }, { id: "true", label: "The probability of the actual next token" }, { id: "mean", label: "The average probability" }],
      correct: "true", explanation: "The target ID selects its probability. Loss is the negative natural log of that value.",
    },
    {
      id: "norm", objective: "context", family: "attention", level: "foundation", type: "choice",
      prompt: "In one head, what competes for attention weight for a single reader?",
      options: [{ id: "src", label: "Allowed source positions" }, { id: "v", label: "Vocabulary entries" }, { id: "b", label: "Sentences in the batch" }],
      correct: "src", explanation: "Attention normalizes over source positions. The final prediction softmax compares vocabulary entries.",
    },
    {
      id: "visible", objective: "context", family: "causal", level: "application", type: "number",
      prompt: "In a sequence of 6 tokens with full causal attention and no padding, how many sources can the third token read, including itself?",
      correct: 3, explanation: "Only positions 1, 2 and 3 are visible to the third reader.",
    },
    {
      id: "sum", objective: "context", family: "residual", level: "application", type: "number",
      prompt: "A shortcut carries 4 at one feature. The MLP update there is −1.5. What is the new feature value?",
      correct: 2.5, explanation: "Add the matching entries. 4 − 1.5 = 2.5.",
    },
    {
      id: "average", objective: "context", family: "loss", level: "application", type: "number",
      prompt: "Two examples have three valid targets each. Their six token losses sum to 9. What is the mean batch loss?",
      correct: 1.5, explanation: "Divide by all six valid targets. 9 ÷ 6 = 1.5.",
    },
    {
      id: "mix", objective: "context", family: "attention", level: "application", type: "number",
      prompt: "Two sources have attention weights 0.25 and 0.75. Their values for one feature are 8 and 4. What is the mixed feature?",
      correct: 5, explanation: "The weighted sum is 0.25 × 8 + 0.75 × 4 = 5.",
    },
  ],
};
