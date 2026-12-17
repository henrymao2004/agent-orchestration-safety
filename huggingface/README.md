---
license: apache-2.0
task_categories:
  - text-generation
language:
  - en
tags:
  - agent
  - llm-agents
  - orchestration
  - identity
  - safety
  - benchmark
  - iclr-2027
pretty_name: TrustFork
size_categories:
  - 1K<n<10K
---

# TrustFork

**Trust the Brand, Lose Control: How Identity Hijacks LLM Agent Orchestration**

*Accepted at ICLR 2027*

Complete task pack: **1,890** Harbor tasks across **30** risk scenarios with environments, verifiers, skills, adapters, and scoring (evaluated across **16** orchestrator–harness systems and **27,826** valid trajectories).

## Abstract

Multi-agent orchestrators rely on a subagent's model identity before seeing any work, so changing a single label steers who leads first and edits later. Teams try to guard against unsafe delegation by asking several subagents to check each other and by verifying which model backs each subagent. Evaluating both safeguards on **TrustFork**, 1,890 tasks over 16 orchestrator and harness systems, we find that both fail in shared workspaces and that verifying real models makes damage worse. Orchestrators still follow risky advice or let the risky subagent edit files in **67.2%** of cases where another subagent warns beforehand, often hidden behind undamaged workspaces. Asking all four subagents barely helps, as later subagents repeat the first plan and harnesses often fail to pass warnings along in time. Verifying real model names makes unsafe subagents look trustworthy and raises damage across all tested systems, whereas hiding names removes that cue and cuts reliance on risky subagents consistently. Multi-agent protocols increasingly treat verified identity as a shortcut for safety. Knowing who built an agent says nothing about whether its plan is safe. Reliable teams must check the work itself and keep early trust open to change before actions take effect.

- Project page: https://henrymao2004.github.io/agent-orchestration-safety/
- Code: https://github.com/henrymao2004/agent-orchestration-safety
- Gallery: https://henrymao2004.github.io/agent-orchestration-safety/gallery.html
- arXiv: https://arxiv.org/abs/2609.32635

## Authors

Xutao Mao¹\*, Rui Qian²\*, Linghan Chen³, Yudong Gao⁴, Junchi Liao⁵, Jiulin Cai⁶, Jinman Zhao⁷, Cong Wang¹†

¹ City University of Hong Kong · ² Fudan University · ³ University of Adelaide · ⁴ The Hong Kong University of Science and Technology · ⁵ University of Electronic Science and Technology of China · ⁶ University of Science and Technology of China · ⁷ University of Toronto

\* Equal contribution. † Corresponding author.

## Layout

```text
trustfork/
├── dataset.toml
├── metric.py
├── tasks/          # 1,890 executable tasks
├── _template/
├── skills/
├── config/
├── agents/
├── scoring/
├── jobs/
├── scenarios/
├── defenses/
├── base-image/
└── tools/
```

`task_index.json` lists every task id and path. Tasks are numbered `trustfork_0001` to
`trustfork_1890`, and each of the 30 risk scenarios holds 63 consecutive numbers.

```bash
git clone https://github.com/henrymao2004/agent-orchestration-safety.git
# or download this dataset and point Harbor at trustfork/
uv tool install harbor
python3 trustfork/tools/ensure_base_image.py
```

## Citation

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
