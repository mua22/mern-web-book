---
title: "6. From Model to Agent"
tags:
  - AI Agents
  - Agent Loop
  - Tool Calling
---

# 6. From model to agent

An agent is what you get when you let a model act, look at what happened, and decide the next step.

## Definition

There is no single standard definition. A useful working one, close to how Anthropic distinguishes
them: a **workflow** is a system where LLM calls and tools are orchestrated by *predefined code
paths*; an **agent** is a system where the LLM *dynamically directs its own process and tool usage*,
deciding what to do next based on what it observes. The more the model decides, the more "agentic"
the system is.

<div class="cu-svg-diagram" markdown>
--8<-- "docs/ai-agents-from-zero/diagrams/autonomy-spectrum.svg"
</div>

Fig 6.1 · Autonomy is a dial, not a switch. Use the lowest setting that solves the problem.

## The agent loop

<div class="cu-svg-diagram" markdown>
--8<-- "docs/ai-agents-from-zero/diagrams/agent-loop-core.svg"
</div>

Fig 6.2 · Observe, think, act, observe. The model only ever *requests* an action; your code decides
whether and how to perform it.

## How tool calling really works

The model cannot run anything. You describe each tool to it with a **JSON Schema** (name, purpose,
parameters). Through instruction tuning the model learned that, when appropriate, instead of prose
it should emit a structured object naming a tool and its arguments. Your program parses that, runs
the real function, and sends the result back as a new message. Here is the message transcript for
one task:

```json
// 1. You send
{ "model": "...", "messages": [
    {"role":"system","content":"You are a support agent. Use tools; never guess order data."},
    {"role":"user","content":"Where is order 4417?"} ],
  "tools": [{ "type":"function", "function": {
      "name":"get_order", "description":"Fetch an order by id",
      "parameters": {"type":"object","properties":{"order_id":{"type":"string"}},"required":["order_id"]} }}] }

// 2. Model replies with a REQUEST, not an answer
{ "role":"assistant", "content":null,
  "tool_calls":[{"id":"call_1","type":"function",
      "function":{"name":"get_order","arguments":"{\"order_id\":\"4417\"}"}}] }

// 3. YOUR code runs get_order("4417") and appends the result
{ "role":"tool", "tool_call_id":"call_1", "content":"{\"status\":\"shipped\",\"eta\":\"Dec 5\"}" }

// 4. You call the model again with the whole history; now it answers
{ "role":"assistant", "content":"Order 4417 shipped and should arrive on December 5." }
```

<div class="cu-svg-diagram" markdown>
--8<-- "docs/ai-agents-from-zero/diagrams/tool-calling-sequence.svg"
</div>

Fig 6.3 · Two model calls for one tool use. The runtime sits in the middle and is the only component
that touches real systems.

!!! note "CS translation"
    Tool calling is a **remote procedure call where the caller is a probabilistic parser**. The
    model generates the call as text constrained to a schema; you should treat that text exactly
    like untrusted user input: validate types, authorise the action, rate-limit, and make
    side-effecting calls idempotent.

## Reasoning patterns

- **Chain-of-thought:** letting the model write intermediate reasoning before the answer improves
  accuracy on multi-step problems. Reasoning models do this internally.
- **ReAct (Reason + Act):** interleave a short thought, an action (tool call), and the observation,
  repeated. The classic agent pattern and what the loop above implements.
- **Plan-then-execute:** write a full plan first, then execute step by step, re-planning on failure.
- **Reflection / self-critique:** after producing a result, a second pass (same or different model)
  checks it and fixes errors.

## Why agents fail (and the maths of it)

Errors compound. If each step is 95% reliable, a ten-step task succeeds only about `0.95¹⁰ ≈ 60%`
of the time; at 90% per step it is about 35%. Typical failure modes:

- **Wrong tool or wrong arguments** (hallucinated ids, malformed JSON).
- **Infinite or wasteful loops** (retrying the same failing call).
- **Context rot**: long histories dilute the instructions and the model drifts.
- **Over-eager action**: doing more than was asked, including destructive things.
- **Silent confidence**: reporting success when a tool actually failed.

Countermeasures: fewer, clearer tools; precise tool descriptions; schema validation with error
messages fed back to the model; step and budget limits; human confirmation for risky actions;
evaluation on full trajectories (Chapters 9 and 11).

!!! tip "Key takeaway"
    Start from the simplest thing: one prompt. Add retrieval if it needs facts. Add one tool if it
    needs to act. Make it a loop only if the number of steps cannot be known in advance. Each step
    up adds cost, latency and risk.

## Check yourself

??? question "Who executes the tool: the model or your program?"
    Your program. The model only emits a structured request. This is the security boundary the rest
    of the book relies on.

??? question "A task needs 8 steps at 92% reliability each. Roughly what success rate should you expect without any retries or checks?"
    0.92⁸ ≈ 51%. This is why validation, retries and verification steps matter.
