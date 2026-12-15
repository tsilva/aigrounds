# Curriculum

Foundations consists of 60 lessons in eight phases. The 28 specializations
and 19 optional branches reuse relevant foundations and add deeper topics.
All published lessons are open regardless of previous progress.
The dashboard is the learner-facing lesson plan. `src/lib/curriculum.ts` defines
its order, path membership, chapter groups and prerequisite concepts; metadata
defines published versus planned status.

## Applied structure

- The full catalog begins with the foundations in order. Select **Foundations**
  for the complete 60-step route or choose a numbered phase for its question
  and local order. The existing `?path=core` link opens Foundations.
- Select a specialization or search for its exact title to follow its own order.
  **Available now** hides unwritten steps and preserves the remaining numbers.
  Progress counts a paired card as passed when both chapters have passed tests.
- A refresher marked coming soon names the concept without linking to a missing
  route. Optional refreshers never force a later topic into an earlier phase.
- The dashboard owns lesson navigation. Lessons retain chapter
  links and prerequisite refreshers; experiment rails end at the AI Guide invitation
  without a continuation or review footer. No account is required.
- Visits, existing self-reported reviews and successful **explicit transfer checks**
  are separate records. Existing review history is retained after removing the
  lesson-footer review control. Regular experiment completion does not establish transfer.
  Lessons without an explicit transfer result do not produce a transfer record.
- After a day, completed transfer chapters offer a recall prompt tied to that
  chapter's learning goal. These prompts invite practice; they do not grade or
  claim retained mastery. Progress stays in local storage, with an in-memory
  fallback when storage is unavailable.
- The Concept Atlas and Zero Knowledge Proofs appear in the gallery as reference
  and extra entries outside the numbered course.

Each of these three published cards keeps two linked chapters with their
original engines, scenarios, guided experiments and AI Guides.

| Group | Chapter 1 | Chapter 2 |
| --- | --- | --- |
| Fit a Line & Understand Its Loss | Linear Regression Line Fitting | Least Squares Loss Landscape |
| Classification Decisions & Metrics | Classification Metrics Foundations | Confusion Matrix & Thresholds |
| Errors, Power & Sample Planning | Type I & Type II Errors Lab | Power, Effect Size & Sample Size Lab |

The 67 published playgrounds share 64 cards, including two reference or extra entries.

## Foundations

28 lessons are available and 32 are planned. The numbers below refer to the
complete path. Each phase can also be studied independently.

### 1. Understanding data

How do we describe and understand data?

1. Mean, Median & Mode Lab
2. Variance & Standard Deviation Lab
3. Quartiles, Distributions & Outliers **(planned)**
4. Sampling & Representativeness **(planned)**
5. Covariance & Correlation Map
6. Simpson's Paradox & Confounding Lab

### 2. Understanding uncertainty

How do we reason about uncertainty?

7. Probability Rules Simulator
8. Conditional Probability & Independence Lab
9. Bayes Rule Playground
10. Random Variables & Distributions **(planned)**
11. Expected Value & Risk Lab
12. Normal Distribution & Z-Scores Lab
13. Sampling Uncertainty & Confidence Intervals **(planned)**

### 3. Mathematical representations

How do we represent information mathematically?

14. Functions & Composition **(planned)**
15. Vectors & Geometry **(planned)**
16. Vector Geometry & Similarity Lab
17. Matrices & Linear Transformations **(planned)**
18. Matrix Multiplication Lab
19. Tensor Shape & Broadcasting Lab

### 4. How machines learn

How does a machine learn?

20. Fit a Line & Understand Its Loss
21. Regression Losses: MSE vs MAE **(planned)**
22. Derivatives & Local Sensitivity **(planned)**
23. Partial Derivatives & Gradients **(planned)**
24. Gradient Descent Playground
25. From Regression Loss to Parameter Updates **(planned)**
26. Learning Rates & Convergence **(planned)**
27. Stochastic Gradient Descent & Mini-Batches **(planned)**

### 5. Classification and generalization

How do we know whether a model learned anything useful?

28. Train/Test Split & Generalization Lab
29. Overfitting & Bias–Variance **(planned)**
30. Linear Classification & Decision Boundaries
31. Logits, Sigmoid & Softmax **(planned)**
32. Cross Entropy & Logistic Regression **(planned)**
33. Classification Decisions & Metrics
34. Regularization Lab
35. Cross-Validation & Baselines **(planned)**

### 6. Deep learning

How do neural networks learn complex relationships?

36. Why Linear Models Fail **(planned)**
37. Activation Functions Lab
38. Neural Network Forward Pass Lab
39. Autograd Graphs
40. Backpropagation Inspector
41. The Training Loop
42. Vanishing & Exploding Gradients **(planned)**
43. Adaptive Optimizers: RMSprop & Adam **(planned)**
44. Representation Learning & Model Inspection **(planned)**

### 7. Modern AI

How do modern AI architectures work?

45. Convolutions & Receptive Fields **(planned)**
46. Embeddings **(planned)**
47. Byte Pair Encoding Lab
48. Transformer Attention
49. Multi-Head Attention & Learned Projections **(planned)**
50. Positional Encoding & Attention Masks **(planned)**
51. Normalization & Residual Connections **(planned)**
52. Inside a Transformer Block
53. How Tokens Become an Answer
54. Diffusion: Noise & Reverse Denoising **(planned)**

### 8. Experimental thinking

How do we design reliable ML experiments?

55. Data Leakage & Selection Bias **(planned)**
56. Distribution Shift **(planned)**
57. Label Noise & Data Quality **(planned)**
58. Reproducibility & Fair Experiment Comparison **(planned)**
59. Hypothesis Testing Basics
60. Ablation Studies & Causal Attribution **(planned)**

The vector geometry lab covers dot products and cosine similarity. Autograd
Graphs covers the chain rule. Hypothesis Testing Basics compares statistical
significance with effect magnitude. The inference specialization goes deeper
into power and sample planning.

## Specializations

Use the relevant path to go deeper without repeating familiar foundations.
The dashboard includes statistical inference, classical ML, optimization,
vision, language models, retrieval, generative models, reinforcement learning,
model efficiency and other focused paths. Exponentials and logarithms are in
Math & implementation tools. Maximum likelihood is in Data & probability.
Bayesian and frequentist inference is in Statistical inference. Inductive bias
is in Classical machine learning.

## Consolidated plans

Each row names one unwritten lesson. Its predecessors have no standalone
cards or routes. Earlier progress stays with the original IDs.

| Planned lesson | Topics combined |
| --- | --- |
| Quartiles, Distributions & Outliers | Range, IQR, skew and outliers |
| Sampling Uncertainty & Confidence Intervals | Sampling distributions, standard error, coverage, margin of error and sample size |
| Overfitting & Bias–Variance | Overfitting and repeated-fit error decomposition |
| Logits, Sigmoid & Softmax | Class scores, confidence, temperature and ranking |
| Cross Entropy & Logistic Regression | Binary log loss, categorical cross entropy and training a logistic classifier |
| Cross-Validation & Baselines | Fold design and training-fold predictors |
| Representation Learning & Model Inspection | Checkpoint comparisons and MNIST inference |
| Convolutions & Receptive Fields | Image filters, pooling, stride, padding and dilation |
| Positional Encoding & Attention Masks | Positional signals, relative offsets, context windows and masking |
| Normalization & Residual Connections | LayerNorm, RMSNorm and residual additions |
| Sampling & Representativeness | Sample size and sampling bias |
| Evaluating Classifier Rankings | ROC/AUC and precision-recall curves |
| Visualizing High-Dimensional Data | t-SNE and UMAP |
| Gated Recurrent Memory | LSTM and GRU gates |

## Implemented bridges

| Priority | Lesson | Teaching contract |
| --- | --- | --- |
| 1 | The Training Loop | Step forward, loss, backward and update separately; repeat batches and epochs; compare held-out loss without fitting held-out rows. |
| 2 | Linear Classification & Decision Boundaries | Change weights/bias and distinguish signed scores, sigmoid readouts and decision cutoffs; handle degenerate boundaries explicitly. |
| 3 | How Tokens Become an Answer | Append tokens from a disclosed authored transition bank; compare greedy and seeded sampling, candidate filters, EOS and length limits. |
| 4 | Inside a Transformer Block | Trace one disclosed pre-normalized decoder block, residual additions and attention/MLP branches; retain a complete numeric trace beyond the default first-addition view. |
| 5 | From Retrieval to a Grounded Answer | Trace ranked authored chunks into supplied context and evidence-linked authored answers; isolate retrieval failure from answer failure. |

Each bridge includes three gated prediction/action/explanation experiments,
incorrect-answer recovery and a different-case transfer check. The accepted
designs and refinements are stored with each module. Pure engines have
independent numeric and state checks in `scripts/verify-bridge-engines.mjs`.
Authored generation, transformer and retrieval traces explicitly identify their
teaching assumptions; they do not imply live model inference.

Local built-in exercises can run without server-backed assistance. Live AI Guide
verification requires a configured OpenRouter server. The local verification
run found it unconfigured, so the full lesson clean-pass certification remains
blocked. Local implementation does not imply deployment or learner validation.

## Planned curriculum

The 240 cards include 176 coming-soon cards covering 179 planned units.
Three extensions to published playgrounds are tracked separately.
The build queue in `curriculumCreationPriorities` is independent of study
order. The following ten lessons lead the queue.

1. From Regression Loss to Parameter Updates
2. Logits, Sigmoid & Softmax
3. Cross Entropy & Logistic Regression
4. Why Linear Models Fail
5. Cross-Validation & Baselines
6. Decision Trees & Information Gain
7. Stochastic Gradient Descent & Mini-Batches
8. Adaptive Optimizers: RMSprop & Adam
9. Sequential Decisions & Discounted Returns
10. Multi-Head Attention & Learned Projections

All additions here are placeholders. No playground components, routes, algorithm
engines, AI Guides or runnable chapter exercises have been created. Internal
chapter outlines and optional comparisons record future scope only.

`src/lib/planned-curriculum.ts` owns primary interactions, concepts, source
notebooks, prerequisites, chapter outlines and `plannedLessonGroups`.
`upcomingPlaygrounds` exposes the planned units to the catalog. A group shares one
coming-soon card while retaining both original unit IDs and source mappings.
Grouped placeholders have no lesson links. `src/lib/curriculum.ts` owns paths,
optional branch parents and prerequisite-respecting study order.

### Applied ordering corrections

- Model selection introduces bias–variance and learning curves before search.
- Classical ML introduces kNN, linear decisions and trees before ensembles, with
  stacking last. Naive Bayes and support-vector models are optional family branches.
- Training places capacity and initialization near the forward-pass foundations.
  Gradient accumulation belongs to the later efficiency path.
- Retrieval reaches a simple RAG baseline and diagnoses evidence quality before
  introducing chunking, sparse scores, fusion and reranking. Approximate indexes
  belong to an optional search-scaling branch.
- Basic generation follows tokens and probabilities into decoding and operating
  metrics. Bigram/MLP training stays in Sequence & language models; caches, head
  sharing and speculative/tiled inference have an optional efficiency branch.
- Vision teaches input transforms, convolution, pooling and normalization before
  optional detection/OCR, segmentation, image-transformer and efficiency paths.
- Generative models branch into latent models, adversarial training and diffusion.
  Learners need not finish every family or a segmentation course before diffusion.
- Projection proceeds through vectors, projections, PCA and SVD before nonlinear
  maps. Hard/soft clustering is an optional branch after distance foundations.
- Relationships completes ordinary regression, residual diagnostics, generalization
  and learning curves before an optional Bayesian-regression branch.
- The main transformer path ends at a complete decoder block. Masked objectives
  are optional; image transformers, MoE and quantization retain specialist owners.
- Entity tagging and extractive QA are sibling NLP branches. CRF decoding follows
  entity tagging; it is not a prerequisite for learning answer spans.
- The generative foundation route refreshes training and noise. MSE versus MAE
  remains in regression rather than being required by every generative family.

Grad-CAM depends on CNN feature maps and backward gradients, not Integrated
Gradients. Token labels, answer spans and CTC alignment probabilities do not
require the example notebook’s recurrent or cross-attention architecture.
Flash Attention explicitly builds on stable softmax/log-sum-exp. Prerequisites
within a grouped card are checked in chapter order; prerequisites of every chapter
also participate in ordering the card. Foundations outside a path remain linked
refreshers rather than being silently treated as completed.

### Additions, split and grouping decisions

- **Sequential Decisions & Discounted Returns** introduces states, policies,
  trajectories and returns after exploration and expected value. Q-learning now
  concentrates on Bellman targets and table updates. Policy gradients and
  supplied-value return targets use the shared foundation rather than requiring
  the Q-learning algorithm solely to introduce sequential rewards.
- **Cost-Sensitive Threshold Selection** changes false-positive/false-negative
  costs on fixed validation scores and minimizes observed cost without retraining.
  **Class-Weighted Training Loss** remains a separate fitting intervention. Neither
  a finite validation minimum nor a chosen class weight proves an optimal future
  policy; prospective probability-based decisions require their stated assumptions.
- Hybrid fusion and candidate reranking are separate teaching units under one
  navigation card. Fusion combines lists; reranking rescores a fixed candidate
  pool and cannot retrieve an absent item. Their prerequisites do not imply that
  every reranker requires hybrid fusion.
- Forward-only RNN state and BPTT have separate cards and prerequisite sets.
  This prevents a forward-state introduction from inheriting all temporal-credit
  prerequisites through a grouped-card dependency union.
- Gated Recurrent Memory compares LSTM and GRU state updates in one plan.
- Reinforcement learning branches after shared foundations. The value path
  introduces the Bellman equation before Q-learning. The policy path builds
  from policy gradients through actor–critic and GAE to PPO. Tree search and
  model-based updates belong to planning. A shared environment should let
  learners compare trajectories and the effects of reusing rollout data.
- Cross-Validation & Baselines includes an optional unseen-group case alongside the existing
  time-order counterexample. The target explicitly distinguishes unseen entities
  from new observations of known entities; row-wise splitting is not declared
  universally wrong.
- Mel filterbanks and log energies are the introductory feature unit. MFCC
  compression is optional depth after that primary experiment.

### Planned linked-chapter cards

These group navigation without discarding distinct teaching units or claiming a
shared implemented engine. Three other chapter groups are published.

| Coming-soon card | Planned chapters |
| --- | --- |
| Object Detection: Boxes & Filtering | Object Detection: Boxes, Scores & IoU → Non-Maximum Suppression |
| External Memory: Address, Read & Write | Differentiable Memory Addressing → Neural Memory: Read, Erase & Write |
| Hybrid Retrieval & Reranking | Hybrid Retrieval & Rank Fusion → Candidate Reranking & Recall Limits |

### Staged scope within planned units

A chapter here is a future outline inside its unit, not an extra registered route.
Optional comparisons follow the primary prediction–action–explanation journey.
SAC and TD3 remain separate advanced algorithm units. CTC explicitly includes
summing valid alignment probabilities and constructing its loss, rather than
promising training while teaching only path collapse.

| Planned unit | Core chapter outlines | Optional depth |
| --- | --- | --- |
| Cross-Validation & Baselines | Training-Fold Baselines → K-Fold & Stratified Folds | Time-Ordered Counterexample; Validation on Unseen Groups |
| Adaptive Optimizers: RMSprop & Adam | RMSprop: Track Squared Gradients → Adam: Combine Gradient Moments | — |
| Decision Trees & Information Gain | Choose One Split → Grow the Tree | Gini versus Entropy |
| Soft Clustering & Expectation-Maximization | Soft Memberships → One EM Cycle | Full Covariance |
| CTC: Learning Without Frame Alignments | Paths, Blanks & Collapse → Alignment Probability & Loss | — |
| VQ-VAE & Discrete Codebooks | Assign Latents to Codes → Train Across a Discrete Choice | Codebook Updates & Usage |
| Flash Attention & Tiled Softmax | Online Softmax Statistics → Tiles & Memory Traffic | — |
| Active Learning & Annotation Budgets | Focused primary experiment | Committee Disagreement; Batch Diversity |
| SAC & Entropy-Regularized Control | Entropy-Regularized Actor Objective → Soft Critic Targets | Temperature Tuning |
| TD3 & Delayed Policy Updates | Twin-Critic & Smoothed Targets → Delayed Actor Updates | — |
| Mel Filterbanks & Log Energies | From Spectrum to Log-Mel Energies | MFCC Compression |

### Teaching-unit inventory

The following sections list each planned unit once in its first path placement.
Units can be shared by other paths. A chapter group occupies one card even when
two units appear below. Roadmap entries have no notebook attribution.
Source identifiers refer to active files at
`../aiml-notebooks/notebooks/<identifier>.ipynb`. A plan does not establish
implementation, deployment, mathematical validation or learner effectiveness.

### Foundations inventory

| Planned teaching unit | Notebook source |
| --- | --- |
| Quartiles, Distributions & Outliers (`quartiles-distributions-outliers`) | Roadmap |
| Sampling & Representativeness (`sampling-representativeness`) | Roadmap |
| Random Variables & Distributions (`random-variables-distributions`) | Roadmap |
| Sampling Uncertainty & Confidence Intervals (`sampling-uncertainty-intervals`) | `confidence-intervals` |
| Functions & Composition (`functions-composition`) | Roadmap |
| Vectors & Geometry (`vectors-geometry`) | Roadmap |
| Matrices & Linear Transformations (`matrices-linear-transformations`) | Roadmap |
| Regression Losses: MSE vs MAE (`mse-mae-regression-losses`) | `loss-functions` |
| Derivatives & Local Sensitivity (`derivatives-sensitivity`) | Roadmap |
| Partial Derivatives & Gradients (`partial-derivatives-gradients`) | Roadmap |
| From Regression Loss to Parameter Updates (`regression-gradient-updates`) | `linear-regression` |
| Learning Rates & Convergence (`learning-rates-convergence`) | Roadmap |
| Stochastic Gradient Descent & Mini-Batches (`stochastic-gradient-noise`) | `mini-batch-gradient-descent` |
| Overfitting & Bias–Variance (`overfitting-bias-variance`) | `bias-variance-overfitting` |
| Logits, Sigmoid & Softmax (`logits-sigmoid-softmax`) | `softmax-multiclass` |
| Cross Entropy & Logistic Regression (`cross-entropy-logistic-regression`) | `kl-divergence`, `logistic-regression`, `loss-functions`, `softmax-multiclass` |
| Cross-Validation & Baselines (`cross-validation-baselines`) | `cross-validation`, `train-test-val-split` |
| Why Linear Models Fail (`why-linear-models-fail`) | Roadmap |
| Vanishing & Exploding Gradients (`vanishing-exploding-gradients`) | Roadmap |
| Adaptive Optimizers: RMSprop & Adam (`adaptive-optimizers`) | `optimizers` |
| Representation Learning & Model Inspection (`representations-model-inspection`) | Roadmap |
| Convolutions & Receptive Fields (`convolutions-receptive-fields`) | `alexnet-breakthrough`, `image-classification-basics`, `lenet-limitations`, `pooling-operations`, `tensors-convolution` |
| Embeddings (`embedding-foundations`) | Roadmap |
| Multi-Head Attention & Learned Projections (`multi-head-attention`) | `attention-mechanism`, `transformer-from-scratch` |
| Positional Encoding & Attention Masks (`positions-masking`) | `attention-mechanism`, `embeddings`, `gpt-architecture`, `positional-encodings` |
| Normalization & Residual Connections (`normalization-residuals`) | `layer-normalization` |
| Diffusion: Noise & Reverse Denoising (`diffusion-denoising`) | `diffusion-models` |
| Data Leakage & Selection Bias (`leakage-selection-bias`) | Roadmap |
| Distribution Shift (`distribution-shift`) | Roadmap |
| Label Noise & Data Quality (`label-noise`) | Roadmap |
| Reproducibility & Fair Experiment Comparison (`experiment-reproducibility`) | `reproducibility-and-experiment-tracking` |
| Ablation Studies & Causal Attribution (`ablation-studies`) | Roadmap |

### Data & probability

| Planned teaching unit | Notebook source |
| --- | --- |
| Maximum Likelihood Estimation (`maximum-likelihood`) | Roadmap |
| Bayesian Parameters & Posterior Uncertainty (`bayesian-parameter-estimation`) | `bayesian-ml-basics` |

### Statistical inference

| Planned teaching unit | Notebook source |
| --- | --- |
| Student-t Intervals & Estimated Spread (`student-t-intervals`) | `confidence-intervals` |
| Bayesian & Frequentist Inference (`bayesian-frequentist`) | Roadmap |

### Relationships & diagnostics

| Planned teaching unit | Notebook source |
| --- | --- |
| Learning Curves & Data Budgets (`learning-curves-data-budgets`) | `bias-variance-overfitting` |

### Relationships · optional Bayesian regression

| Planned teaching unit | Notebook source |
| --- | --- |
| Bayesian Regression & Predictive Uncertainty (`bayesian-regression`) | `bayesian-ml-basics` |

### Evaluate a classifier

| Planned teaching unit | Notebook source |
| --- | --- |
| Cost-Sensitive Threshold Selection (`cost-sensitive-thresholds`) | `calibration-and-thresholding` |
| Evaluating Classifier Rankings (`evaluating-classifier-rankings`) | `metrics` |
| Multiclass Metrics & Averaging (`multiclass-metric-averaging`) | `metrics` |
| Fitting Probability Calibrators (`fitting-calibrators`) | `calibration-and-thresholding` |

### Model selection & experiments

| Planned teaching unit | Notebook source |
| --- | --- |
| Hyperparameter Search & Validation Budgets (`hyperparameter-search`) | `hyperparameter-tuning` |
| Bayesian Hyperparameter Search (`bayesian-hyperparameter-search`) | `hyperparameter-tuning` |

### Training & optimization

| Planned teaching unit | Notebook source |
| --- | --- |
| Network Capacity: Width & Depth (`network-capacity-width-depth`) | `neural-network-fundamentals` |
| Weight Initialization & Signal Scale (`weight-initialization`) | `z2h-04-optimization-pt1` |
| Learning-Rate Schedules & Warmup (`learning-rate-schedules`) | `learning-rate-schedules` |
| Gradient Flow & Clipping (`gradient-flow-clipping`) | `gradient-flow-and-stabilization` |
| Dropout: Training With Missing Activations (`dropout`) | `regularization` |
| Early Stopping & Checkpoint Selection (`early-stopping`) | `regularization` |
| Debugging Neural Networks (`debugging-neural-networks`) | `debugging-neural-networks` |
| Transfer Learning & Frozen Features (`transfer-learning`) | `transfer-learning`, `transformer-fine-tuning-basics` |

### Data preparation

| Planned teaching unit | Notebook source |
| --- | --- |
| Missing Data & Imputation (`missing-data-imputation`) | Roadmap |
| Categorical Features & Safe Pipelines (`categorical-feature-engineering`) | `feature-engineering` |
| Feature Binning & Boundary Effects (`feature-binning`) | `feature-engineering` |
| Class-Weighted Training Loss (`class-weighting`) | `imbalanced-data` |
| Over- & Undersampling Training Data (`resampling-imbalanced-data`) | `imbalanced-data` |
| SMOTE & Synthetic Minority Examples (`synthetic-minority-sampling`) | `imbalanced-data` |

### Classical machine learning

| Planned teaching unit | Notebook source |
| --- | --- |
| k-Nearest-Neighbor Classification (`knn-classification`) | `bias-variance-overfitting` |
| Feature Engineering & Nonlinear Features (`nonlinear-features`) | Roadmap |
| Decision Trees & Information Gain (`decision-trees`) | `decision-trees` |
| Inductive Bias (`inductive-bias`) | Roadmap |
| Bagging, Diversity & Random Forests (`bagging-random-forests`) | `ensemble-methods` |
| Boosting & Sequential Error Correction (`boosting`) | `ensemble-methods` |
| Stacking & Out-of-Fold Predictions (`stacking`) | `ensemble-methods` |

### Classical ML · optional Naive Bayes

| Planned teaching unit | Notebook source |
| --- | --- |
| Naive Bayes & Smoothing (`naive-bayes-smoothing`) | `naive-bayes` |

### Classical ML · optional support vectors

| Planned teaching unit | Notebook source |
| --- | --- |
| Support Vectors & Soft Margins (`svm-margins`) | `support-vector-machines` |
| Kernel SVMs & Nonlinear Boundaries (`svm-kernels`) | `support-vector-machines` |

### Build a retrieval pipeline

| Planned teaching unit | Notebook source |
| --- | --- |
| Evidence Sufficiency & Answer Guardrails (`evidence-sufficiency-guardrails`) | `llm-evaluation-and-guardrails` |
| Document Chunking & Evidence Boundaries (`document-chunking`) | `retrieval-fundamentals`, `rag-retrieval-augmented` |
| Tokenization Choices & Unknown Words (`tokenization-choices`) | `tokenization-methods` |
| Sparse Retrieval & BM25 Scores (`sparse-retrieval-bm25`) | `retrieval-fundamentals`, `rag-retrieval-augmented` |
| Hybrid Retrieval & Rank Fusion (`hybrid-retrieval-reranking`) | `hybrid-retrieval-and-reranking` |
| Candidate Reranking & Recall Limits (`candidate-reranking`) | `hybrid-retrieval-and-reranking` |
| Query Rewriting & Retrieval Failure (`query-rewriting-retrieval`) | `hybrid-retrieval-and-reranking` |

### Retrieval · optional search scaling

| Planned teaching unit | Notebook source |
| --- | --- |
| Distance Concentration in High Dimensions (`distance-concentration`) | `dimensionality-reduction` |
| Approximate Nearest-Neighbor Search (`approximate-neighbor-search`) | `retrieval-fundamentals` |

### Projection & dimensionality reduction

| Planned teaching unit | Notebook source |
| --- | --- |
| Linear Transformations & Eigenvectors (`linear-transformations-eigenvectors`) | `linear-algebra` |
| SVD & Low-Rank Approximation (`svd-low-rank-approximation`) | `linear-algebra` |
| Visualizing High-Dimensional Data (`visualizing-high-dimensional-data`) | `dimensionality-reduction` |

### Projection · optional clustering

| Planned teaching unit | Notebook source |
| --- | --- |
| Soft Clustering & Expectation-Maximization (`gaussian-mixtures-em`) | `gaussian-mixture-models` |

### Math & implementation tools

| Planned teaching unit | Notebook source |
| --- | --- |
| Exponentials & Logarithms (`exponentials-logarithms`) | Roadmap |
| Floating-Point Precision & Range (`floating-point-precision`) | `int8-fp16-quantization` |
| Stable Softmax & Log-Sum-Exp (`stable-softmax-logsumexp`) | `z2h-03-mlp-lm` |

### Vision

| Planned teaching unit | Notebook source |
| --- | --- |
| CNN Residual Connections & Gradient Paths (`cnn-residual-connections`) | `resnet-skip-connections` |
| Neural Style Transfer & Feature Losses (`neural-style-transfer`) | `neural-style-transfer` |

### Vision · optional efficient architectures

| Planned teaching unit | Notebook source |
| --- | --- |
| Depthwise & Pointwise Convolutions (`depthwise-separable-convolutions`) | `mobilenet-efficient-cnns` |
| Multi-Scale Convolution Branches (`multiscale-convolution-branches`) | `inception-multiscale`, `vgg-depth-uniformity` |
| Channel Attention & Squeeze–Excitation (`channel-attention-gates`) | `efficientnet-compound-scaling` |
| Compound Network Scaling (`compound-network-scaling`) | `efficientnet-compound-scaling` |

### Vision · optional detection & OCR

| Planned teaching unit | Notebook source |
| --- | --- |
| Object Detection: Boxes, Scores & IoU (`object-detection-boxes`) | `object-detection-yolo` |
| Non-Maximum Suppression (`non-maximum-suppression`) | `object-detection-yolo` |

### Vision · optional segmentation

| Planned teaching unit | Notebook source |
| --- | --- |
| Transposed Convolution & Upsampling Geometry (`transposed-convolution-geometry`) | `tensors-convolution` |
| U-Net & Pixelwise Segmentation (`unet-segmentation`) | `unet-architecture` |

### Vision · optional image transformers

| Planned teaching unit | Notebook source |
| --- | --- |
| Vision Transformers: From Patches to Tokens (`vision-transformer-patches`) | `vision-transformers` |

### Transformers · optional masked objectives

| Planned teaching unit | Notebook source |
| --- | --- |
| Self-Supervised Learning Objectives (`self-supervised-objectives`) | `self-supervised-learning` |
| Masked Language Modeling & Bidirectional Context (`masked-language-modeling`) | `bert-architecture`, `self-supervised-learning` |

### Generation · optional inference efficiency

| Planned teaching unit | Notebook source |
| --- | --- |
| KV Caching: Reuse Without Recomputing (`kv-caching`) | `kv-caching` |
| Multi-Query & Grouped-Query Attention (`grouped-query-attention`) | `kv-caching` |
| Speculative Decoding & Verification (`speculative-decoding`) | `speculative-decoding` |
| GPU Memory & Compute Tradeoffs (`gpu-memory-compute`) | `gpu-hardware-basics` |
| Flash Attention & Tiled Softmax (`flash-attention-tiling`) | `flash-attention` |

### Sequence & language models

| Planned teaching unit | Notebook source |
| --- | --- |
| Train a Tiny Bigram Language Model (`bigram-language-model`) | `z2h-02-bigram-lm` |
| Fixed-Window MLP Language Models (`fixed-window-language-model`) | `z2h-03-mlp-lm` |
| RNNs & Hidden-State Memory (`recurrent-hidden-state`) | `rnn-from-scratch` |
| Gated Recurrent Memory (`gated-recurrent-memory`) | `classification-text`, `gru-from-scratch`, `lstm-from-scratch` |
| Backpropagation Through Time (`backpropagation-through-time`) | `rnn-from-scratch` |
| Encoder–Decoder Models & Cross-Attention (`seq2seq-cross-attention`) | `seq2seq-with-attention` |

### Learn representations

| Planned teaching unit | Notebook source |
| --- | --- |
| Word2Vec & Negative Sampling (`word2vec-negative-sampling`) | `word2vec-from-scratch` |
| Autoencoders & the Latent Bottleneck (`autoencoders-latent-bottleneck`) | `autoencoders` |
| Denoising Autoencoders & Corrupted Inputs (`denoising-autoencoders`) | `denoising-image`, `autoencoders` |
| Sparse Autoencoders & Feature Activity (`sparse-autoencoder-features`) | `sparse-autoencoders` |
| InfoNCE & Contrastive Representation Learning (`contrastive-infonce`) | `contrastive-learning` |
| CLIP: Aligning Images & Text (`clip-image-text-alignment`) | `clip-architecture` |

### Structured NLP · foundations

| Planned teaching unit | Notebook source |
| --- | --- |
| Edit Distance, CER & WER (`edit-distance-error-rates`) | `denoising-text`, `speech-recognition` |

### Structured NLP · optional entities

| Planned teaching unit | Notebook source |
| --- | --- |
| Token Classification & Entity-Level Evaluation (`token-classification-entities`) | `ner-token-classification` |
| CRFs & Constrained Sequence Decoding (`crf-sequence-decoding`) | `ner-token-classification` |

### Structured NLP · optional answer spans

| Planned teaching unit | Notebook source |
| --- | --- |
| Extractive QA & Span Decoding (`extractive-question-answering`) | `qa-extractive` |

### Adapt pretrained models

| Planned teaching unit | Notebook source |
| --- | --- |
| Instruction Tuning & Target Masking (`instruction-tuning`) | `instruction-tuning-and-alignment`, `unsloth-minimal-training` |
| LoRA & Low-Rank Adapters (`lora-low-rank-adapters`) | `lora-peft` |
| Soft Prompts & Prefix Tuning (`soft-prompts-prefix-tuning`) | `lora-peft` |
| Fine-Tuning Memory Budgets (`fine-tuning-memory-budgets`) | `lora-peft`, `unsloth-minimal-training` |
| Preference Optimization & DPO (`instruction-tuning-preferences`) | `instruction-tuning-and-alignment` |

### Audio & speech

| Planned teaching unit | Notebook source |
| --- | --- |
| Audio Waveforms & Sampling (`audio-waveforms-sampling`) | `audio-processing` |
| Spectrograms & Time–Frequency Resolution (`audio-spectrograms`) | `audio-processing` |
| Mel Filterbanks & Log Energies (`mel-frequency-features`) | `audio-processing` |
| CTC: Learning Without Frame Alignments (`ctc-alignment`) | `speech-recognition` |

### Generative models · optional latent models

| Planned teaching unit | Notebook source |
| --- | --- |
| VAEs & the Reparameterization Trick (`variational-autoencoders`) | `vae` |
| VQ-VAE & Discrete Codebooks (`vqvae-codebooks`) | `vqvae` |

### Generative models · optional adversarial training

| Planned teaching unit | Notebook source |
| --- | --- |
| GANs & Adversarial Training (`gan-adversarial-training`) | `gan-fundamentals` |

### Generative models · optional diffusion

| Planned teaching unit | Notebook source |
| --- | --- |
| Diffusion Samplers & Step Budgets (`diffusion-sampling-budgets`) | `diffusion-models` |
| Latent Diffusion & Conditioning (`latent-diffusion`) | `latent-diffusion` |

### Evaluate an LLM

| Planned teaching unit | Notebook source |
| --- | --- |
| LLM Hallucination & Uncertainty (`llm-hallucination-uncertainty`) | Roadmap |

### Reinforcement learning

| Planned teaching unit | Notebook source |
| --- | --- |
| Sequential Decisions & Discounted Returns (`sequential-decisions-returns`) | `rl-q-learning` |
| Reward Hacking (`reward-hacking`) | Roadmap |
| Off-Policy vs On-Policy Learning (`on-off-policy`) | Roadmap |

### Reinforcement learning · value-based methods

| Planned teaching unit | Notebook source |
| --- | --- |
| Bellman Equation (`bellman-equation`) | Roadmap |
| Q-Learning & Delayed Rewards (`q-learning`) | `rl-q-learning` |
| DQN: Replay Buffers & Target Networks (`deep-q-networks`) | `rl-deep-q-networks` |

### Reinforcement learning · policy gradients

| Planned teaching unit | Notebook source |
| --- | --- |
| Policy Gradients & REINFORCE (`policy-gradients`) | `rl-policy-gradients` |
| n-Step Returns & Bootstrapping (`n-step-return-targets`) | `rl-advanced-policy-methods`, `rl-policy-gradients` |
| Actor–Critic & Advantage Estimates (`actor-critic`) | `rl-policy-gradients`, `rl-advanced-policy-methods` |
| Advantage Estimation & GAE (`generalized-advantage-estimation`) | Roadmap |
| PPO & Clipped Policy Updates (`ppo-policy-updates`) | `rl-policy-gradients` |

### Reinforcement learning · planning

| Planned teaching unit | Notebook source |
| --- | --- |
| Model-Based RL & Dyna Planning (`model-based-rl`) | `rl-model-based` |
| Prioritized Planning Updates (`prioritized-planning`) | `rl-model-based` |

### Continuous control

| Planned teaching unit | Notebook source |
| --- | --- |
| Continuous-Control Policies (`continuous-control-policies`) | `rl-advanced-policy-methods` |
| SAC & Entropy-Regularized Control (`soft-actor-critic`) | `rl-advanced-policy-methods` |
| TD3 & Delayed Policy Updates (`td3-delayed-updates`) | `rl-advanced-policy-methods` |

### Model efficiency

| Planned teaching unit | Notebook source |
| --- | --- |
| Gradient Accumulation & Effective Batches (`gradient-accumulation`) | `mini-batch-gradient-descent` |
| Quantization-Aware Training (`quantization-aware-training`) | `int8-fp16-quantization` |
| Binary & Ternary Weight Training (`binary-ternary-training`) | `1bit-neural-networks` |
| Knowledge Distillation & Soft Targets (`knowledge-distillation`) | `knowledge-distillation` |
| Pruning & Sparse Parameters (`model-pruning`) | `model-pruning` |
| Mixture of Experts & Sparse Routing (`mixture-of-experts-routing`) | `mixture-of-experts` |

### Interpretability & input robustness

| Planned teaching unit | Notebook source |
| --- | --- |
| Integrated Gradients & Attribution Baselines (`integrated-gradients`) | `model-interpretability` |
| LIME & Local Surrogate Explanations (`lime-local-surrogates`) | `model-interpretability` |
| SHAP & Feature Coalitions (`shap-feature-attribution`) | `model-interpretability` |
| Grad-CAM & Spatial Attribution (`grad-cam`) | `grad-cam-visualization` |
| Adversarial Examples & Robustness (`adversarial-perturbations`) | `adversarial-robustness` |

### Advanced learning & phenomena

| Planned teaching unit | Notebook source |
| --- | --- |
| Continual Learning & Replay (`continual-learning`) | `continual-learning` |
| EWC & Parameter Protection (`continual-parameter-protection`) | `continual-learning` |
| Task-Specific Parameter Isolation (`task-parameter-isolation`) | `continual-learning` |
| Active Learning & Annotation Budgets (`active-learning`) | `active-learning` |
| Curriculum Learning & Example Order (`curriculum-training-order`) | `curriculum-learning` |
| Graph Neural Networks & Message Passing (`graph-message-passing`) | `graph-neural-networks` |
| Few-Shot Learning & Prototypes (`few-shot-meta-learning`) | `meta-learning-few-shot` |
| Meta-Learning: Inner & Outer Updates (`meta-learning-inner-outer-loops`) | `meta-learning-few-shot` |
| Multi-Task Learning & Loss Balancing (`multi-task-loss-balancing`) | `multi-task-learning` |
| Double Descent & Interpolation (`double-descent`) | `double-descent` |
| Grokking & Delayed Generalization (`grokking-delayed-generalization`) | `grokking` |

### Alternative architectures & learning

| Planned teaching unit | Notebook source |
| --- | --- |
| Hopfield Networks & Associative Memory (`hopfield-associative-memory`) | `energy-based-neural-networks` |
| RBMs & Alternating Gibbs Sampling (`rbm-gibbs-sampling`) | `energy-based-neural-networks` |
| Differentiable Memory Addressing (`differentiable-memory-addressing`) | `neural-turing-machines` |
| Neural Memory: Read, Erase & Write (`neural-memory-read-write`) | `neural-turing-machines` |
| Capsules & Routing by Agreement (`capsule-routing`) | `capsule-networks` |
| Neural ODEs & Continuous Depth (`neural-odes`) | `neural-odes` |
| Forward-Forward & Local Goodness (`forward-forward-learning`) | `forward-forward` |
| Neuroevolution: Selection & Mutation (`neuroevolution`) | `neuroevolution-tic-tac-toe` |

### Planned extensions within published lessons

These changes are planned even though their owners already have live routes.
They extend existing interactions rather than adding duplicate cards. The
k-means extension has separate optional chapters for initialization/k-means++
and choosing k/inertia. Dilation and relative position bias now belong to their respective consolidated plans.

| Existing workbench | Planned extension | Notebook source |
| --- | --- | --- |
| Feature Scaling Lab (`feature-scaling`) | Add a median/IQR scaling comparison to the existing raw/min–max/z-score workbench, including an extreme-value and zero-IQR case. | `data-normalization` |
| Activation Functions Lab (`activation-functions`) | Extend the existing function-and-gradient comparison with smooth and nonzero-negative variants; keep training diagnosis in Gradient Flow & Clipping. | `activation-functions` |
| K-Means Clustering Studio (`k-means-clustering`) | Extend centroid initialization and cluster-count comparisons with seeded k-means++ and an inertia curve, without treating an elbow as a guaranteed correct k. | `kmeans-from-scratch` |

### Unit boundaries and retained decisions

Each unit should support one manipulation, an observable consequence, a
counterexample and an independent transfer check. Grouping cards preserves
small units; larger algorithms use stages and optional depth rather than an
unbounded introductory journey. Final experiment design must validate these
sizes before implementation. The total card count is not a learning-quality measure.

The previous scope reconciliation remains in effect: generic and transformer
freeze/unfreeze share Transfer Learning; SFT and DPO are separate; prototypes
and meta-learning updates are separate; grid/random search precedes Bayesian
acquisition; row resampling precedes SMOTE; audio sampling, STFT and mel features
are separate; replay, EWC and parameter isolation are separate. Named historical
architectures, library setup and tracking recipes do not each become a lesson.

### Notebook audit and continuation

[`src/lib/notebook-coverage.json`](../src/lib/notebook-coverage.json) records
132 active notebook dispositions: 131 map major AI/ML outcomes to live or planned
units or extensions; CHIP-8 emulation is outside the course’s AI/ML scope. Consolidated units
inherit the source mappings of their predecessors. The 59 archived
notebooks remain excluded. Mapping identifies an owner and does not establish
that an outcome is implemented or every code recipe has been ported.

Run `pnpm check:curriculum` for catalog membership, live route registration,
creation priorities, core order and availability, groups, branch parents, chapter/path ordering,
outline placeholders and source mappings. It also runs before production builds.
With the notebook checkout available, run:

```bash
pnpm check:curriculum --notebooks ../aiml-notebooks/notebooks
```

The additional source check compares the active inventory and Markdown/code cell
hashes, ignoring outputs and incidental notebook metadata. Changed teaching
sources require another semantic review. Structural checks do not certify
pedagogical order, coverage or useful unit size; those require reviewing the
actual interaction and transfer task. Keep source ownership, paths and this
specification together when refining placeholders.

## Remaining learning work

The next
lesson-level work includes a regression-objective follow-up after scalar
gradient descent, short probability/weighted-sum refreshers at their points of
use, mixed milestone challenges and guidance that fades after prerequisite
success. Explain that fixed regularization examples do not prove improved
generalization and fixed MNIST inference is not network training. Further
workbench consolidation is warranted only if outcome and counterexample
coverage survives a smaller default journey.

Compare the old and proposed routes with prerequisite-qualified beginners and
intermediate learners on the same outcomes. Measure time to an independently
explained insight, unnecessary navigation, misconception recovery, near
transfer and delayed retention. Analyze skip-ahead separately. Fewer clicks
and completion alone do not establish better learning; no learner study has
yet validated the 60-step route.

The Vision path includes **OCR Line Detection** after the convolution and tensor-shape lessons. It applies dense prediction and stride-two geometry to real PDF pixels, with the activation lesson linked as a sigmoid refresher.
