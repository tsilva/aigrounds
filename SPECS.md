## PROJECT PURPOSE

AI Grounds helps people learn artificial intelligence concepts through interactive browser playgrounds where manipulating an idea makes its behavior and tradeoffs visible.

## PROJECT REQUIREMENTS

- Published playgrounds must let learners manipulate an AI concept and immediately observe how the relevant behavior or tradeoff changes.
- At viewport widths below 768 pixels, learners can browse the catalog, read lesson summaries, and navigate between lessons. Interactive playgrounds, the AI Guide, and lesson tests require a viewport at least 768 pixels wide.
- The homepage uses the Transformer Forward Pass lesson’s illustrated chalkboard style. It features a short prediction prompt and a learning path picker alongside the searchable catalog. The GitHub link sits at the top right.
- The home experience must present published and planned lessons in the intended learning sequence. The catalog shows all matching lessons on one page.
- Catalog cards show one short description below the title and have no expandable lesson details. Learners can open every published lesson. Planned cards are gray, labeled “Coming soon” and noninteractive.
- Secrets used by server-backed learning assistance must never be exposed to browser clients.
- Experimental lessons appear in their own section at the bottom of the full catalog, outside the ordered learning paths. They may use independent designs to try new ways of teaching.
- The experimental Transformer Forward Pass lesson lets learners switch between the three sentences in a batch without losing their place. Learners can select any input token and trace its position through the network diagram, tensor calculations, next-token prediction and loss. Next and Previous preserve that position, including when switching sentences. Replay and the optional lesson test become available only at the end.
- Curriculum playgrounds and their quizzes must follow the approved playful shared learning-page design system, with AI Guide access in the experiment rail rather than the top navigation.
- Lesson 1 uses the homepage’s illustrated classroom style, with the current path and lesson number in the header. Learners follow one evolving class through the mean, median, mode, an outlier, ties and an even count. They then construct solutions and choose summaries for AI response times. The Guide uses the current activity and recent mistakes.
- Each playground offers a test using reusable question widgets.
- A playground is marked passed only after a test attempt achieves 100% accuracy.
- Every test opening starts fresh; closing or reloading must discard the current attempt rather than resume it.
- Each playground maintains a varied question reservoir covering its learning objectives and avoids frequent repetition for each learner.
