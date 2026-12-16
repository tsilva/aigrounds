// Experiments have their own routes and never occupy a step in a learning path.
export const transformerForwardPass = {
  slug: "transformer-forward-pass",
  title: "Transformer Forward Pass",
  summary: "Follow one prediction from token IDs to loss. See how each connection maps to a tensor calculation, one step at a time.",
  tag: "Transformers",
  concepts: ["Pixel School", "tensor ops", "matrix multiplication", "embeddings", "attention", "causal mask", "residual connections", "batch", "cross-entropy"],
  goals: [
    "Turn a batch of sentences into input IDs and next-token targets.",
    "Match a neuron's incoming connections to a matrix multiplication.",
    "Trace masked attention, residual additions and the final batch loss.",
  ],
};

export const experimentalLessons = [transformerForwardPass];

export function selectExperiments(query: string, pathIndex: number) {
  if (pathIndex >= 0) return [];
  const text = query.trim().toLowerCase();
  return experimentalLessons.filter(lesson =>
    ["Experimental lessons", lesson.title, lesson.slug, lesson.summary, lesson.tag, ...lesson.concepts]
      .join(" ").toLowerCase().includes(text),
  );
}
