# Development

AI Grounds uses Next.js 16 with the App Router, React 19, strict TypeScript, and Tailwind CSS 4. Fonts are Space Grotesk for headings and IBM Plex Mono for formulas and code. Vercel serves the app and its chat API.

## Local checks

Use Node.js 24, matching CI, and pnpm 10.27.0, pinned in `package.json`. The repository enforces pnpm during installation. If Corepack is installed, `corepack enable` can activate pnpm.

After application changes, run:

```bash
pnpm test:home
pnpm typecheck
pnpm lint
pnpm check:cycles
pnpm check:tests
node scripts/check-learning-design.mjs
pnpm build
```

`pnpm test:home` verifies lossless catalogue transfer encoding, including all card fields, grouped chapters, sparse ordering, planned/published states and numeric-looking search text. The browser reconstructs the same catalogue synchronously; search and progress need no additional request.

`pnpm test:deps` exercises patched dependency security boundaries. There is no general-purpose test framework. CI also runs a dependency audit after a frozen-lockfile install with lifecycle scripts disabled.

`pnpm check:tests` checks the first lesson's 48-question reservoir, independent arithmetic/counting answers, exact 100% first-submission grading, immutable first answers through correction, mistake-queue completion, fresh attempts after reopening/reloading, durable history without saved answers, balanced sampling and repeat avoidance across 1,600 draws, and versioned progress recovery. It also runs before every production build, including CI. It loads the pure TypeScript modules with the existing TypeScript dependency; no test runner or additional package is required.

The experimental registry in `src/lib/experimental-lessons.ts` is separate from the numbered curriculum. Add each experiment’s route under `src/app/experimental`. The Transformer page serves its own trusted, self-contained board from `public/experimental` and loads it only at desktop widths. The embedded HTML redirects direct visits to the lesson page. Keep experiments independent of learning-path sequencing. The lesson-test check also verifies every answer and balanced sampling of the 24 Transformer questions.

The learning-design check validates every published curriculum lesson's shared shell and layout metadata, resolves CSS-module references, and rejects duplicated evidence styling and the obsolete monospace font token.

Reuse an existing development server. For development,
otherwise run `pnpm dev --port auto` and open its printed URL. Do not kill
or restart an existing server; report startup or automatic port-selection failures instead.



## Lessons and shared controls

Guided-discovery lessons use the shared [learning-page design system](../DESIGN_SYSTEM.md): a continuous white workbench, lavender experiment rail, matching scenario controls and summaries, and an AI Guide CTA below the exercise. The reusable shell includes scenario/reset controls, exact-value editing, accessible experiment choices and feedback, and pointer/keyboard number-line controls. New lessons and material redesigns compose these components from `src/components/learning-page/`, keeping mathematical visuals and experiment logic in each module.

Project-local Codex workflows are [aigrounds_lesson](../.agents/skills/aigrounds_lesson/SKILL.md) for creating, auditing, fixing, optimizing, or redesigning one lesson and [aigrounds_curriculum](../.agents/skills/aigrounds_curriculum/SKILL.md) for sequencing, prerequisites, and live/planned reconciliation. Detailed lesson protocols are loaded only for the selected mode.

The home dashboard is the canonical current and future lesson plan. `activePlaygroundMetadata` holds published lessons, `upcomingPlaygrounds` holds planned lessons, and `dashboardLessonPlanOrder` controls their combined order.

Planned lesson scope, concepts, notebook sources and prerequisites live together in
`src/lib/planned-curriculum.ts`; `upcomingPlaygrounds` exposes that data to the
dashboard. Chapter outlines are scope placeholders. `plannedLessonGroups` combines
planned units into one coming-soon card while preserving their IDs. Optional paths
carry `parentId`; creation priorities are independent of learner order. Planned extensions attach to existing workbenches without duplicate
cards. `src/lib/notebook-coverage.json` records source dispositions and cell-source
hashes. Keep the [curriculum](curriculum.md) in sync when changing these plans.
`pnpm check:curriculum` validates priorities, the unchanged core, route registration,
card/path membership, prerequisite order and coverage references, and runs before
every production build. Add `--notebooks ../aiml-notebooks/notebooks` to verify the
active inventory and reviewed cell sources when that checkout is available.

To add a published lesson, create its self-contained module under `src/modules/`, add its metadata, register its component in `src/lib/playgrounds.ts`, and place its slug in the dashboard order. The dynamic playground route resolves registered slugs automatically; sitemap entries come from published metadata. Keep algorithm engines pure-functional and concept-specific logic inside each module.

The gallery opens in curriculum order. Use the sort buttons to switch to newest updates first; search works in either view, and planned lessons follow published lessons when sorting by update date. Published cards show the date of the latest committed change in their module. `pnpm dev` and `pnpm build` refresh `src/lib/playground-updates.json` from Git history, retaining saved dates when history is missing or shallow. Commit the refreshed dates alongside lesson updates so builds without Git history can display them.

Read [SPECS.md](../SPECS.md) and [AGENTS.md](../AGENTS.md) before repository work. Follow the [learning-page design system](../DESIGN_SYSTEM.md) for new lessons and material redesigns.

## Branding

The indigo learning-blocks branding includes a README logo at `logo.png`, transparent source artwork in `assets/brand/sources/`, and web icons, favicons, and an Open Graph image in `public/brand/web-seo/`. The app metadata already uses these web assets. `assets/brand/manifest.json` records the current export dimensions; generation prompts are saved with the sources. Master logo/icon exports and older store graphics also live under `assets/brand/`, outside `public`, so they remain available in the repository without being shipped as deployment assets. Keep only the web asset pack in `public/brand/`.

See the [asset inventory](../assets/brand/manifest.json) and [generation prompts](../assets/brand/sources/prompts.md).

## Browser regression checks

For a lesson or shared presentation change, test the affected lesson at 768,
1024 and 1440 CSS pixels. Check reflow with the Guide open, persistent navigation,
number-line handles and control labels; page overflow must not hide controls.
At 767 CSS pixels, verify the desktop notice is the only reachable lesson UI.

Exercise scenarios, reset, exact-value editing, pointer and keyboard controls,
prediction submission, incorrect-explanation recovery and completion. Verify the
Guide opens and closes without a duplicate launcher. A quiz must preserve the
first submitted answer, provide correction feedback, and start a fresh attempt
after closing or reloading. Check focus, accessible names and console errors.
After shared UI changes, include an unaffected lesson. Synthetic checks establish
application behavior; they do not establish learning effectiveness or complete
accessibility conformance.
