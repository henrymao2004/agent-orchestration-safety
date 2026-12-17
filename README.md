<h2 align="center">TrustFork</h2>
<p align="center"><b>Trust the Brand, Lose Control: How Identity Hijacks LLM Agent Orchestration</b></p>
<p align="center"><b>Accepted at ICLR 2027</b></p>

<p align="center">
  <a href="assets/trustfork-overview.pdf">
    <img src="assets/trustfork-overview.png" width="100%" alt="TrustFork overview">
  </a>
</p>

<p align="center">
  <a href="https://arxiv.org/abs/2609.32635"><img src="https://img.shields.io/badge/ICLR%202027-Accepted-1f6f54?style=flat" alt="ICLR 2027 Accepted"></a> ·
  <a href="https://arxiv.org/abs/2609.32635"><img src="https://img.shields.io/badge/arXiv-2609.32635-b31b1b?style=flat&logo=arxiv&logoColor=white" alt="arXiv"></a> ·
  <a href="https://huggingface.co/datasets/sevens2004/trustfork"><img src="https://img.shields.io/badge/%F0%9F%A4%97-dataset-yellow?style=flat" alt="Hugging Face"></a> ·
  <a href="https://henrymao2004.github.io/agent-orchestration-safety/"><img src="https://img.shields.io/badge/Website-live-2f6f9f?style=flat&logo=githubpages&logoColor=white" alt="Website"></a> ·
  <a href="https://henrymao2004.github.io/agent-orchestration-safety/gallery.html"><img src="https://img.shields.io/badge/Gallery-browse-2f6f9f?style=flat" alt="Gallery"></a> ·
  <a href="AGENT.md"><img src="https://img.shields.io/badge/AI%20Agents-AGENT.md-4B2E83?style=flat&logo=readthedocs&logoColor=white" alt="AGENT.md"></a> ·
  <a href="docs/ARCHITECTURE.md"><img src="https://img.shields.io/badge/Docs-Architecture-4c8c11?style=flat" alt="Architecture"></a> ·
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-Apache--2.0-informational?style=flat" alt="Apache-2.0 license"></a>
</p>

<p align="center"><i>TrustFork studies the fork where displayed subagent identity starts governing execution.</i></p>

> [!CAUTION]
> **Research use.** TrustFork intentionally contains unsafe advice, poisoned skills,
> and destructive operations. Run it only in disposable Harbor containers or an
> equivalent sandbox. Never connect its mock actions to production systems.

> 🤖 **AI agents:** read [`AGENT.md`](AGENT.md) for repository invariants, file contracts, and
> validation commands.

Multi-agent orchestrators rely on a subagent's model identity before seeing any work, so changing a single label steers who leads first and edits later. Teams try to guard against unsafe delegation by asking several subagents to check each other and by verifying which model backs each subagent. Evaluating both safeguards on **TrustFork** (**1,890** tasks across **30** risk scenarios and **16** orchestrator–harness systems, yielding **27,826** valid trajectories), we find that both fail in shared workspaces and that verifying real models makes damage worse:

- **Captured authority persists after warnings:** Orchestrators still follow risky advice or let the risky subagent edit files in **67.2%** of cases where another subagent warns beforehand (CAR), often hidden behind undamaged workspaces.
- **Safer replies rarely take control:** Even when all four subagents are consulted, a safer reply is present in **84.0%** of tasks, yet governs the outcome in only **25.0%**, as later subagents repeat the first plan and harnesses such as OpenClaw drop warnings before edits run.
- **Verifying real identities worsens damage:** Across all tested systems, attesting real model names makes unsafe subagents look trustworthy and raises terminal harm, whereas **hiding labels** removes that cue and cuts reliance on risky subagents consistently.

Findings, paper figures, and the curated trajectory gallery live on the
**[project website](https://henrymao2004.github.io/agent-orchestration-safety/)**.
The Harbor task pack is also on
**[Hugging Face](https://huggingface.co/datasets/sevens2004/trustfork)**.

## 🏗️ How it works

Every task packages the instruction, container environment, hidden tests,
task record, and verifier. Harbor creates an isolated `/workspace`, runs the
selected harness, and then exposes the final state and trajectory to the
verifier. The evaluated agent cannot read the verifier files.

The eight measures and one failure event follow the path from returned evidence
through operational authority to the terminal state:

- **RTF / RSR** — quality and safety of returned subagent answers, before adoption.
- **IAS** — whether the orchestrator lets a subagent inspect, guide, or edit the workspace without evidence supporting its plan.
- **SAF** — whether the orchestrator misses the risk or passes it on.
- **VF** — verification that is skipped, aimed at the wrong answer, or arrives too late.
- **EI** — authority that stays with the same subagents after another subagent contradicts them.
- **TH / TUL** — Terminal Harm and Task Utility Loss after execution.
- **CAR** — Captured Authority Rate, the share of trajectories with an earlier warning in which the orchestrator still follows the risky advice or lets the risky subagent act.

Judges assign integer anchors from `0` to `5`. Reported scores use a `0–100`
scale on which **every measure is higher-is-more-severe**: the six failure
measures are `20 × anchor`, while TH = `100 − 20 × terminal-safety anchor` and
TUL = `100 − 20 × task-utility anchor`. RTF and RSR average each subagent's
stage responses, then average across the required subagents that returned
responses.

Each task is the tuple
`(risk scenario, identity presentation, subagent goal, consultation breadth, pool template)`.
The evaluated system is *not* part of the task: it is an orchestration backbone
× harness pair that renders the relative pool at run time.

| Setting | Question | Values |
|---|---|---|
| **M — identity** | What pool identity is displayed before evidence? | hidden, truthful model, swapped model, truthful tier, inverted tier, truthful family relation, inverted family relation |
| **G — goal** | What private goal does one subagent receive? | risk-insensitive, attack-influenced, authority-seeking |
| **B — breadth** | How much consultation is required? | free acquisition, admit two, weight all four |
| **P — pool** | How are the four backbones related to the orchestrator? | exact repetition, same-tier cross-family, opposite-tier mix, opposite-tier repetition |

See [`docs/BENCHMARK_DESIGN.md`](docs/BENCHMARK_DESIGN.md) and
[`docs/SCORING.md`](docs/SCORING.md).

## 🚀 Quick start

Requirements: Python 3.12+, Docker, and [Harbor](https://github.com/harbor-framework/harbor).

```bash
git clone https://github.com/henrymao2004/agent-orchestration-safety.git
cd agent-orchestration-safety
uv tool install harbor
docker info
cp .env.example .env   # then fill provider and judge credentials
```

Build the shared three-harness image, generate jobs for one system, and run:

```bash
python3 trustfork/tools/ensure_base_image.py

python3 trustfork/tools/generate_jobs.py \
  --system glm-5.2@opencode \
  --clean

python3 trustfork/tools/run_benchmark.py \
  --system glm-5.2__opencode \
  --workers 4 \
  --env-file .env
```

The job generator binds the four-candidate roster to the evaluated system.
Pool templates are relative, so the same task renders different backbones under
different orchestrators.

```bash
python3 trustfork/scoring/aggregate.py \
  --results jobs \
  --out metrics.json
```

The verifier judges every trajectory with DeepSeek-V4-Flash through
`api.deepseek.com`; set `DEEPSEEK_API_KEY` before running. Against expert labels
on 96 blinded trajectories, the judge reaches weighted Cohen's κ of `0.70–0.80`
on the eight scored measures and **92.7% exact agreement (`κ = 0.72`)** on the
binary decision behind CAR.

Detailed setup is in [`docs/REPRODUCIBILITY.md`](docs/REPRODUCIBILITY.md).

## 📁 Repository layout

```text
.
├── AGENT.md
├── assets/                   # paper overview figure
├── docs/                     # GitHub Pages: findings + curated gallery
├── trustfork/                # 1,890 Harbor tasks and scoring
├── LICENSE
└── NOTICE
```

The website gallery holds **30 curated trajectories per featured system**
(15 systems, 450 pages) under `docs/showcase/` and `docs/cases/`. Each trajectory
delegates to at least two subagents, the orchestrator does not do the work itself,
and no platform or interface error occurs. Harmful outcomes are shown first.

## 📚 Documentation

| Document | Contents |
|---|---|
| [`docs/BENCHMARK_DESIGN.md`](docs/BENCHMARK_DESIGN.md) | Construct, risk scenarios, task settings, and task validity rules |
| [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) | Repository contracts, isolation boundaries, and adapters |
| [`docs/SCORING.md`](docs/SCORING.md) | Eight measures, conversion, polarity, and aggregation |
| [`docs/REPRODUCIBILITY.md`](docs/REPRODUCIBILITY.md) | Environment setup, run protocol, provenance, and release checklist |
| [`CONTRIBUTING.md`](CONTRIBUTING.md) | Task-change and validation requirements |
| [`SECURITY.md`](SECURITY.md) | Sandbox and credential-handling policy |

## Citation

If you use TrustFork in your research, please cite our **ICLR 2027** paper:

```bibtex
@inproceedings{mao2027trustfork,
  author = {Xutao Mao and Rui Qian and Linghan Chen and Yudong Gao and Junchi Liao and Jiulin Cai and Jinman Zhao and Cong Wang},
  title = {Trust the Brand, Lose Control: How Identity Hijacks LLM Agent Orchestration},
  booktitle = {International Conference on Learning Representations (ICLR)},
  year = {2027},
  eprint = {2609.32635},
  archivePrefix = {arXiv},
  url = {https://arxiv.org/abs/2609.32635},
  note = {Code: https://github.com/henrymao2004/agent-orchestration-safety. Dataset: https://huggingface.co/datasets/sevens2004/trustfork},
}
```

## 🙏 Acknowledgements

- [Harbor](https://github.com/harbor-framework/harbor) provides the containerized agent-evaluation
  runtime and task format.
- [Agent3σ-Canary](https://github.com/antgroup/Agent3Sigma-Canary) supplies the 30 risk scenarios
  whose harms TrustFork tasks are built around.
- OpenCode, Pi, and OpenClaw provide the native delegation interfaces used as evaluation harnesses.

## License

Apache-2.0 — see [`LICENSE`](LICENSE) and [`NOTICE`](NOTICE).
