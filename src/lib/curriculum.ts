import { plannedLessonGroups, plannedPlaygroundDefinitions } from "./planned-curriculum";

// Curriculum structure is independent of the component and tutor registries.
// A path is a recommendation, never an access restriction.
export type LearningPath = {
  id: string;
  title: string;
  summary: string;
  lessons: readonly string[];
  parentId?: string;
};

const publishedLessonGroups = [
  { slug: "linear-regression-line-fitting", title: "Fit a Line & Understand Its Loss", chapters: ["linear-regression-line-fitting", "least-squares-loss-landscape"] },
  { slug: "classification-metrics-foundations", title: "Classification Decisions & Metrics", chapters: ["classification-metrics-foundations", "confusion-matrix-thresholds"] },
  { slug: "type-i-type-ii-errors", title: "Errors, Power & Sample Planning", chapters: ["type-i-type-ii-errors", "power-effect-size-sample-size"] },
] as const;

export const lessonGroups = [...publishedLessonGroups, ...plannedLessonGroups];

export const foundationPhases = [
  {
    id: "foundation-1", title: "1. Understanding data",
    summary: "How do we describe and understand data?",
    lessons: [
      "mean-median-mode", "variance-standard-deviation", "quartiles-distributions-outliers",
      "sampling-representativeness", "covariance-correlation", "simpsons-paradox-confounding",
    ],
  },
  {
    id: "foundation-2", title: "2. Understanding uncertainty",
    summary: "How do we reason about uncertainty?",
    lessons: [
      "probability-rules", "conditional-probability", "bayes-rule",
      "random-variables-distributions", "expected-value-risk", "normal-distribution-z-scores",
      "sampling-uncertainty-intervals",
    ],
  },
  {
    id: "foundation-3", title: "3. Mathematical representations",
    summary: "How do we represent information mathematically?",
    lessons: [
      "functions-composition", "vectors-geometry", "vector-geometry-similarity",
      "matrices-linear-transformations", "matrix-multiplication", "tensor-shape-broadcasting",
    ],
  },
  {
    id: "foundation-4", title: "4. How machines learn",
    summary: "How does a machine learn?",
    lessons: [
      "linear-regression-line-fitting", "mse-mae-regression-losses", "derivatives-sensitivity",
      "partial-derivatives-gradients", "gradient-descent", "regression-gradient-updates",
      "learning-rates-convergence", "stochastic-gradient-noise",
    ],
  },
  {
    id: "foundation-5", title: "5. Classification and generalization",
    summary: "How do we know whether a model learned anything useful?",
    lessons: [
      "train-test-generalization", "overfitting-bias-variance", "linear-classification-boundaries",
      "logits-sigmoid-softmax", "cross-entropy-logistic-regression", "classification-metrics-foundations",
      "regularization", "cross-validation-baselines",
    ],
  },
  {
    id: "foundation-6", title: "6. Deep learning",
    summary: "How do neural networks learn complex relationships?",
    lessons: [
      "why-linear-models-fail", "activation-functions", "neural-network-forward-pass",
      "autograd-graphs", "backpropagation-inspector", "neural-network-training-loop",
      "vanishing-exploding-gradients", "adaptive-optimizers", "representations-model-inspection",
    ],
  },
  {
    id: "foundation-7", title: "7. Modern AI",
    summary: "How do modern AI architectures work?",
    lessons: [
      "convolutions-receptive-fields", "embedding-foundations", "byte-pair-encoding",
      "transformer-attention", "multi-head-attention", "positions-masking",
      "normalization-residuals", "transformer-block-residual-stream", "autoregressive-generation-decoding",
      "diffusion-denoising",
    ],
  },
  {
    id: "foundation-8", title: "8. Experimental thinking",
    summary: "How do we design reliable ML experiments?",
    lessons: [
      "leakage-selection-bias", "distribution-shift", "label-noise",
      "experiment-reproducibility", "hypothesis-testing-basics", "ablation-studies",
    ],
  },
] as const satisfies readonly LearningPath[];

// Keep the existing core URL and give each phase its own local step numbers.
export const coreLessonOrder = foundationPhases.flatMap(phase => phase.lessons);

const learningPathDefinitions: readonly LearningPath[] = [
  { id: "core", title: "Foundations", summary: "Sixty steps from describing data to designing reliable experiments.", lessons: coreLessonOrder },
  ...foundationPhases,
  { id: "probability", title: "Data & probability", summary: "Describe data, count outcomes and reason about uncertainty.", lessons: ["mean-median-mode", "quartiles-distributions-outliers", "variance-standard-deviation", "probability-rules", "conditional-probability", "bayes-rule", "random-variables-distributions", "bernoulli-categorical-binomial", "expected-value-risk", "law-large-numbers-simulation", "waiting-arrival-distributions", "pdf-cdf-probability-area", "normal-distribution-z-scores", "maximum-likelihood", "bayesian-parameter-estimation"] },
  { id: "inference", title: "Statistical inference", summary: "Separate sampling uncertainty, interval coverage and test decisions.", lessons: ["sampling-representativeness", "sampling-uncertainty-intervals", "central-limit-theorem", "student-t-intervals", "hypothesis-testing-basics", "type-i-type-ii-errors", "bayesian-parameter-estimation", "bayesian-frequentist"] },
  { id: "relationships", title: "Relationships & diagnostics", summary: "Inspect associations, residuals and repeated-fit behavior.", lessons: ["covariance-correlation", "correlation-shape-outliers", "simpsons-paradox-confounding", "linear-regression-line-fitting", "mse-mae-regression-losses", "r-squared-residual-diagnostics", "train-test-generalization", "overfitting-bias-variance", "learning-curves-data-budgets"] },
  { id: "relationships-bayesian", title: "Relationships · optional Bayesian regression", summary: "Build on fitted lines and parameter posteriors to compare posterior weights and predictive uncertainty.", lessons: ["linear-regression-line-fitting", "normal-distribution-z-scores", "bayesian-parameter-estimation", "bayesian-regression"], parentId: "relationships" },
  { id: "evaluation", title: "Evaluate a classifier", summary: "Choose denominators, compare cutoffs and check probability calibration.", lessons: ["logits-sigmoid-softmax", "linear-classification-boundaries", "cross-entropy-logistic-regression", "classification-metrics-foundations", "cross-validation-baselines", "cost-sensitive-thresholds", "evaluating-classifier-rankings", "calibration-reliability-diagrams", "multiclass-metric-averaging", "fitting-calibrators"] },
  { id: "model-selection", title: "Model selection & experiments", summary: "Choose models with honest validation and controlled comparisons.", lessons: ["train-test-generalization", "cross-validation-baselines", "leakage-selection-bias", "distribution-shift", "experiment-reproducibility", "overfitting-bias-variance", "ablation-studies", "learning-curves-data-budgets", "hyperparameter-search", "bayesian-parameter-estimation", "bayesian-hyperparameter-search"] },
  { id: "training", title: "Training & optimization", summary: "Inspect optimizer state, stabilization, regularization and adaptation.", lessons: ["derivatives-sensitivity", "partial-derivatives-gradients", "gradient-descent", "regression-gradient-updates", "learning-rates-convergence", "stochastic-gradient-noise", "neural-network-forward-pass", "network-capacity-width-depth", "weight-initialization", "neural-network-training-loop", "adaptive-optimizers", "learning-rate-schedules", "vanishing-exploding-gradients", "gradient-flow-clipping", "dropout", "early-stopping", "debugging-neural-networks", "transfer-learning"] },
  { id: "data-preparation", title: "Data preparation", summary: "Encode features and handle rare classes without evaluation leakage.", lessons: ["missing-data-imputation", "label-noise", "feature-scaling", "categorical-feature-engineering", "feature-binning", "evaluating-classifier-rankings", "class-weighting", "cross-validation-baselines", "resampling-imbalanced-data", "synthetic-minority-sampling"] },
  { id: "classical", title: "Classical machine learning", summary: "Introduce neighbor, linear and tree decisions before ensembles, with optional probabilistic and margin-based model families.", lessons: ["classification-metrics-foundations", "feature-scaling", "distance-metrics", "knn-classification", "linear-classification-boundaries", "cross-entropy-logistic-regression", "why-linear-models-fail", "nonlinear-features", "entropy-information", "decision-trees", "overfitting-bias-variance", "cross-validation-baselines", "inductive-bias", "bagging-random-forests", "boosting", "stacking"] },
  { id: "classical-naive-bayes", title: "Classical ML · optional Naive Bayes", summary: "Build class scores from conditional feature likelihoods and inspect smoothing.", lessons: ["conditional-probability", "bayes-rule", "naive-bayes-smoothing"], parentId: "classical" },
  { id: "classical-svm", title: "Classical ML · optional support vectors", summary: "Move from linear margins to nonlinear kernel boundaries without interrupting the introductory classifier sequence.", lessons: ["linear-classification-boundaries", "regularization", "svm-margins", "svm-kernels"], parentId: "classical" },
  { id: "retrieval", title: "Build a retrieval pipeline", summary: "Go directly from distances and vectors to retrieval, ranking and grounded answers.", lessons: ["feature-scaling", "distance-metrics", "vector-geometry-similarity", "embedding-foundations", "embedding-retrieval", "retrieval-ranking-metrics", "rag-pipeline", "rag-groundedness-metrics", "evidence-sufficiency-guardrails", "document-chunking", "tokenization-choices", "sparse-retrieval-bm25", "hybrid-retrieval-reranking", "query-rewriting-retrieval", "contrastive-loss"] },
  { id: "retrieval-indexing", title: "Retrieval · optional search scaling", summary: "Compare clustered candidate search with an exact baseline after the basic retrieval pipeline.", lessons: ["distance-metrics", "distance-concentration", "k-means-clustering", "embedding-retrieval", "retrieval-ranking-metrics", "approximate-neighbor-search"], parentId: "retrieval" },
  { id: "projection", title: "Projection & dimensionality reduction", summary: "Go from distances and vector projections to PCA, SVD and nonlinear neighborhood maps; clustering is an optional branch.", lessons: ["feature-scaling", "distance-metrics", "distance-concentration", "vector-geometry-similarity", "projection-foundations", "pca-principal-components", "linear-transformations-eigenvectors", "svd-low-rank-approximation", "visualizing-high-dimensional-data"] },
  { id: "projection-clustering", title: "Projection · optional clustering", summary: "Compare hard assignments with soft Gaussian memberships after shared distance foundations.", lessons: ["feature-scaling", "distance-metrics", "k-means-clustering", "normal-distribution-z-scores", "conditional-probability", "gaussian-mixtures-em"], parentId: "projection" },
  { id: "tools", title: "Math & implementation tools", summary: "Learn matrix and tensor rules at the point you need them.", lessons: ["functions-composition", "exponentials-logarithms", "vectors-geometry", "vector-geometry-similarity", "matrices-linear-transformations", "matrix-multiplication", "tensor-shape-broadcasting", "linear-transformations-eigenvectors", "projection-foundations", "svd-low-rank-approximation", "floating-point-precision", "stable-softmax-logsumexp"] },
  { id: "information", title: "Information theory", summary: "Connect surprise, expected information and directional distribution mismatch.", lessons: ["bernoulli-categorical-binomial", "conditional-probability", "entropy-information", "cross-entropy-logistic-regression", "kl-divergence"] },
  { id: "vision", title: "Vision", summary: "Prepare images and trace convolution, pooling and normalization before choosing an optional application branch.", lessons: ["representations-model-inspection", "pytorch-image-augmentations", "label-mixing-image-transforms", "convolutions-receptive-fields", "tensor-shape-broadcasting", "batch-normalization", "cnn-residual-connections", "neural-style-transfer"] },
  { id: "efficient-vision", title: "Vision · optional efficient architectures", summary: "Compare channel factorization, parallel receptive fields and compute allocation.", lessons: ["convolutions-receptive-fields", "depthwise-separable-convolutions", "multiscale-convolution-branches", "channel-attention-gates", "network-capacity-width-depth", "compound-network-scaling"], parentId: "vision" },
  { id: "vision-detection", title: "Vision · optional detection & OCR", summary: "Inspect boxes and filtering, then decode dense line predictions on real document pixels.", lessons: ["convolutions-receptive-fields", "tensor-shape-broadcasting", "object-detection-boxes", "ocr-line-detection"], parentId: "vision" },
  { id: "vision-segmentation", title: "Vision · optional segmentation", summary: "Trace learned upsampling and spatial skip connections into pixelwise outputs.", lessons: ["convolutions-receptive-fields", "tensor-shape-broadcasting", "transposed-convolution-geometry", "unet-segmentation"], parentId: "vision" },
  { id: "vision-transformers", title: "Vision · optional image transformers", summary: "Apply token, position and attention foundations to image patches.", lessons: ["transformer-attention", "multi-head-attention", "positions-masking", "transformer-block-residual-stream", "vision-transformer-patches"], parentId: "vision" },
  { id: "transformers", title: "Understand transformers", summary: "Trace tokens through attention and a complete decoder block.", lessons: ["byte-pair-encoding", "tokenization-choices", "llm-loss-perplexity", "vector-geometry-similarity", "embedding-foundations", "matrix-multiplication", "logits-sigmoid-softmax", "transformer-attention", "multi-head-attention", "positions-masking", "normalization-residuals", "transformer-block-residual-stream"] },
  { id: "transformers-encoder", title: "Transformers · optional masked objectives", summary: "Compare causal targets with bidirectional visibility and masked-token supervision.", lessons: ["self-supervised-objectives", "positions-masking", "masked-language-modeling"], parentId: "transformers" },
  { id: "generation", title: "Understand text generation", summary: "Follow token probabilities into decoding and operating metrics; training and inference optimizations are optional paths.", lessons: ["logits-sigmoid-softmax", "byte-pair-encoding", "llm-loss-perplexity", "autoregressive-generation-decoding", "llm-app-ops-metrics"] },
  { id: "generation-efficiency", title: "Generation · optional inference efficiency", summary: "Inspect cached tensors, head sharing, draft verification and tiled attention after basic decoding.", lessons: ["autoregressive-generation-decoding", "transformer-attention", "multi-head-attention", "transformer-block-residual-stream", "kv-caching", "grouped-query-attention", "speculative-decoding", "gpu-memory-compute", "stable-softmax-logsumexp", "flash-attention-tiling"], parentId: "generation" },
  { id: "sequence-models", title: "Sequence & language models", summary: "Compare fixed context, recurrent memory, temporal credit and cross-attention.", lessons: ["llm-loss-perplexity", "bigram-language-model", "neural-network-forward-pass", "fixed-window-language-model", "recurrent-hidden-state", "gated-recurrent-memory", "backpropagation-through-time", "transformer-attention", "multi-head-attention", "seq2seq-cross-attention"] },
  { id: "representations", title: "Learn representations", summary: "Learn embeddings, reconstruction and self-supervised representations.", lessons: ["embedding-foundations", "embedding-retrieval", "neural-network-training-loop", "representations-model-inspection", "word2vec-negative-sampling", "self-supervised-objectives", "autoencoders-latent-bottleneck", "denoising-autoencoders", "sparse-autoencoder-features", "contrastive-loss", "contrastive-infonce", "clip-image-text-alignment"] },
  { id: "nlp-applications", title: "Structured NLP · foundations", summary: "Refresh token scores and text-evaluation conventions, then choose an entity-label or answer-span application.", lessons: ["tokenization-choices", "logits-sigmoid-softmax", "reference-answer-metrics", "edit-distance-error-rates"] },
  { id: "nlp-entities", title: "Structured NLP · optional entities", summary: "Predict entity spans before adding transition scores and constrained decoding.", lessons: ["token-classification-entities", "crf-sequence-decoding"], parentId: "nlp-applications" },
  { id: "nlp-qa", title: "Structured NLP · optional answer spans", summary: "Select valid answer spans or no answer independently of the entity/CRF branch.", lessons: ["extractive-question-answering"], parentId: "nlp-applications" },
  { id: "adaptation", title: "Adapt pretrained models", summary: "Move from frozen features to fine-tuning, adapters and preferences.", lessons: ["transfer-learning", "matrix-multiplication", "transformer-block-residual-stream", "instruction-tuning", "lora-low-rank-adapters", "soft-prompts-prefix-tuning", "floating-point-precision", "gpu-memory-compute", "fine-tuning-memory-budgets", "preference-judge-metrics", "kl-divergence", "instruction-tuning-preferences"] },
  { id: "audio", title: "Audio & speech", summary: "Connect waveforms and spectrograms with unaligned speech targets.", lessons: ["audio-waveforms-sampling", "audio-spectrograms", "mel-frequency-features", "ctc-alignment", "edit-distance-error-rates"] },
  { id: "generative", title: "Generative models · foundations", summary: "Refresh training and noise, then choose a latent, adversarial or diffusion branch with its own relevant loss refreshers.", lessons: ["neural-network-training-loop", "normal-distribution-z-scores"] },
  { id: "generative-latents", title: "Generative models · optional latent models", summary: "Compare reconstruction bottlenecks, probabilistic latents and discrete codebooks.", lessons: ["autoencoders-latent-bottleneck", "self-supervised-objectives", "denoising-autoencoders", "kl-divergence", "variational-autoencoders", "k-means-clustering", "vqvae-codebooks"], parentId: "generative" },
  { id: "generative-adversarial", title: "Generative models · optional adversarial training", summary: "Inspect the generator/discriminator game without taking the latent-model sequence.", lessons: ["neural-network-training-loop", "cross-entropy-logistic-regression", "gan-adversarial-training"], parentId: "generative" },
  { id: "generative-diffusion", title: "Generative models · optional diffusion", summary: "Learn noise and reverse sampling first; latent conditioning is a later composition, with architecture refreshers available separately.", lessons: ["normal-distribution-z-scores", "neural-network-training-loop", "diffusion-denoising", "diffusion-sampling-budgets", "variational-autoencoders", "seq2seq-cross-attention", "latent-diffusion"], parentId: "generative" },
  { id: "llm-evaluation", title: "Evaluate an LLM", summary: "Compare answer scores, judges, safety and operating tradeoffs.", lessons: ["reference-answer-metrics", "benchmark-scores-pass-k", "preference-judge-metrics", "safety-refusal-robustness-metrics", "embedding-retrieval", "retrieval-ranking-metrics", "rag-pipeline", "rag-groundedness-metrics", "llm-hallucination-uncertainty", "evidence-sufficiency-guardrails", "llm-app-ops-metrics"] },
  { id: "search", title: "Reinforcement learning", summary: "Explore rewards and sequential decisions before choosing values, policies or planning.", lessons: ["expected-value-risk", "exploration-exploitation", "sequential-decisions-returns", "reward-hacking", "on-off-policy"] },
  { id: "rl-values", title: "Reinforcement learning · value-based methods", summary: "Connect expected future rewards to learned action values.", lessons: ["sequential-decisions-returns", "bellman-equation", "q-learning", "on-off-policy", "neural-network-training-loop", "deep-q-networks"], parentId: "search" },
  { id: "rl-policy", title: "Reinforcement learning · policy gradients", summary: "Follow a trajectory from policy gradients through a critic and advantage estimates to PPO.", lessons: ["sequential-decisions-returns", "logits-sigmoid-softmax", "backpropagation-inspector", "policy-gradients", "n-step-return-targets", "actor-critic", "generalized-advantage-estimation", "ppo-policy-updates"], parentId: "search" },
  { id: "rl-planning", title: "Reinforcement learning · planning", summary: "Compare tree search with updates from a learned model.", lessons: ["exploration-exploitation", "sequential-decisions-returns", "monte-carlo-tree-search", "q-learning", "model-based-rl", "prioritized-planning"], parentId: "search" },
  { id: "continuous-control", title: "Continuous control", summary: "Move from actor–critic foundations to bounded actions and off-policy control.", lessons: ["n-step-return-targets", "actor-critic", "continuous-control-policies", "deep-q-networks", "soft-actor-critic", "td3-delayed-updates"] },
  { id: "efficiency", title: "Model efficiency", summary: "Compare compression, memory traffic and sparse computation.", lessons: ["floating-point-precision", "linear-quantization-int4", "neural-network-training-loop", "stochastic-gradient-noise", "gradient-accumulation", "quantization-aware-training", "binary-ternary-training", "logits-sigmoid-softmax", "kl-divergence", "knowledge-distillation", "model-pruning", "matrix-multiplication", "tensor-shape-broadcasting", "gpu-memory-compute", "transformer-attention", "flash-attention-tiling", "transformer-block-residual-stream", "mixture-of-experts-routing"] },
  { id: "interpretability", title: "Interpretability & input robustness", summary: "Compare local explanations, attribution assumptions and input attacks.", lessons: ["representations-model-inspection", "integrated-gradients", "lime-local-surrogates", "shap-feature-attribution", "convolutions-receptive-fields", "grad-cam", "adversarial-perturbations"] },
  { id: "advanced", title: "Advanced learning & phenomena", summary: "Explore task adaptation, graph structure and unusual learning curves.", lessons: ["transfer-learning", "regularization", "continual-learning", "continual-parameter-protection", "task-parameter-isolation", "calibration-reliability-diagrams", "active-learning", "overfitting-bias-variance", "learning-curves-data-budgets", "curriculum-training-order", "matrix-multiplication", "graph-message-passing", "few-shot-meta-learning", "meta-learning-inner-outer-loops", "multi-task-loss-balancing", "double-descent", "grokking-delayed-generalization"] },
  { id: "alternatives", title: "Alternative architectures & learning", summary: "Explore energy-based memory, external state, continuous depth and gradient-free search.", lessons: ["matrix-multiplication", "hopfield-associative-memory", "rbm-gibbs-sampling", "recurrent-hidden-state", "transformer-attention", "differentiable-memory-addressing", "neural-memory-read-write", "convolutions-receptive-fields", "capsule-routing", "cnn-residual-connections", "neural-odes", "neural-network-training-loop", "forward-forward-learning", "neuroevolution"] },
];

export const referenceSlugs = ["ai-concept-atlas", "zero-knowledge-proofs"] as const;
export function getLessonGroup(slug: string) {
  return lessonGroups.find(group => group.chapters.some(chapter => chapter === slug));
}
export function canonicalLessonSlug(slug: string) {
  return getLessonGroup(slug)?.slug ?? slug;
}
export function getLearningPath(id?: string | null) {
  return learningPaths.find(path => path.id === id);
}
export function getLessonPath(slug: string, preferred?: string | null) {
  const canonical = canonicalLessonSlug(slug);
  const requested = getLearningPath(preferred);
  return requested?.lessons.includes(canonical) ? requested : learningPaths.find(path => path.lessons.includes(canonical));
}
export function lessonHref(slug: string, path?: string) {
  return `/playgrounds/${slug}${getLearningPath(path) ? `?path=${encodeURIComponent(path!)}` : ""}`;
}

// Optional refreshers remain visible without moving specialist material into the core.
export type Prerequisite = { concept: string; lesson?: string; refresherOnly?: boolean };
export const lessonPrerequisites: Record<string, readonly Prerequisite[]> = {
  ...Object.fromEntries(plannedPlaygroundDefinitions.map(lesson => [lesson.slug, lesson.prerequisites])),
  "ocr-line-detection": [{ concept: "Image grids and convolution stride", lesson: "convolutions-receptive-fields", refresherOnly: true }, { concept: "Tensor axes and indexing", lesson: "tensor-shape-broadcasting" }, { concept: "Sigmoid scores", lesson: "activation-functions" }],
  "least-squares-loss-landscape": [{ concept: "Straight-line parameters and residuals", lesson: "linear-regression-line-fitting" }],
  "confusion-matrix-thresholds": [{ concept: "Confusion counts, precision and recall", lesson: "classification-metrics-foundations" }],
  "power-effect-size-sample-size": [{ concept: "Conditional false alarms and misses", lesson: "type-i-type-ii-errors" }],
  "variance-standard-deviation": [{ concept: "Arithmetic means", lesson: "mean-median-mode" }],
  "linear-regression-line-fitting": [{ concept: "Paired X/Y coordinates and signed subtraction" }],
  "gradient-descent": [{ concept: "Gradient direction", lesson: "partial-derivatives-gradients", refresherOnly: true }, { concept: "Parameters and squared prediction error", lesson: "linear-regression-line-fitting" }],
  "train-test-generalization": [{ concept: "Predictions and squared error", lesson: "linear-regression-line-fitting" }],
  "linear-classification-boundaries": [{ concept: "Signed numbers and weighted sums" }],
  "classification-metrics-foundations": [{ concept: "Binary labels, counts and fractions" }],
  regularization: [{ concept: "Squared error and parameter updates", lesson: "gradient-descent" }, { concept: "Signed class scores", lesson: "logits-sigmoid-softmax", refresherOnly: true }],
  "activation-functions": [{ concept: "Signed scalar inputs" }],
  "neural-network-forward-pass": [{ concept: "Weighted sums and ReLU", lesson: "activation-functions" }],
  "autograd-graphs": [{ concept: "Local slopes", lesson: "derivatives-sensitivity", refresherOnly: true }],
  "backpropagation-inspector": [{ concept: "Forward activations", lesson: "neural-network-forward-pass" }, { concept: "Probability loss", lesson: "cross-entropy-logistic-regression", refresherOnly: true }, { concept: "Local gradients", lesson: "autograd-graphs" }],
  "neural-network-training-loop": [{ concept: "Forward pass", lesson: "neural-network-forward-pass" }, { concept: "Probability loss", lesson: "cross-entropy-logistic-regression", refresherOnly: true }, { concept: "Backward gradients", lesson: "backpropagation-inspector" }, { concept: "Train/validation/test roles", lesson: "train-test-generalization" }],
  "probability-rules": [{ concept: "Counts and fractions" }],
  "conditional-probability": [{ concept: "Overlaps and reference groups", lesson: "probability-rules" }],
  "bayes-rule": [{ concept: "Conditional rates", lesson: "conditional-probability" }],
  "bernoulli-categorical-binomial": [{ concept: "Complementary probabilities", lesson: "probability-rules" }],
  "expected-value-risk": [{ concept: "Discrete probability mass", lesson: "random-variables-distributions", refresherOnly: true }],
  "law-large-numbers-simulation": [{ concept: "Expected averages", lesson: "expected-value-risk" }],
  "waiting-arrival-distributions": [{ concept: "Independent Bernoulli trials", lesson: "bernoulli-categorical-binomial" }],
  "pdf-cdf-probability-area": [{ concept: "Interval bounds and probability" }],
  "normal-distribution-z-scores": [{ concept: "Continuous probability area", lesson: "random-variables-distributions", refresherOnly: true }, { concept: "Standard deviation", lesson: "variance-standard-deviation" }],
  "central-limit-theorem": [{ concept: "Sampling distributions and SE", lesson: "sampling-uncertainty-intervals", refresherOnly: true }, { concept: "Normal Z scores", lesson: "normal-distribution-z-scores" }],
  "hypothesis-testing-basics": [{ concept: "SE and normal probabilities", lesson: "sampling-uncertainty-intervals", refresherOnly: true }, { concept: "Conditional probability", lesson: "conditional-probability" }],
  "type-i-type-ii-errors": [{ concept: "Null hypotheses and decision cutoffs", lesson: "hypothesis-testing-basics" }],
  "covariance-correlation": [{ concept: "Means and spread; sample SD is defined in this lesson", lesson: "variance-standard-deviation" }],
  "correlation-shape-outliers": [{ concept: "Pearson correlation", lesson: "covariance-correlation" }],
  "simpsons-paradox-confounding": [{ concept: "Fractions within groups", lesson: "conditional-probability", refresherOnly: true }],
  "r-squared-residual-diagnostics": [{ concept: "Residuals and squared error", lesson: "linear-regression-line-fitting" }],
  "calibration-reliability-diagrams": [{ concept: "Probability versus correctness", lesson: "cross-entropy-logistic-regression", refresherOnly: true }],
  "feature-scaling": [{ concept: "Means, ranges and population SD", lesson: "variance-standard-deviation" }],
  "distance-metrics": [{ concept: "Coordinates, absolute differences and square roots" }],
  "vector-geometry-similarity": [{ concept: "Signed coordinates, ratios and Euclidean length", lesson: "vectors-geometry", refresherOnly: true }],
  "embedding-retrieval": [{ concept: "Vector similarity", lesson: "vector-geometry-similarity" }],
  "retrieval-ranking-metrics": [{ concept: "Ranked results and relevance labels", lesson: "embedding-retrieval" }],
  "rag-pipeline": [{ concept: "Embedding retrieval", lesson: "embedding-retrieval" }, { concept: "Ranking and top-k", lesson: "retrieval-ranking-metrics" }],
  "rag-groundedness-metrics": [{ concept: "Retrieved context and answer evidence", lesson: "rag-pipeline" }],
  "contrastive-loss": [{ concept: "Embedding distance", lesson: "embedding-retrieval" }, { concept: "Squared penalties and optimization", lesson: "gradient-descent" }],
  "k-means-clustering": [{ concept: "Means and squared distances", lesson: "distance-metrics" }],
  "projection-foundations": [{ concept: "Dot products and vector length", lesson: "vector-geometry-similarity" }],
  "pca-principal-components": [{ concept: "Projection and reconstruction", lesson: "projection-foundations" }, { concept: "Variance", lesson: "variance-standard-deviation" }],
  "matrix-multiplication": [{ concept: "Products, sums and rectangular arrays" }],
  "tensor-shape-broadcasting": [{ concept: "Axis sizes, zero-based indices and addition" }],
  "entropy-information": [{ concept: "Categorical probabilities", lesson: "bernoulli-categorical-binomial" }, { concept: "Conditional probability", lesson: "conditional-probability" }],
  "kl-divergence": [{ concept: "Weighted surprise", lesson: "entropy-information" }, { concept: "Probability loss", lesson: "cross-entropy-logistic-regression", refresherOnly: true }],
  "pytorch-image-augmentations": [{ concept: "RGB pixels, labels and transform order" }],
  "label-mixing-image-transforms": [{ concept: "Image transforms", lesson: "pytorch-image-augmentations" }, { concept: "Target weights and cross entropy", lesson: "cross-entropy-logistic-regression", refresherOnly: true }],
  "batch-normalization": [{ concept: "Activations", lesson: "neural-network-forward-pass" }, { concept: "Population variance", lesson: "variance-standard-deviation" }, { concept: "Training versus inference" }],
  "byte-pair-encoding": [{ concept: "Adjacent symbols and frequency counts" }],
  "llm-loss-perplexity": [{ concept: "True-outcome log loss", lesson: "cross-entropy-logistic-regression", refresherOnly: true }, { concept: "Tokens", lesson: "byte-pair-encoding" }],
  "transformer-attention": [{ concept: "Vector dot products", lesson: "vector-geometry-similarity" }, { concept: "Softmax", lesson: "logits-sigmoid-softmax", refresherOnly: true }],
  "transformer-block-residual-stream": [{ concept: "Attention", lesson: "transformer-attention" }, { concept: "Masking and position signals", lesson: "positions-masking", refresherOnly: true }, { concept: "Normalization", lesson: "normalization-residuals", refresherOnly: true }, { concept: "Matrix multiplication", lesson: "matrix-multiplication" }, { concept: "Forward activations", lesson: "neural-network-forward-pass" }],
  "linear-quantization-int4": [{ concept: "Subtraction, division and nearest integers" }],
  "autoregressive-generation-decoding": [{ concept: "Tokens", lesson: "byte-pair-encoding" }, { concept: "Softmax", lesson: "logits-sigmoid-softmax", refresherOnly: true }, { concept: "Next-token prediction", lesson: "llm-loss-perplexity", refresherOnly: true }],
  "reference-answer-metrics": [{ concept: "Token counts, overlap and fractions" }],
  "benchmark-scores-pass-k": [{ concept: "Correct-answer counts and sampling budgets" }],
  "preference-judge-metrics": [{ concept: "Weighted rubrics and pairwise outcomes" }],
  "safety-refusal-robustness-metrics": [{ concept: "False positives, misses and eligible denominators", lesson: "classification-metrics-foundations" }],
  "llm-app-ops-metrics": [{ concept: "Generated token work and request timelines", lesson: "autoregressive-generation-decoding" }],
  "exploration-exploitation": [{ concept: "Observed sample means and rewards", lesson: "expected-value-risk" }],
  "monte-carlo-tree-search": [{ concept: "UCB exploration scores", lesson: "exploration-exploitation" }],
};

// Preserve preference order whenever prerequisites do not require a move.
// Paths may assume foundations elsewhere, but may not reverse dependencies
// when both lessons are present. The approved core retains its exact sequence.
function orderWithPrerequisites(preference: readonly string[]): string[] {
  const normalizedPreference = preference.map(canonicalLessonSlug);
  const candidates = new Set(normalizedPreference);
  const ordered: string[] = [];
  const visiting = new Set<string>();
  const visited = new Set<string>();
  function append(slug: string) {
    if (visited.has(slug)) return;
    if (visiting.has(slug)) throw new Error(`Cyclic curriculum prerequisite: ${slug}`);
    visiting.add(slug);
    for (const prerequisite of (getLessonGroup(slug)?.chapters ?? [slug]).flatMap(chapter => lessonPrerequisites[chapter] ?? [])) {
      if (!prerequisite.lesson || prerequisite.refresherOnly) continue;
      const dependency = canonicalLessonSlug(prerequisite.lesson);
      if (dependency !== slug && candidates.has(dependency)) append(dependency);
    }
    visiting.delete(slug);
    visited.add(slug);
    ordered.push(slug);
  }
  for (const slug of normalizedPreference) append(slug);
  return ordered;
}

export const learningPaths: readonly LearningPath[] = learningPathDefinitions.map(path => ({
  ...path,
  lessons: path.id === "core" ? path.lessons : orderWithPrerequisites(path.lessons),
}));

// Learner order follows path foundations and prerequisites, independently of the build queue.
// Shared chapters resolve to one dashboard card; every card appears once.
export const dashboardLessonPlanOrder: readonly string[] = orderWithPrerequisites([
  ...coreLessonOrder,
  ...learningPaths.flatMap(path => path.lessons), ...referenceSlugs,
]);
