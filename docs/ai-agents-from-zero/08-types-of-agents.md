---
title: "8. Types of Agents"
tags:
  - AI Agents
  - Agent Design
---

# 8. Types of agents

"Agent" predates LLMs by decades. We look at the classical taxonomy first, then the patterns used
today, then agents by job.

## Part A: classical agent types (Russell & Norvig)

In the textbook *Artificial Intelligence: A Modern Approach*, an agent perceives an environment
through sensors and acts on it through actuators. Five designs, in increasing sophistication:

<div class="cu-svg-diagram" markdown>
--8<-- "docs/ai-agents-from-zero/diagrams/classical-agent-types.svg"
</div>

Fig 8.1 · The classical ladder. Useful vocabulary when reading older papers and when explaining
design choices.

A sixth idea from this tradition: **hierarchical agents** split a big goal into sub-goals handled by
lower-level agents, the ancestor of today's orchestrator/worker designs.

## Part B: building-block patterns for LLM systems

These patterns, popularised in Anthropic's essay *Building effective agents*, are the vocabulary
for designing modern systems. The first five are workflows (code-defined paths); the last is the
true agent.

<div class="cu-svg-diagram" markdown>
--8<-- "docs/ai-agents-from-zero/diagrams/llm-agent-patterns.svg"
</div>

Fig 8.2 · A pattern catalogue. Real systems nest these: a router in front of a supervisor whose
workers are ReAct agents.

## Part C: agents by job

| Type | What it does | Typical tools | Main risk |
|---|---|---|---|
| **Knowledge / docs assistant** | Answers questions from a corpus, with citations | Search / RAG | Hallucinating beyond sources |
| **Customer support agent** | Answers, looks up orders, escalates | CRM, order API, ticketing, handoff | Wrong action, data leaks |
| **Voice agent** | Same, but over a phone call in real time | Speech-to-text, text-to-speech, telephony, tools | Latency, interruptions, consent/recording laws |
| **Workflow / ops agent** | Triggers business processes by chat | Workflow engine, internal APIs | Unintended side effects |
| **Coding agent** | Reads a repo, edits files, runs tests | Shell, file edit, git, test runner | Destructive commands, secret exposure |
| **Research agent** | Searches, reads, synthesises a report | Web search, browser, notes | Poor sources, hidden bias, injection |
| **Computer-use / browser agent** | Operates a GUI by looking at screenshots and clicking | Screenshot, mouse, keyboard | Slow, brittle, high-impact mistakes |
| **Autonomous multi-agent team** | Long-running goals with planning and delegation | All of the above + shared memory | Cost, compounding errors, accountability |

## Choosing a type

1. Can you write down the steps? Then build a **workflow**; use the model only inside steps.
2. Does it only need facts? A **RAG assistant** with no tools is simplest and safest.
3. Does it need to act, with unknown step count? A **tool-using agent**, with budgets and
   confirmations.
4. Is the toolset or context too big for one agent? Split into **specialists** behind a router or
   supervisor.
5. Is a mistake costly? Keep a human in the loop at the irreversible step.

## Check yourself

??? question "Classify: a thermostat, a chess engine doing look-ahead search, a spam filter that retrains weekly."
    Simple reflex; goal-based (or utility-based if it scores positions); learning agent.

??? question "Your support bot sends every message to a billing, shipping or account specialist. Which pattern?"
    Routing (with specialists that might themselves be agents), possibly implemented as a handoff.
