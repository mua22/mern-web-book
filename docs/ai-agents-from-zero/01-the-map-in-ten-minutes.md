---
title: "1. The Map in Ten Minutes"
tags:
  - AI Agents
  - LLM
---

# 1. The map in ten minutes

Before the details, the shape of the whole field, so every later term has a place to land.

## The one-sentence versions

**Model**
: A giant file of numbers (*weights*) plus a fixed algorithm that turns an input into an output. It
was produced by an optimisation process called *training*, not written by hand.

**LLM (large language model)**
: A model whose job is to predict the next piece of text (a *token*). Everything impressive about
chatbots is built on that one trick.

**Inference**
: Using a trained model: you send input, it computes output. Weights do not change. This is the
"runtime" half of the lifecycle.

**Ollama**
: A program that downloads open models and serves them on your own machine through an HTTP API.
Think "Docker for models".

**Agent**
: A program that puts an LLM *in a loop*, lets it call tools (APIs, databases, code) and feeds the
results back until a goal is met.

**RAG**
: Retrieval-augmented generation: look up relevant documents first, paste them into the prompt, then
let the model answer from them.

## The stack, bottom to top

<div class="cu-svg-diagram" markdown>
--8<-- "docs/ai-agents-from-zero/diagrams/agent-stack.svg"
</div>

Fig 1.1 · Six layers. Most of this book lives in the green layers; the blue layers are "how do I get
a model to answer a request".

!!! note "CS translation"
    The model is a **pure function** `f(tokens) → probability distribution over the next token`. It
    has no state and no side effects. An **agent** is an ordinary program that calls `f` in a loop,
    owns all the state, and performs all the side effects. If you remember only one thing: *the
    intelligence is in f, the autonomy is in the loop.*

## The same request, three ways

| | Plain program | Chat with an LLM | Agent |
|---|---|---|---|
| Who decides the steps? | The programmer, at write time | Nobody; one reply | The model, at run time |
| Can it touch the world? | Yes, whatever you coded | No, only produces text | Yes, through tools you grant |
| Handles novel input? | Only if you anticipated it | Yes, but may make things up | Yes, and can check its work |
| Predictable? | Deterministic | Mostly, within the text | Least predictable; needs guardrails |
| Example | Refund script | "Explain our refund policy" | "Refund order 4417 if the policy allows it" |

## Check yourself

??? question "Why can't a bare model "remember" yesterday's conversation?"
    Because it is a stateless function. Memory is a feature of the program around it, which
    re-sends earlier text each call or looks it up from a store.

??? question "Where does Ollama sit in the stack and what does it replace if you use a cloud API instead?"
    It is the inference engine plus model manager on your own hardware. A cloud API replaces it
    with someone else's servers behind the same kind of HTTP interface.
