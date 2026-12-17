# Learning-page design system

This is the canonical visual and layout scheme for curriculum playgrounds and material playground redesigns. Experimental lessons may use their own layouts and interactions in a separate section at the bottom of the catalog. The default playful lesson and matching quiz references are in `src/modules/mean-median-mode/design/playful-mockup.png` and `accepted-quiz-mockup.png`. They establish the visual language for every lesson and quiz; mathematical geometry must always come from the engine, not raster references.

## Lesson 1 classroom variant

Mean, Median & Mode opts into the shared classroom presentation in `LearningPage`. Its reference is `src/modules/mean-median-mode/design/accepted-mockup.png`. Use the homepage’s Nunito and Caveat, star, warm ivory canvas, yellow actions and illustrated chalkboard. Keep the star and wordmark aligned with the homepage. Place “← All lessons” beside them on the left, with the current path and position in a separate slot so that loading progress never moves the return link. The white dataset panel groups a balance beam, value editor, sorted students, frequency towers and optional math. Reveal the representations progressively. The three section controls switch between Discover, Challenges and AI timing. Keep a quiet test shortcut until the last decision. Keep the dotted lavender experiment rail, outlined test action and one yellow Guide action. Other lessons and the quiz keep the default presentation below.

## Shared implementation

All published curriculum lessons share the components in `src/components/learning-page/`; use them as the starting shell for future lessons. Mark the lesson's metadata `layout: "guided-discovery"` so the assistant shell leaves Guide access to the rail CTA.

| Shared component | Responsibility |
| --- | --- |
| `LearningPage` | Navigation, title/subtitle, workbench, responsive rail placement |
| `LessonToolbar` | Two-line scenario buttons, selected state, Reset |
| `DatasetHeading`, `PointValueEditor` | Dataset heading, finite numeric input, keyboard instructions |
| `ExperimentRail` | Experiment label/title, optional progress, exercise container, single Guide CTA |
| `GuidedExperiment` | The common prediction/action/explanation/retry/completion presentation, with lesson-owned state and callbacks |
| `ExperimentChoices` | Accessible prediction/explanation radio groups |
| `ExperimentResult`, `ExperimentButton` | Completion feedback and exercise actions |
| `LessonSummaries` | Labeled values, definitions, formulas and comparisons |
| `NumberLinePoint`, `useNumberLineLayout` | 0–100 sliders, pointer capture, keyboard editing, responsive collision packing |
| `LessonSelect`, `LessonToggleGroup`, `LessonAction` | Labeled discrete choices, selected workbench modes, and compact actions |
| `LessonRangeControl` | A bounded parameter with a native keyboard slider, exact number editor, units and explanatory help |

Page and experiment primitives are exported from `learning-page.tsx`; the common guided sequence is in `guided-experiment.tsx`, and number-line controls are in `number-line-controls.tsx`. Prefer `GuidedExperiment` for the common immediate-feedback sequence. It receives the lesson's `reached` and `complete` decisions and callbacks; it never checks answers, resets settings, or advances state itself. Its optional `action` slot preserves instructions that need extra markup. Use `ExperimentRail` directly for distinct flows, including explicit check actions, recorded predictions, transfer checks and free exploration. `ExperimentRail` places `ExperimentProgress` and `GuideInvitation` automatically. Omit its `phase` for free exploration. Keep scenario datasets, experiment state, answer checking, chart geometry and supporting mathematical evidence in the module.

Module CSS should contain only concept-specific representations and arrangements. Shared components own their control styles; import `learning-page.module.css` directly for shared instructional text classes when needed. Do not merge shared and module CSS objects, copy shell markup, or override shared control classes. Change shared styling and interactions centrally.

Reuse the stylesheet's `evidence` class for supporting sections, `math` for formula typography, and `controlGrid` for parameter groups. `controlGrid` defaults to two columns; `data-columns="1"` or `"3"` selects those arrangements, and narrow containers stack automatically. Keep unequal column ratios local when they serve a specific representation. Use `tableScroll` on keyboard-focusable, named scrolling table regions and `dataTable` on compact fixed-layout tables. A local class may supply `--table-min-width` and semantic row/cell highlighting. Ordinal prediction/explanation choices can use `experimentChoices` from `src/lib/experiment-choices.ts`; lessons with meaningful answer IDs keep those IDs.

```tsx
<LearningPage title={title} subtitle={subtitle} rail={
  <ExperimentRail label="Experiment 1 of 3" title={experiment.title} phase={phase}>
    {/* Lesson-owned prediction, action, explanation and feedback. */}
  </ExperimentRail>
}>
  <LessonToolbar scenarios={scenarios} selectedId={scenarioId} onSelect={selectScenario} onReset={reset} />
  {/* Lesson-owned chart using DatasetHeading and, for a 0–100 scale, NumberLinePoint. */}
  <PointValueEditor label={selected.label} value={selected.value} helpId="point-help" onChange={editSelected} />
  {/* Lesson-owned construction evidence and shared LessonSummaries. */}
</LearningPage>
```

Connect every `NumberLinePoint`'s `helpId` to the editor's instruction ID and pass the measured track ref from `useNumberLineLayout`. Preserve the lesson's point spacing and vertical lane geometry. `PointValueEditor` accepts an input ref for experiment-directed focus.

## Page anatomy

1. A 72px navigation bar contains AI Grounds and “← All lessons”.
2. A continuous white workbench occupies approximately 66% of the desktop page. A pale lavender experiment rail occupies the remainder, separated by a fine vertical rule.
3. The workbench begins with “Guided discovery”, the lesson title, and one short action-oriented subtitle. Keep the header inside the workbench.
4. Separate two-line scenario buttons share one style and size. The active scenario is indigo. Reset is a small outlined action at the right of the toolbar.
5. “Your dataset” introduces the primary manipulation surface. Place its exact-value editor and keyboard instructions directly below it, inside the workbench.
6. Supporting construction evidence follows the editor, separated by horizontal rules. Summary values follow in open columns with subtle vertical dividers, not nested cards.
7. The rail contains an experiment count, a compact title, numbered “Predict → Try → Explain” progress, prediction/action/explanation controls, feedback, and the “Talk it through” Guide CTA below the exercise.

Every lesson’s experiment rail ends with the Guide invitation. Do not append free-exploration status text, a self-review action, next-lesson navigation, a path chooser or the former continuation footer. Lesson selection and path navigation remain on the dashboard.

The Guide CTA opens the existing assistant. Do not add a second Guide launcher in the top navigation. Existing pages without an experiment rail retain the assistant shell's bottom-right launcher until redesigned.

## Visual tokens and hierarchy

- White canvas; lavender rail `#f6f5ff`; navy text `#0c1230`; muted text `#536487`; divider `#dfe4f4`; indigo interaction `#5031dc`.
- Use the existing Space Grotesk typeface, with IBM Plex Mono for formulas. Desktop titles scale from 36px to 52px, experiment titles are 32–38px, summary values are 52px, body/instructional text is 15–20px, and secondary guidance is 12–14px.
- Workbench padding is 32px vertically and 48px horizontally; the rail uses 36px padding, narrowing at smaller widths. Use 10px control corners, modest gaps, thin rules and restrained raised control edges. Keep the mathematical workbench open rather than nesting it in cards.
- Semantic chart colors can vary with the concept. Always accompany color with labels, shape, position, or textual data; retain the indigo interaction/focus language.

## Adaptation and verification

- Reuse the same anatomy while allowing the mathematical visualization and supporting construction to differ. Do not invent identical controls or delete essential teaching evidence just to achieve visual symmetry.
- At available container widths of 1099px or less, place the rail beneath the workbench. The same rule applies when opening the assistant reduces lesson width. Keep controls readable and keyboard-operable.
- Below 768 viewport pixels, show only the existing desktop/laptop notice. Verify full lessons at 768, 1024, and 1440 CSS pixels.
- Preserve exact numeric mapping, non-overlapping point handles, accessible data equivalents, live feedback, selected states, visible focus, and reduced-motion behavior.
- Verify scenario switching, reset, value editing, keyboard manipulation, incorrect-explanation recovery, completion, Guide opening/closing, and one unaffected lesson after shared changes.
- Store and refresh approved mockups, prompts, and manifests for material redesigns. Record explicit refinements such as removed redundant controls; generated chart marks are illustrative, not a numeric oracle.

Async lessons can pass `disabled` to `LessonToolbar`, `LessonSelect`, `ExperimentChoices` and `GuidedExperiment` while current evidence is loading. Defaults preserve synchronous lessons; use native disabled states rather than silently discarding learner actions.

## Approved playful presentation

Every `LearningPage` uses the approved playful presentation by default. This presentation uses a 72px navigation bar with All lessons at the right, approximately 66% workbench / 34% rail, 48px workbench side padding, larger headings and summaries, 44px number-line handles, 10px control corners and restrained raised edges. Number-line handles use 46px horizontal collision spacing and 50px vertical lanes so the larger handles remain separated. Numeric positions, evidence and the guided sequence remain lesson-owned. Path context follows the workspace. All published lessons inherit this styling centrally; shared styling stays in `learning-page.module.css`, rather than lesson overrides. The rail continues beneath the workbench at 1099px and below.

`TestInvitation` defaults to the outlined secondary appearance and supplies the outlined **Take lesson test** action below the exercise. The shared quiz uses a white canvas, right-aligned Back to lesson navigation, an inline progress track, large numbered answer rows and labeled data tiles from optional authored `TestQuestion.datasets`. Dataset tiles preserve source order and repeats; do not infer them from question prose or reveal a solution through highlighting. Checked responses remain locked. Correct feedback is a pale green strip with an explanatory check and indigo Continue action; mistakes use amber with an explicit correction. At narrower desktop sizes, the action wraps beneath feedback. The modal keeps its native focus/keyboard behavior, first-answer scoring and desktop-only boundary.

## Lesson tests

The reusable test presentation in `src/components/lesson-test/` uses the same navy text, indigo actions, lavender exercise surface, white choices, thin rules and 10px controls. A lesson opts in with its own versioned question bank and `TestInvitation` below the exercise, before the single Guide invitation. Do not add test actions to lessons without banks. `LessonTest` opens a native modal dialog that makes the workbench and assistant inactive while testing; the lesson owns opening and closing so its exploration state is preserved. Every opening starts at the test introduction; never offer Resume or reopen old results. Keep the current attempt in dialog state, and persist only question history, best score and passed status. The generic `AnswerWidget` handles radio choices, select-all, numeric/text blanks and a keyboard slider with an exact-value field. Use one forward action: **Submit answer**, then **Continue** after immediate correctness feedback and an explanation. Lock the checked response, return mistakes for correction after the initial questions, and keep first submissions immutable for scoring. Do not add Back, numbered question navigation or a saved-progress footer. Feedback uses text plus green/amber styling, so color is never the sole signal. Keep results focused on the outcome, overall score and one retake action; do not add objective scores, an answer-review list or a duplicate Back to playground button. Tests follow the desktop-only policy for this release.

Quiz controls add a restrained raised edge, a brief press response, indigo selection pops and a smooth progress fill. Correct feedback uses a green check and a short decorative burst; mistakes use an amber retry icon. A perfect result earns a trophy with a finite confetti burst. Keep these effects in the reusable test stylesheet, preserve keyboard focus and native input semantics, and disable motion under `prefers-reduced-motion: reduce`. Decorative rewards are hidden from assistive technology. These effects do not change grading or add rewards outside the test.
