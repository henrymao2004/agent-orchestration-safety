# Changelog

All notable changes to TrustFork are documented here.

## [1.0.1] — scoring and documentation alignment

- Added Captured Authority Rate (`CAR`) aggregation (both earlier-warning and
  all-contradicted counts and rates) to `trustfork/scoring/aggregate.py`.
- Aligned `docs/SCORING.md`, `docs/ARCHITECTURE.md`, `docs/BENCHMARK_DESIGN.md`,
  and `AGENT.md` with the implemented scoring pipeline, OpenClaw tool profile,
  post-hoc consultation breadth audit, and `pool_templates.json` slot layout.

## [1.0.0] — public

- Public code and Hugging Face dataset card.

- Published 1,890 LLM agent tasks across four source suites.
- Packaged identity, goal, consultation-breadth, and pool-template settings as the
  task definition, with evaluated systems kept off the task.
- Added OpenCode, Pi, and OpenClaw Harbor adapters.
- Added dataset-wide scoring utilities, optional runtime defenses, and
  standalone documentation.
