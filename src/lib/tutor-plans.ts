import { ocrTutorPlan } from "@/modules/ocr-line-detection/learning-experiments";
import { trainingTutorPlan } from "@/modules/neural-network-training-loop/learning-experiments";
import { boundaryTutorPlan } from "@/modules/linear-classification-boundaries/learning-experiments";
import { decodingTutorPlan } from "@/modules/autoregressive-generation-decoding/learning-experiments";
import { blockTutorPlan } from "@/modules/transformer-block-residual-stream/learning-experiments";
import { pipelineTutorPlan } from "@/modules/rag-pipeline/learning-experiments";
import { opsTutorPlan } from "@/modules/llm-app-ops-metrics/learning-experiments";
import { safetyTutorPlan } from "@/modules/safety-refusal-robustness-metrics/learning-experiments";
import { ragTutorPlan } from "@/modules/rag-groundedness-metrics/learning-experiments";
import { preferenceTutorPlan } from "@/modules/preference-judge-metrics/learning-experiments";
import { benchmarkTutorPlan } from "@/modules/benchmark-scores-pass-k/learning-experiments";
import { referenceTutorPlan } from "@/modules/reference-answer-metrics/learning-experiments";
import { perplexityTutorPlan } from "@/modules/llm-loss-perplexity/learning-experiments";
import { forwardTutorPlan } from "@/modules/neural-network-forward-pass/learning-experiments";
import { activationTutorPlan } from "@/modules/activation-functions/learning-experiments";
import { banditTutorPlan } from "@/modules/exploration-exploitation/learning-experiments";
import { kmeansTutorPlan } from "@/modules/k-means-clustering/learning-experiments";
import { regularizationTutorPlan } from "@/modules/regularization/learning-experiments";
import { contrastiveTutorPlan } from "@/modules/contrastive-loss/learning-experiments";
import { calibrationTutorPlan } from "@/modules/calibration-reliability-diagrams/learning-experiments";
import { entropyTutorPlan } from "@/modules/entropy-information/learning-experiments";
import { rankingTutorPlan } from "@/modules/retrieval-ranking-metrics/learning-experiments";
import { retrievalTutorPlan } from "@/modules/embedding-retrieval/learning-experiments";
import { pcaTutorPlan } from "@/modules/pca-principal-components/learning-experiments";
import { projectionTutorPlan } from "@/modules/projection-foundations/learning-experiments";
import { vectorTutorPlan } from "@/modules/vector-geometry-similarity/learning-experiments";
import { distanceTutorPlan } from "@/modules/distance-metrics/learning-experiments";
import { scalingTutorPlan } from "@/modules/feature-scaling/learning-experiments";
import { classificationTutorPlan } from "@/modules/classification-metrics-foundations/learning-experiments";
import { generalizationTutorPlan } from "@/modules/train-test-generalization/learning-experiments";
import { diagnosticsTutorPlan } from "@/modules/r-squared-residual-diagnostics/learning-experiments";
import { landscapeTutorPlan } from "@/modules/least-squares-loss-landscape/learning-experiments";
import { lineTutorPlan } from "@/modules/linear-regression-line-fitting/learning-experiments";
import { simpsonTutorPlan } from "@/modules/simpsons-paradox-confounding/learning-experiments";
import { shapeTutorPlan } from "@/modules/correlation-shape-outliers/learning-experiments";
import { covarianceTutorPlan } from "@/modules/covariance-correlation/learning-experiments";
import { powerTutorPlan } from "@/modules/power-effect-size-sample-size/learning-experiments";
import { errorsTutorPlan } from "@/modules/type-i-type-ii-errors/learning-experiments";
import { testingTutorPlan } from "@/modules/hypothesis-testing-basics/learning-experiments";
import { cltTutorPlan } from "@/modules/central-limit-theorem/learning-experiments";
import { normalTutorPlan } from "@/modules/normal-distribution-z-scores/learning-experiments";
import { areaTutorPlan } from "@/modules/pdf-cdf-probability-area/learning-experiments";
import { llnTutorPlan } from "@/modules/law-large-numbers-simulation/learning-experiments";
import { mctsTutorPlan } from "@/modules/monte-carlo-tree-search/learning-experiments";
import { atlasTutorPlan } from "@/modules/ai-concept-atlas/learning-experiments";
import { proofTutorPlan } from "@/modules/zero-knowledge-proofs/learning-experiments";
import { autogradTutorPlan } from "@/modules/autograd-graphs/learning-experiments";
import { quantizationTutorPlan } from "@/modules/linear-quantization-int4/learning-experiments";
import { attentionTutorPlan } from "@/modules/transformer-attention/learning-experiments";
import { bpeTutorPlan } from "@/modules/byte-pair-encoding/learning-experiments";
import { tensorTutorPlan } from "@/modules/tensor-shape-broadcasting/learning-experiments";
import { gradientTutorPlan } from "@/modules/gradient-descent/learning-experiments";
import { klTutorPlan } from "@/modules/kl-divergence/learning-experiments";
import { thresholdTutorPlan } from "@/modules/confusion-matrix-thresholds/learning-experiments";
import { arrivalTutorPlan } from "@/modules/waiting-arrival-distributions/learning-experiments";
import { distributionTutorPlan } from "@/modules/bernoulli-categorical-binomial/learning-experiments";
import { payoffTutorPlan } from "@/modules/expected-value-risk/learning-experiments";
import { bayesTutorPlan } from "@/modules/bayes-rule/learning-experiments";
import { conditionalTutorPlan } from "@/modules/conditional-probability/learning-experiments";
import { probabilityTutorPlan } from "@/modules/probability-rules/learning-experiments";

export type TutorStep = {
  title: string;
  experiment: string;
  predictionQuestion: string;
  observationPrompt: string;
  takeaway: string;
};

export type TutorPlan = {
  intro: string;
  whyItMatters: string;
  openingMessage?: string;
  masteryCriteria?: string[];
  steps: TutorStep[];
};

export function getTutorOpeningMessage(plan: TutorPlan) {
  const motivation = ["Why this exists:", plan.whyItMatters].join("\n\n");

  if (plan.openingMessage) {
    return [motivation, plan.openingMessage].join("\n\n");
  }

  const firstStep = plan.steps[0];

  return [
    motivation,
    plan.intro,
    firstStep
      ? `First prediction: ${firstStep.predictionQuestion} Reply with your prediction first. Then I will tell you exactly what to try.`
      : "Reply with what you want to understand first, and I will guide one small experiment at a time.",
  ].join("\n\n");
}

export const playgroundTutorPlans = {
  "ocr-line-detection": ocrTutorPlan,
  "neural-network-training-loop": trainingTutorPlan,
  "linear-classification-boundaries": boundaryTutorPlan,
  "rag-pipeline": pipelineTutorPlan,
  "transformer-block-residual-stream": blockTutorPlan,
  "autoregressive-generation-decoding": decodingTutorPlan,
  "llm-app-ops-metrics": opsTutorPlan,
  "safety-refusal-robustness-metrics": safetyTutorPlan,
  "rag-groundedness-metrics": ragTutorPlan,
  "preference-judge-metrics": preferenceTutorPlan,
  "benchmark-scores-pass-k": benchmarkTutorPlan,
  "reference-answer-metrics": referenceTutorPlan,
  "llm-loss-perplexity": perplexityTutorPlan,
  "neural-network-forward-pass": forwardTutorPlan,
  "activation-functions": activationTutorPlan,
  "exploration-exploitation": banditTutorPlan,
  "k-means-clustering": kmeansTutorPlan,
  "regularization": regularizationTutorPlan,
  "contrastive-loss": contrastiveTutorPlan,
  "calibration-reliability-diagrams": calibrationTutorPlan,
  "entropy-information": entropyTutorPlan,
  "retrieval-ranking-metrics": rankingTutorPlan,
  "embedding-retrieval": retrievalTutorPlan,
  "pca-principal-components": pcaTutorPlan,
  "projection-foundations": projectionTutorPlan,
  "vector-geometry-similarity": vectorTutorPlan,
  "distance-metrics": distanceTutorPlan,
  "feature-scaling": scalingTutorPlan,
  "classification-metrics-foundations": classificationTutorPlan,
  "train-test-generalization": generalizationTutorPlan,
  "r-squared-residual-diagnostics": diagnosticsTutorPlan,
  "least-squares-loss-landscape": landscapeTutorPlan,
  "linear-regression-line-fitting": lineTutorPlan,
  "simpsons-paradox-confounding": simpsonTutorPlan,
  "correlation-shape-outliers": shapeTutorPlan,
  "covariance-correlation": covarianceTutorPlan,
  "mean-median-mode": {
    intro:
      "Work through three small experiments. Predict first, change the data, observe the summaries, then explain which measure of typical stayed useful.",
    whyItMatters:
      "Typical values exist because raw lists are hard to compare at a glance. Mean, median, and mode give compact center summaries, and choosing the right one helps avoid being fooled by repeats or outliers.",
    openingMessage:
      "No prior statistics knowledge needed. The Guided experiment walks you through predict, try, and explain. You can use it independently or talk through your reasoning here.\n\n- Mean is the average: add all values, then divide by how many values there are.\n- Median is the middle value after sorting the data.\n- Mode is the most common value. A dataset can have no mode, one mode, or more than one mode.\n- Outliers are far-away values that can pull some summaries more than others.\n\nStart with Balanced. First prediction: if you move I from 66 to 90, which summary values will change? Reply with your prediction first, or share the prediction you already chose in the Guided experiment.",
    masteryCriteria: [
      "Defines mean as the average that uses every value.",
      "Defines median as the middle after sorting the values.",
      "Defines mode as the most common value and recognizes when repeats matter.",
      "Explains why mean and median often agree in a balanced dataset.",
      "Explains why an outlier pulls the mean more than the median.",
      "Chooses an appropriate typical-value summary for balanced, repeated, and outlier-heavy datasets.",
    ],
    steps: [
      {
        title: "Compare one calm center",
        experiment:
          "Choose Balanced if it is not already selected. Compare the mean and median in Live summaries. In Guided experiment, choose a prediction, then move point I from 66 to 90 using its dot or Point I value field. Watch the summary marker lanes and the outlined middle in Sorted values.",
        predictionQuestion:
          "In Balanced, if you move I from 66 to 90, which summary values will change?",
        observationPrompt:
          "How did the mean and median compare before and after point I moved to 90?",
        takeaway:
          "The original Balanced dataset has equal mean and median. Moving I changes the sum and mean, while the fifth sorted value and median stay at 42.",
      },
      {
        title: "Create a mode",
        experiment:
          "Choose Repeated Peak. Predict what happens if A joins 24, then move point A to 24 using its dot or Point A value field. Compare Sorted values with the Mode summary and its occurrence count.",
        predictionQuestion:
          "In Repeated Peak, if A joins the group at 24, what happens to the mode?",
        observationPrompt:
          "Did the mode's value change, or did its occurrence count change when A joined 24?",
        takeaway:
          "Mode is about frequency, not balance or position, so repeats can make it the clearest typical value.",
      },
      {
        title: "Pull with an outlier",
        experiment:
          "Choose Add Outlier. In Guided experiment, choose a prediction, then move point I from 92 to 28 using its dot or Point I value field. Watch the Mean, Median, and Mode marker lanes and Live summaries. Explain the result before trying another dataset.",
        predictionQuestion:
          "In Add Outlier, if you move I from 92 to 28, which summary values will change?",
        observationPrompt:
          "Which summary changed when I moved from 92 to 28, and why did the other two stay at 24?",
        takeaway:
          "The mean uses every value and gets pulled by extremes; the median uses sorted position and is more resistant.",
      },
    ],
  },
  "variance-standard-deviation": {
    intro:
      "Work through three spread experiments. Predict how distances from the mean behave, then connect deviations, variance, and standard deviation.",
    whyItMatters:
      "Variance and standard deviation exist because we often need one number for how far values usually sit from the mean. They are useful for judging consistency, comparing noise, and seeing when two datasets with the same average behave very differently.",
    openingMessage:
      "No prior statistics knowledge needed. We will build the ideas by predicting, trying one small experiment, and explaining what changed.\n\n- The mean is the average and marks the center of this lab.\n- A deviation is a value's distance from the mean. Negative means left of the mean; positive means right of it.\n- Squared deviation turns each distance positive and makes far-away values count much more.\n- Variance averages the squared deviations. Standard deviation takes the square root, so it is back in the original units.\n\nFirst prediction: if most points sit near the mean, what should happen to variance and standard deviation? Reply with your prediction first. Then I will tell you exactly what to try.",
    masteryCriteria: [
      "Defines deviation as distance from the mean, including direction before squaring.",
      "Explains that small deviations make small squared deviations.",
      "Explains that squaring makes far-away values count much more.",
      "Connects variance to the average of squared deviations.",
      "Connects standard deviation to a typical distance from the mean in original units.",
      "Recognizes that standard deviation can change while the mean stays fixed.",
    ],
    steps: [
      {
        title: "Start with short deviations",
        experiment:
          "Choose Tight. Look at the Distances from the mean table, its Deviation and Squared columns, and the Variance and Standard deviation summaries.",
        predictionQuestion:
          "If most points sit near the mean, what should happen to variance and standard deviation?",
        observationPrompt:
          "What did the short deviation bars do to the squared terms?",
        takeaway:
          "Small distances from the mean produce small squared deviations, so both variance and standard deviation stay low.",
      },
      {
        title: "Spread the same mean",
        experiment:
          "Choose Balanced, then Wide. Notice that the mean stays at 50 while the points spread.",
        predictionQuestion:
          "Can standard deviation change even when the mean stays the same?",
        observationPrompt:
          "What changed when the center stayed fixed but points moved away?",
        takeaway:
          "Standard deviation measures typical distance from the mean, so it can change even when the mean does not.",
      },
      {
        title: "Watch squaring amplify edges",
        experiment:
          "Choose Wide, then move A below 10 or G above 90. Change only that point. Use the Point A value or Point G value field, or focus a dot and use arrow keys. Compare its Deviation and Squared entries in Distances from the mean.",
        predictionQuestion:
          "What should squaring do to a point that is very far from the mean?",
        observationPrompt:
          "Which point or card dominated the variance calculation?",
        takeaway:
          "Squaring makes large deviations count much more, which is why far-away values can dominate variance.",
      },
    ],
  },
  "transformer-attention": attentionTutorPlan,
  "byte-pair-encoding": bpeTutorPlan,
  "kl-divergence": klTutorPlan,
  "probability-rules": probabilityTutorPlan,
  "conditional-probability": conditionalTutorPlan,
  "bayes-rule": bayesTutorPlan,
  "gradient-descent": gradientTutorPlan,
  "expected-value-risk": payoffTutorPlan,
  "law-large-numbers-simulation": llnTutorPlan,
  "pdf-cdf-probability-area": areaTutorPlan,
  "normal-distribution-z-scores": normalTutorPlan,
  "power-effect-size-sample-size": powerTutorPlan,
  "type-i-type-ii-errors": errorsTutorPlan,
  "hypothesis-testing-basics": testingTutorPlan,
  "central-limit-theorem": cltTutorPlan,
  "bernoulli-categorical-binomial": distributionTutorPlan,
  "waiting-arrival-distributions": arrivalTutorPlan,
  "monte-carlo-tree-search": mctsTutorPlan,
  "confusion-matrix-thresholds": thresholdTutorPlan,
  "matrix-multiplication": {
    intro:
      "Work through three matrix multiplication experiments. Predict which shapes work, pick one output cell, then connect every product cell to a row-column dot product.",
    whyItMatters:
      "Matrix multiplication exists because many linear transformations can be expressed as rows meeting columns. It is useful because neural networks, graphics, statistics, and data pipelines all rely on this compact way to combine many numbers at once.",
    openingMessage:
      "No prior linear algebra knowledge needed. We will build matrix multiplication by predicting, trying one small output cell, and explaining the pattern.\n\n- Matrix shape is rows x columns.\n- A product A x B works only when A's columns match B's rows.\n- Each output cell C[i,j] comes from row i of A dotted with column j of B.\n- The shared inner dimension tells how many multiply-add terms each output cell uses.\n- The other shape presets are optional practice after the guide.\n\nFirst prediction: for a 2 x 2 matrix times a 2 x 3 matrix, what shape should the output have? Choose a prediction in the experiment rail, or discuss it here. The rail checks your actions and explanation before offering the next experiment.",
    masteryCriteria: [
      "Reads matrix shape as rows x columns.",
      "Explains why A columns must match B rows before multiplication is possible.",
      "Computes one output cell as a row-column dot product.",
      "Connects the shared inner dimension to the number of multiply-add terms.",
      "Predicts the output shape (m x p) from (m x n) times (n x p).",
    ],
    steps: [
      {
        title: "Check the shapes",
        experiment:
          "In Check the shapes, choose a prediction in the rail. Then choose 2x2 x 2x3 in the scenario toolbar. Compare Your matrices, Output shape, Terms per cell, and the Incompatible example below the formulas. Choose an explanation and use Check explanation.",
        predictionQuestion:
          "For a 2 x 2 matrix times a 2 x 3 matrix, what shape should the output have?",
        observationPrompt:
          "What matched, what did the output shape keep from A and B, and why is the Incompatible example blocked?",
        takeaway:
          "In (m x n) times (n x p), the two n values must match and the output shape is m x p.",
      },
      {
        title: "Build one cell",
        experiment:
          "In Build one cell, choose a prediction in the rail. Use 2x2 x 2x3. Select C[1,2] in C, then select k = 1 and k = 2 in Build C[1,2]. Watch each product and the running sum. Choose an explanation and use Check explanation.",
        predictionQuestion:
          "Which values should multiply together for C[1,2]: a row with a column, two rows, or two columns?",
        observationPrompt:
          "How did k move through the highlighted row and column?",
        takeaway:
          "One output cell pairs values from a row of A and a column of B, multiplies each pair, then adds the products.",
      },
      {
        title: "Repeat across C",
        experiment:
          "In Repeat across C, choose a prediction in the rail. Use 2x2 x 2x3. Under Every output cell follows the same rule, select the C[1,2] formula and then C[2,1]. Compare the formulas and the A row/B column labels above. Choose an explanation and use Check explanation. After Lesson explained, use Try another shape: predict the output shape and term count for 3x2 x 2x1, then select C[3,1] and reveal both terms.",
        predictionQuestion:
          "What should change when you move from C[1,2] to C[2,1]?",
        observationPrompt:
          "Which part of the dot product changed for each output cell?",
        takeaway:
          "Every C cell repeats the same rule with a different row i and column j.",
      },
    ],
  },
  "linear-quantization-int4": quantizationTutorPlan,
  "zero-knowledge-proofs": proofTutorPlan,
  "batch-normalization": {
    intro: "Five Predict → Try → Explain experiments follow one scalar feature across examples, normalization, manual Scale/Shift, outlier dependence and frozen inference; then a near-transfer check.",
    whyItMatters: "BatchNorm gives a network a normalized feature plus learnable scale/shift. This lab isolates the forward mechanics and batch dependence; it does not prove optimization speed or accuracy gains.",
    openingMessage: "A mini-batch is a group of examples processed together; an activation is a numeric signal. This lab follows one feature across 4–8 examples. Training uses that batch’s mean and population variance (average squared deviation, divided by N). z=(x−mean)/√(variance+0.001); y=Scale×z+Shift. Scale/Shift are manually chosen here, though a network can learn gamma/beta. Inference represents tracked running statistics: its explicit illustrative mean/variance are frozen per preset; no moving averages or optimizer run. Epsilon makes Training std(z) slightly less than1, and Inference need not center an arriving batch. Real BatchNorm without tracked statistics is a separate configuration.\n\nThe page starts Shifted, Training, Batch size6, Scale1, Shift0. First predict: when Batch size becomes8, does normalized mean stay nearzero while examples remain distinct, become positive, or do all examples becomezero? Reply with your prediction first; then I’ll give the exact action.",
    masteryCriteria: ["Explains centering with current batch population variance and epsilon-sensitive spread.", "Substitutes a selected activation and interprets its signed distance from the used mean.", "Separates Scale and Shift through general output mean/std identities.", "Explains why adding an outlier changes its batchmates during Training.", "Distinguishes frozen tracked inference statistics and unchanged existing outputs from changes in aggregate statistics."],
    steps: [
      { title: "Center without flattening", experiment: "Start in Shifted, Training, Batch size 6, Scale 1, Shift 0 and Example 1. Choose a prediction in the rail, then set Batch size to 8. Read Input x and Normalized z means and standard deviations.", predictionQuestion: "All inputs are positive; after including eight examples, will normalized mean stay near zero, become positive, or will all examples become zero?", observationPrompt: "Which mean and variance were used, and did examples stay distinct?", takeaway: "Training uses current batch mean and population variance. Subtracting the mean centers across examples; epsilon .001 makes nonconstant normalized std slightly less than 1." },
      { title: "Follow one signed distance", experiment: "Next experiment starts Centered, Batch size 6, Scale 1, Shift 0, Training. Predict first, then choose Example 5 in Selected activation. Read Follow example 5.", predictionQuestion: "Example 5 is 0.2, above mean −0.3. What sign should z have?", observationPrompt: "Explain the displayed numerator, positive denominator and resulting z about .901425.", takeaway: "The sign comes from x minus the used mean. The denominator is √(variance+epsilon), and Scale/Shift act afterward." },
      { title: "Separate spread from center", experiment: "Next experiment starts Wide, Batch size 8, Training, Scale .5, Shift −1. Choose a prediction. Set Scale to 2 and Shift to 1 in either order. Read x/z/y means and stds.", predictionQuestion: "Which control multiplies spread, and which translates outputs?", observationPrompt: "Which columns stayed unchanged, and what happened to output mean and standard deviation?", takeaway: "std(y)=|Scale|×std(z) and mean(y)=Scale×mean(z)+Shift. Training has mean(z)=0. Parameters are manually set here; no optimizer runs." },
      { title: "An outlier changes its batchmates", experiment: "Next experiment starts Outlier, Batch size 7, Training, Scale 1, Shift 0 and Example 1. Predict first, then set Batch size to 8 to include 6.2. Read the same x=.1 calculation and active reference.", predictionQuestion: "Can unchanged example 1 get a different normalized value after including an outlier?", observationPrompt: "Which raw value stayed fixed, and which shared statistics changed?", takeaway: "Training compares each example with its batchmates; changing the shared mean and variance changes existing normalized values. N selects a fixed prefix, not random sampling." },
      { title: "Use a frozen reference", experiment: "Next experiment starts Outlier, Batch size 8, Training. Predict first, then choose Inference. Read Used mean/variance, z mean and optional Per-example exact values and both references.", predictionQuestion: "Must the arriving batch have normalized mean zero in Inference?", observationPrompt: "Compare current mean1.3125 with frozen1.05 and reference variance3.4225; why is mean(z) about .142?", takeaway: "With tracked running statistics, evaluation uses a frozen reference and still applies Scale/Shift. Current batch mean need not match it. Presets are illustrative frozen estimates, not simulated training history. Transfer check: in Outlier Inference, increase Batch size7→8 while holding Scale1.5, Shift−.5 and Example1: existing z/y stay fixed although aggregate statistics can change." },
    ],
  },
  "backpropagation-inspector": {
    intro:
      "Inspect one sigmoid output layer through four Predict → Try → Explain experiments. Compare local gradients, flip only the target, scale a previewed step, and follow signals to cached hidden activations. The visual computation sits above its equivalent matrix form so learners can compare the same values.",
    whyItMatters:
      "Backprop computes how sensitive loss is to each parameter. Gradient descent separately turns those sensitivities into weight changes. Keeping these jobs distinct makes neural-network training easier to reason about.",
    openingMessage:
      "We need weighted sums, probabilities, and loss; no calculus derivation is required. A gradient tells us how loss responds to a tiny increase. h1 and h2 are outputs cached from an earlier layer. This lesson uses a sigmoid probability and unweighted binary cross entropy, so the output gradient is p − y. Bias and cached activations stay fixed during each update preview. The visual view and matrix view are stacked for the same single example. Matrix shapes and notation are explained beside the calculations; compare matching entries as you go.\n\nUse Underprediction, or Reset if you have edited the case. Before selecting Backward, predict: h1 is 0.80 and h2 is 0.35. Which output weight should have the larger absolute gradient? Give your prediction and reason first.",
    masteryCriteria: [
      "Uses dL/dw = h × (p − y) to compare the two weight gradients for the same example.",
      "Explains that p − y is specific to this sigmoid and binary-cross-entropy combination, not every loss.",
      "Connects target 0, positive gradients, negative weight changes, and lower probability/loss in the fixed example.",
      "Distinguishes unchanged starting gradients from learning-rate-scaled weight changes; a new pass after updating weights generally has new gradients.",
      "Distinguishes dL/dh = w × (p − y) from output-weight gradients and earlier-weight updates.",
      "Connects individual gradient values to their matching entries in the matrix form.",
    ],
    steps: [
      {
        title: "Which gradient is larger?",
        experiment:
          "Choose Underprediction. Record a prediction in the rail and select Reveal gradients, or select Backward after predicting. Compare the weight-gradient entries and their absolute sizes. The scalar formulas show h1 × (p − y) and h2 × (p − y); the matrix form directly below shows ∇W L = δ × hᵀ with the same two entries. Do not reveal the explanation before the learner tries.",
        predictionQuestion:
          "h1 is 0.80 and h2 is 0.35. Which weight will have the larger absolute gradient?",
        observationPrompt:
          "Report both gradients and identify the local multiplier in each formula.",
        takeaway:
          "Each activation multiplies the same output gradient p − y. With the same error, the larger nonnegative activation produces a larger absolute weight gradient.",
      },
      {
        title: "Flip only the target",
        experiment:
          "Use Next experiment or choose False alarm. The activations and starting weights are unchanged, but y is now 0. Record a prediction and select Preview update. Compare Gradient and Change in the table with ∇W L and ΔW directly below, then probability/loss before and after one step.",
        predictionQuestion:
          "Should a gradient-descent step raise or lower both weights when y changes to 0?",
        observationPrompt:
          "Explain the gradient and change signs, including why the negative weight also moves down.",
        takeaway:
          "p − y is positive and the activations are positive, so both weight gradients are positive. Subtracting them lowers both weights and lowers probability and loss for this example.",
      },
      {
        title: "Gradient or step size?",
        experiment:
          "Use Next experiment from Flip only the target; the starting learning rate is 0.10. Predict, then select Set learning rate to 0.50, or use Exact learning rate. Compare the Gradient column and Change at η = 0.10 / 0.50; the matrix form directly below shows the same comparison as ∇W L and the two ΔW rows. Each preview starts from the same original weights, not the preceding preview.",
        predictionQuestion:
          "When η goes from 0.10 to 0.50, do the starting gradients or the weight changes become five times larger?",
        observationPrompt:
          "Which values stayed fixed? Which values scaled, and why?",
        takeaway:
          "Backprop computes gradients at the starting state; η scales the optimizer step. Recomputing after a real update generally gives new gradients. This example does not prove larger rates always improve training.",
      },
      {
        title: "Two kinds of gradients",
        experiment:
          "Use Next experiment or choose Equal activations. Predict the hidden-signal signs, then select Reveal hidden signals. Compare the equal output-weight gradients with dL/dh1 and dL/dh2 in How gradients reach the hidden layer; the matrix form directly below shows those as ∇W L = δ × hᵀ and ∇h L = Wᵀ × δ. For near transfer, Explore freely and set Hidden activation h1 to 0; inspect its weight gradient and explain it.",
        predictionQuestion:
          "With equal activations but opposite signed output weights, do the two hidden-activation signals have the same or opposite signs?",
        observationPrompt:
          "Explain why weight gradients are equal while hidden-activation signals differ, and why dL/dh is not an earlier-weight update.",
        takeaway:
          "Output-weight gradients use h × (p − y); hidden-activation signals use w × (p − y). Reaching an earlier weight requires its layer’s local derivatives. With h1 = 0, the output weight 1 gradient is zero for this example.",
      },
    ],
  },
  "pytorch-image-augmentations": {
    "intro": "Five prediction \u2192 try \u2192 explanation experiments and a near-transfer check connect probability, sequential image transforms, tensor types, predefined policies and target assumptions.",
    "whyItMatters": "Augmentation encodes what a training task should ignore. Tracing sampled pixels and valid input types helps distinguish configuration from a draw and retained targets from semantic guarantees.",
    "openingMessage": "No PyTorch background is needed. Pixels have three RGB channel bytes; a one-hot target has a 1 for one selected class. The entire photo is first resized to RGB 224\u00d7224, which can change its aspect ratio. This is a browser simulation, not Python execution: its seed, geometry/interpolation and byte rounding differ from torchvision/PIL. Python configuration uses the torchvision v1 API and its own random draws.\n\nThe rail has five experiments. Choose a prediction to restore starting settings, perform the named action, press Run pipeline, then explain. Reset restarts the current experiment. New draw advances the browser seed; Run pipeline repeats it. Only enabled stages run. ToTensor and RandomErasing have fixed final positions to preserve their types.\n\nStart with cat, HorizontalFlip and ToTensor, probability 0, seed 1. First prediction: changing Flip probability to 1, will the whole image mirror, only half the pixels mirror, or the target change? Share your prediction before trying it.",
    "masteryCriteria": [
        "Explains a configured probability/range versus a sampled outcome.",
        "Uses ordered crop/flip evidence without confusing a changed random sample with order.",
        "Explains ToTensor HWC bytes to CHW float byte/255 and RandomErasing input type.",
        "Distinguishes fixed RandAugment magnitude from sampled TrivialAugmentWide strength and avoids learned-policy claims.",
        "Separates a retained one-hot target from task-dependent semantic validity."
    ],
    "steps": [
        {
            "title": "A chance is not a strength",
            "experiment": "Choose a prediction in Experiment 1: cat, only HorizontalFlip and ToTensor, Flip probability 0, Replay seed 1. Set Flip probability to 1, then Run pipeline. Read the sampled HorizontalFlip row.",
            "predictionQuestion": "Does the whole image mirror, only half its pixels, or its target change?",
            "observationPrompt": "What does the draw-versus-p comparison decide?",
            "takeaway": "A probability determines whether a whole transform applies. At 1 it always applies and at 0 it never applies. At 0.5 a run is all-or-none, not half of its pixels; a small set need not contain exactly half flips."
        },
        {
            "title": "The next block receives the result",
            "experiment": "Next experiment restores cat with crop minimum area 0.5, HorizontalFlip probability 1, ToTensor and seed 1. Choose a prediction; use Move HorizontalFlip up once, then Run pipeline. Compare Starting result with Current composed result and the sampled-stage order.",
            "predictionQuestion": "Must reversing this off-center crop and mirror give the same pixels?",
            "observationPrompt": "Which source region is selected when mirroring happens before rather than after cropping?",
            "takeaway": "Compose passes each output onward. Here order changes selected source pixels; some symmetric cases can coincide. Browser operation-keyed draws preserve the crop sample for causal comparison, unlike the separate Python RNG stream."
        },
        {
            "title": "An image is not yet a tensor",
            "experiment": "Next experiment restores sneaker, RandomErasing only, Replay seed 2. Choose a prediction and read the type error. Enable ToTensor then Run pipeline. Read ToTensor and RandomErasing rows; optionally expand One pixel and tensor indexing.",
            "predictionQuestion": "Is a torchvision v1 RandomErasing pipeline without ToTensor valid on a PIL input?",
            "observationPrompt": "What representation did conversion produce, and did this specific erasing draw apply?",
            "takeaway": "RandomErasing requires a tensor. ToTensor converts RGB uint8 HWC to float32 CHW [3,224,224], dividing bytes by 255, without recoloring the display or changing targets. Seed 2 erasing applies, but p=0.35 does not guarantee future application. Black value 0 is used after tensor conversion."
        },
        {
            "title": "A policy can be predefined",
            "experiment": "Next experiment restores leaf, RandAugment and ToTensor, Number of operations 2, Magnitude index 0, Replay seed 14. Choose a prediction, set Magnitude index to 30, then Run pipeline. Read the Rotate and Posterize samples.",
            "predictionQuestion": "Must the operation names change when this fixed magnitude index rises?",
            "observationPrompt": "Which units differ between the two operations, and is a policy trained here?",
            "takeaway": "Same browser draw names remain Rotate and Posterize; magnitudes change from 0 degrees/8 retained bits to 30 degrees/4 bits. RandAugment samples with replacement from 14 predefined operations and uses a fixed magnitude bin; names may repeat. TrivialAugmentWide samples one name and one wider random bin. Neither learns here. Index 0 is not always identity because AutoContrast and Equalize do not vary with magnitude."
        },
        {
            "title": "Retained is not guaranteed valid",
            "experiment": "Next experiment restores stop sign, VerticalFlip and ToTensor, probability 0, seed 1. Choose a prediction, set Flip probability to 1, then Run pipeline. Compare the upside-down result with Retained target.",
            "predictionQuestion": "Will the demo keep [0,0,1,0] and does that guarantee augmentation validity?",
            "observationPrompt": "Who retains the target, and what determines whether an upside-down sign is a suitable example?",
            "takeaway": "The caller mechanically retains class 2. Single-image transforms do not infer a new class or guarantee semantic validity. Suitability depends on the task; one-hot means one selected class, not model confidence or certainty the transformation is valid."
        },
        {
            "title": "Same assumption, a different photo",
            "experiment": "Try the transfer check restores leaf with VerticalFlip probability 0 and ToTensor. Without Guide help, predict, set Flip probability to 1, Run pipeline, then explain in the rail.",
            "predictionQuestion": "Must an upside-down leaf change the target?",
            "observationPrompt": "What remains in the target vector and what would a leaf-recognition task have to assume?",
            "takeaway": "The target stays [0,0,0,1]. Whether the transformed example preserves relevant species features depends on the task, not on the unchanged vector. No label mixing or training occurs here."
        }
    ]
},
  "label-mixing-image-transforms": {
    "intro": "Five prediction \u2192 try \u2192 explanation experiments and transfer connect paired pixel construction, actual CutMix area, class targets and numeric fixed-model loss.",
    "whyItMatters": "Mixing inputs requires a matching target rule. Measuring real patch area and tracing weighted loss prevents confusion between requested coefficients, semantic content and model probabilities.",
    "openingMessage": "You need RGB pixels, class labels and weighted averages; no PyTorch knowledge. A one-hot target has one selected class. A soft target can distribute training weight across classes. Natural-log cross-entropy measures how much fixed predictions disagree with that target.\n\nFour full photos are each resized to224\u00d7224, which can change aspect ratio. MixUp blends every corresponding channel. CutMix copies a donor rectangle at the same coordinates, then weights labels by actual area after integer rounding and clipping. The browser rounds display bytes; controlled Python uses float32. Random torchvision v2 augmentation uses batches and a sampled coefficient, separate from this fixed pair. No model is run or trained.\n\nChoose a rail prediction to restore starting settings, perform its named action, then explain; Reset restarts the current experiment. The Source A/B selects can choose the same photo to test same-class addition. Sample patch appears only in CutMix and advances a browser center seed.\n\nFirst experiment: cat A, stop sign B, MixUp, Requested A fraction 0.20. Prediction: raising it to 0.80, which class gains target weight: cat, stop sign, or neither? Share a prediction before moving the control.",
    "masteryCriteria": [
        "Uses the same effective coefficient for pixel construction and weighted targets.",
        "Distinguishes copied donor coordinates from resizing a donor or full-image blending.",
        "Recomputes actual CutMix label weights after integer rounding and clipping.",
        "Explains numeric weighted negative-log loss for fixed predictions and separates predictions from targets.",
        "Explains same-class contributions adding to one entry and transfers to a new class."
    ],
    "steps": [
        {
            "title": "Weight both source labels",
            "experiment": "Choose a prediction in Experiment 1: Source A cat, Source B stop sign, MixUp, Requested A fraction 0.20. Set Requested A fraction to 0.80. Read class weights, Mixed target vector and mixed image.",
            "predictionQuestion": "Which target class gets more weight when A\u2019s coefficient rises?",
            "observationPrompt": "What changes in both corresponding RGB pixels and the target entries?",
            "takeaway": "MixUp blends every corresponding RGB channel and labels with w and 1\u2212w. Cat\u2019s target grows 0.20\u21920.80, stop sign shrinks 0.80\u21920.20. These are training target weights, not fixed model probabilities or semantic-object fractions."
        },
        {
            "title": "A patch is not an opacity",
            "experiment": "Next experiment and choose a prediction. Source A cat, Source B stop sign, MixUp, Requested A fraction 0.36. Select CutMix with Patch placement Centered. Compare prepared source outlines, exact rectangle and Effective A weight.",
            "predictionQuestion": "Does CutMix blend everywhere, shrink the whole donor photo, or copy a same-coordinate region?",
            "observationPrompt": "What is the actual copied area and why is the label coefficient different from 0.36?",
            "takeaway": "Half-size floor(0.5\u00b7sqrt(1\u22120.36)\u00b7224)=89. Centered box [23,201)\u00d7[23,201) has178\u00d7178=31684 pixels, so effectiveA=1\u221231684/50176=0.368543. CutMix copies exactly that region from B at the same coordinates. Both modes use the same weighted-target formula, but effective coefficients can differ for the same requested slider value."
        },
        {
            "title": "Measure what survives the border",
            "experiment": "Next experiment and choose a prediction. Keep CutMix, requested 0.36 and centered patch. Set Patch placement to At top-left border. Read copied pixel area and Effective A weight.",
            "predictionQuestion": "When the patch center moves to the top-left border, should A\u2019s weight increase, decrease or remain0.36?",
            "observationPrompt": "Which proposed pixels are outside the image, and what remains?",
            "takeaway": "Clipping keeps x/y[0,89), only7921 pixels. Bweight=7921/50176=.157864; Aweight=.842136, versus centered.368543. Labels use actual area after integer rounding/clipping. Geometry does not infer how much recognizable class evidence survives."
        },
        {
            "title": "The loss sees class probabilities",
            "experiment": "Next experiment and choose a prediction. MixUp requested 0.75, catA and stop signB. Set Source A to sneaker. Read Weighted A loss, Weighted B loss and Mixed loss under the fixed p=[.60,.10,.20,.10].",
            "predictionQuestion": "Does moving A\u2019s target weight from cat probability.60 to sneaker probability.10 raise or lower this fixed-model loss?",
            "observationPrompt": "Which negative-log term changed, and did the model update?",
            "takeaway": "Loss rises.785479\u21922.129298 nats because .75 multiplies\u2212ln(.10) rather than\u2212ln(.60); .25\u00d7\u2212ln(.20) stays unchanged. Both terms use the same prediction on the mixed example, not separately inferred unmixed predictions. No model is run/trained. Target weights differ from prediction probabilities."
        },
        {
            "title": "Two sources can share one class",
            "experiment": "Next experiment and choose a prediction. MixUp requested 0.62, catA and stop signB. Set Source B to cat. This duplicates the same selected photo. Read source targets, Mixed target vector and fixed loss.",
            "predictionQuestion": "Must every two-source mixture create two positive target classes?",
            "observationPrompt": "Where do the two contributions go when the class index matches?",
            "takeaway": "Both weights add at class0: .62+.38=1, giving[1,0,0,0] and loss\u2212ln(.60)=.510826. Same-class mixing can remain one-hot. Duplicate photo pixels are unchanged too. Soft targets are not model uncertainty or a semantic-validity guarantee."
        },
        {
            "title": "A new class, the same addition",
            "experiment": "Try the transfer check starts duplicate leaf A/B, MixUp, Requested A fraction0.25. Predict without Guide help, change to0.75 and explain in the rail.",
            "predictionQuestion": "Must the target or fixed loss change when both contributions belong to leaf?",
            "observationPrompt": "Which entry stays1, and which model probability remains fixed?",
            "takeaway": "Target remains[0,0,0,1], duplicate pixels unchanged, loss\u2212ln(.10)=2.302585 at either coefficient. Leaf is one class regardless of having two source slots; weights are not model confidence."
        }
    ]
},
  "autograd-graphs": autogradTutorPlan,
  "tensor-shape-broadcasting": tensorTutorPlan,
  "ai-concept-atlas": atlasTutorPlan,
} satisfies Record<string, TutorPlan>;
