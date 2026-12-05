---
title: "12. Production Engineering"
tags:
  - AI Agents
  - Production
  - Observability
---

# 12. Production engineering

Getting an agent to work in a demo is easy. Keeping it fast, affordable, observable and correct for
thousands of users is ordinary distributed-systems work with a few new twists.

## Cost model

```text
cost per task ≈ Σ over model calls [ input_tokens × price_in + output_tokens × price_out ]
input_tokens  ≈ system prompt + tool schemas + retrieved text + full history  (re-sent every call!)
```

Because the history is re-sent at every step, a 10-step agent loop re-reads early context ten
times. Costs grow quadratically with loop length unless you trim, summarise or use **prompt
caching** (providers discount the unchanged prefix of the prompt). Biggest levers, in order: use a
smaller model where possible (route easy cases), shorten prompts and tool schemas, retrieve fewer
and better chunks, cache, cap steps.

## Latency

- Total = Σ(prefill + decode) per model call + tool latency. Multi-step agents are seconds to
  minutes, not milliseconds.
- **Stream** tokens to the user; show tool progress ("looking up your order…").
- Run independent tool calls **in parallel**; use a fast small model for routing and
  classification.
- Voice needs sub-second turn-taking: keep prompts short, use fast models and streaming speech.

## Reliability engineering

| Concern | Technique |
|---|---|
| Provider outage or refusal | Fallback model (a second provider:model tried on error) |
| Slow or hung tools | Timeouts, circuit breakers, return structured errors the model can reason about |
| Duplicate side effects on retry | Idempotency keys on every mutating tool |
| Malformed model output | Schema validation, feed the validation error back, bounded retries |
| Runaway loops | Max steps, max tokens, wall-clock timeout, per-user budget |
| Long-running tasks | Queue them, persist state between steps, resume after crash |
| Model upgrades change behaviour | Pin model versions; run evals before switching |

## Observability

Treat each conversation as a **trace**: a tree of model calls and tool calls with inputs, outputs,
token counts, latency, cost and errors. Tools such as OpenTelemetry-based GenAI tracing, Langfuse,
LangSmith or your existing APM can store them. You will use traces to debug ("why did it call the
wrong tool?"), to build evals, to audit, and to compute cost per task and per customer.

## Operating checklist

- Versioned prompts, tool schemas and model ids in source control.
- Eval suite in CI; canary or shadow-mode rollout for changes.
- Dashboards: success rate, escalation rate, cost/task, p95 latency, tool error rate, guardrail
  triggers.
- Rate limits and quotas per user and per API key; alerts on spikes.
- Retention and deletion policy for transcripts and embeddings.
- A kill switch to disable the agent or any single tool instantly.
- A human fallback path that actually works.

## Check yourself

??? question "An agent loop gets 3x more expensive when you add three more steps. Why might it be worse than linear?"
    Each step re-sends the growing history, so tokens processed grow roughly quadratically with the
    number of steps unless caching or summarisation is used.

??? question "Why do mutating tools need idempotency keys in an agent system?"
    Retries, timeouts and model re-asks are routine; without idempotency you may refund or email
    twice.
