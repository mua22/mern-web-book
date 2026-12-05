---
title: "9. Training and Improving Agents"
tags:
  - AI Agents
  - Evaluation
  - Fine-Tuning
---

# 9. Training and improving agents

"How do I train my agent?" is usually the wrong question. You mostly *configure* an agent and only
sometimes train its model. Here is the ladder, cheapest rung first.

<div class="cu-svg-diagram" markdown>
--8<-- "docs/ai-agents-from-zero/diagrams/improvement-ladder.svg"
</div>

Fig 9.1 · The improvement ladder. Most production wins come from rungs 1 to 4.

## Rungs 1 to 3: prompt, examples, tools

A good **system prompt** states: who the agent is and for whom; what success looks like; hard rules
("never reveal other customers' data", "confirm before refunding"); how to use tools and when not
to; tone; what to do when unsure (escalate); and the output format. Keep it short, specific and
testable; every sentence should change behaviour you can observe. **Tool descriptions are prompts
too**: a vague tool name or description causes wrong calls more often than a weak model does.

```text
You are Mia, the support assistant for Acme Shop.
GOAL  Resolve order questions in as few steps as possible.
RULES • Use get_order before stating any order fact. Never guess.
      • Refunds over $100 require the user to confirm in chat first.
      • If the policy documents do not cover it, say so and offer a human.
STYLE Two short paragraphs max. Plain language. No emojis.
```

## Rung 5: fine-tuning for agents

Consider fine-tuning when you need a *small, cheap, fast* model to behave like a bigger one on a
narrow task, when you need a very specific output format or domain jargon reliably, or when latency
or cost at scale dominates. Recipe: collect real transcripts, have experts correct them, convert to
chat-format JSONL, hold out an evaluation set, train a LoRA adapter, compare against the
prompt-only baseline, deploy the adapter. Data quality beats quantity: a few thousand excellent
examples often outperform a pile of noisy ones.

## Rung 6: reinforcement learning

Frontier labs train agentic behaviour with RL: the model attempts tasks in simulated environments (a
codebase with tests, a mock shop, a browser) and gets reward when the end state is correct. You need
a sandbox, a reliable automatic grader and a lot of compute. Most organisations should consume the
result (pick a model trained this way) rather than run it.

## Evaluation: the part everybody skips

You cannot improve what you do not measure, and LLM systems fail in ways unit tests do not catch.
Build an **eval set** early.

<div class="cu-svg-diagram" markdown>
--8<-- "docs/ai-agents-from-zero/diagrams/evaluation-loop.svg"
</div>

Fig 9.2 · The eval loop. It plays the role of the test suite and the regression suite.

- **Outcome checks:** did the order end up refunded? (best: deterministic, check the final state).
- **Trajectory checks:** were the right tools called, in a sensible order, without forbidden
  actions?
- **LLM-as-judge:** another model grades free-text quality against a rubric. Cheap and scalable but
  biased; calibrate it against human labels.
- **Reliability, not just accuracy:** run each task several times; an agent that succeeds 1 in 2
  attempts is not 50% good, it is unreliable. Track "passes all k tries".
- **Cost and latency** as first-class metrics.
- **Regression:** run on every prompt, model or tool change, like CI.

!!! note "CS translation"
    Evals are your **test suite for a non-deterministic function**. You assert statistical
    properties (pass rate ≥ 90% over 5 runs) rather than exact outputs, and you version prompts and
    tool schemas like code.

## Learning from production

Log every conversation with traces. Review failures weekly. Turn each into a new eval case and a
fix (prompt wording, new tool, new document, guardrail). Optionally collect thumbs-up and corrected
answers as future fine-tuning data. This feedback loop, not a one-off training run, is how real
agents get good.

## Check yourself

??? question "Your agent often calls the wrong tool. Which rung first?"
    Rung 3: rewrite tool names and descriptions, reduce overlapping tools, and add a rule in the
    prompt. Only then consider examples or fine-tuning.

??? question "Why run each eval task multiple times?"
    Because outputs are stochastic; one pass can be luck. You want the distribution: pass rate and
    worst case.
