<p align="center">
  <img src="logo.png" alt="AI Grounds" width="420" />
  <br />
  <!-- repo-tagline:start -->
  <strong>🧠 Learn AI by experimenting with algorithms 🔬</strong>
  <!-- repo-tagline:end -->
  <br />
  <a href="https://aigrounds.tsilva.eu">Live Demo</a>
</p>

<p align="center">
  <a href="https://github.com/tsilva/aigrounds/actions/workflows/ci.yml"><img src="https://github.com/tsilva/aigrounds/actions/workflows/ci.yml/badge.svg?branch=main" alt="CI status on main" /></a>
  <a href="https://github.com/tsilva/aigrounds/actions/workflows/production-delivery.yml?query=branch%3Amain"><img src="https://img.shields.io/github/actions/workflow/status/tsilva/aigrounds/production-delivery.yml?branch=main&amp;label=Deploy" alt="Production delivery workflow status on main" /></a>
  <a href="https://github.com/tsilva/aigrounds/blob/main/.github/workflows/ci.yml"><img src="https://img.shields.io/badge/Node.js%20tested-24-blue" alt="Tested with Node.js 24" /></a>
  <a href="LICENSE"><img src="https://img.shields.io/github/license/tsilva/aigrounds" alt="MIT license" /></a>
</p>

AI Grounds is a collection of interactive lessons for people learning AI.
Move points, change parameters, and step through algorithms to see how they
behave.

## Learn by experimenting

On the homepage, select **Try it** to predict the next word on the chalkboard,
then **Open lesson** to see how a Transformer makes its prediction.

In [Lesson 1](https://aigrounds.tsilva.eu/playgrounds/mean-median-mode), move quiz scores on a balance beam, solve four challenges and decide how to summarize AI response times.

Choose **Foundations** for 60 lessons across eight phases, or pick a
specialization. Turn on **Available now** to see published lessons. In [Fit a Line & Understand Its Loss](https://aigrounds.tsilva.eu/playgrounds/linear-regression-line-fitting),
drag the line and compare your prediction errors with the best fit.

For a different view, open **Transformer Forward Pass** under **Experimental
lessons** at the bottom of **All playgrounds**. Choose a sentence, click a word,
then use **Next** and **Previous** to trace its prediction from tokenization
to batch loss. Switch sentences to compare the same position.

Use a desktop or a wide screen for the interactive playgrounds. You can
browse lessons and read summaries on a phone. No account is required.

- [Curriculum](docs/curriculum.md) lists the foundation phases, specializations, and planned lessons.
- [Lesson guide](docs/lessons.md) covers experiments, tests, and progress.
- [Development](docs/development.md) and [configuration](docs/configuration.md)
  cover local checks and the optional AI Guide.

## Run locally

Use Node.js 24 (the CI version) and pnpm 10.27.0.

```bash
git clone https://github.com/tsilva/aigrounds.git
cd aigrounds
pnpm install --frozen-lockfile
pnpm dev --port auto
```

Open the local URL printed by the server.

## License

[MIT License](LICENSE). The homepage uses [Nunito and Caveat under the SIL Open Font License](src/app/catalog/OFL.txt).
