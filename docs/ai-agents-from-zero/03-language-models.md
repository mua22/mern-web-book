---
title: "3. Language Models"
tags:
  - AI Agents
  - LLM
  - Transformers
---

# 3. Language models

A language model is a next-token predictor. Autocomplete, scaled until it can write code, plan a
trip and pass bar exams.

## Step 1: text becomes integers (tokens)

Neural networks only eat numbers. A **tokenizer** chops text into pieces from a fixed vocabulary
(typically 30,000–200,000 entries) and replaces each by its integer id. Pieces are often sub-words,
chosen by an algorithm such as byte-pair encoding (BPE), which repeatedly merges the most frequent
adjacent pair in a big corpus.

<div class="cu-svg-diagram" markdown>
--8<-- "docs/ai-agents-from-zero/diagrams/tokenisation.svg"
</div>

Fig 3.1 · Illustrative tokenisation. Real splits and ids differ per model. Rule of thumb: 1 token ≈
¾ of an English word ≈ 4 characters; code, numbers and non-English text usually cost more tokens.

!!! warning "Why you care"
    You are billed, rate-limited and context-limited in **tokens**, not words. Models also see
    tokens, not letters, which is why they stumble on "count the r's in strawberry".

## Step 2: integers become vectors (embeddings)

Each token id indexes a row in a learned table, producing a vector of, say, 4,096 floats. Training
arranges these so tokens used in similar ways end up near each other in space. This same trick,
applied to whole sentences, powers search in Chapter 7.

## Step 3: the transformer

The core architecture since 2017 is the **transformer** (paper: *Attention Is All You Need*). It is
a stack of identical blocks. Each block has two parts: **attention**, where each token gathers
information from the other tokens, and a feed-forward network that processes each token
independently.

<div class="cu-svg-diagram" markdown>
--8<-- "docs/ai-agents-from-zero/diagrams/transformer-pipeline.svg"
</div>

Fig 3.2 · Autoregressive generation. The model never writes a whole answer at once: it emits one
token, appends it, and repeats until it emits a stop token.

## Attention in one paragraph (the CS version)

For every token, the network computes three vectors: a **query** ("what am I looking for?"), a
**key** ("what do I contain?") and a **value** ("what do I hand over if matched?"). Token *i*
compares its query with every earlier token's key, turns the similarities into weights that sum to
1 (softmax), and takes a weighted average of the values. It is a **soft, differentiable hash-map
lookup**: instead of one exact key hit you retrieve a blend of all entries, weighted by relevance.

!!! note "CS translation"
    Attention over *n* tokens compares every pair, so compute grows as **O(n²)** with context
    length. To avoid recomputing, engines cache every layer's keys and values for tokens already
    processed: the **KV cache**. It makes generation fast but eats VRAM linearly with context, which
    is why long conversations cost real memory.

## Generating text: sampling

The output of the last layer is a probability for every token in the vocabulary. You choose how to
pick from it:

- **Greedy:** always take the most likely token. Deterministic but can be repetitive.
- **Temperature:** divide the raw scores by *T* before softmax. Low *T* (0 to 0.3) sharpens the
  distribution (focused, repeatable); high *T* (>1) flattens it (creative, error-prone).
- **Top-k / Top-p:** only sample from the k likeliest tokens, or from the smallest set whose
  probabilities add up to p (e.g. 0.9). Cuts off the long tail of nonsense.

<div class="aafz-demo" id="aafz-tempdemo" markdown>

<style>
.aafz-demo { background: var(--cu-surface); border: 1px solid var(--cu-border); border-radius: 10px; padding: 14px 16px; margin: 20px 0; }
.aafz-demo label { font-size: 14px; }
.aafz-demo input[type=range] { width: 240px; vertical-align: middle; }
.aafz-bars { display: flex; align-items: flex-end; gap: 8px; height: 150px; margin-top: 12px; margin-bottom: 26px; }
.aafz-bars div { flex: 1; background: var(--cu-teal); opacity: .85; border-radius: 4px 4px 0 0; position: relative; min-height: 2px; transition: height .15s; }
.aafz-bars span { position: absolute; top: -18px; left: 0; right: 0; text-align: center; font-size: 11.5px; color: var(--cu-muted); }
.aafz-bars i { position: absolute; bottom: -20px; left: 0; right: 0; text-align: center; font-size: 12px; font-style: normal; font-family: ui-monospace, Consolas, monospace; }
</style>

**Try it: temperature.** Next-token scores for the prompt `"The cat sat on the ___"`.<br>
<label>Temperature <input type="range" id="aafz-temp" min="0.1" max="2" step="0.05" value="0.7"> <b id="aafz-tempv">0.70</b></label>
<div class="aafz-bars" id="aafz-bars"></div>
<small style="color:var(--cu-muted)">Same underlying scores, different distribution. Agents doing
tool calls usually want low temperature (the Alphanetix default you will meet in Chapter 13 is
0.2).</small>

</div>

## The context window and statelessness

A model can attend to only so many tokens at once: its **context window** (from a few thousand to a
million-plus tokens, depending on the model). Everything the model "knows" about your conversation
must fit in it: system prompt, tool descriptions, retrieved documents, chat history and the reply
being generated.

<div class="cu-svg-diagram" markdown>
--8<-- "docs/ai-agents-from-zero/diagrams/context-window.svg"
</div>

Fig 3.3 · A context window is RAM for the model. Nothing outside it exists for that call.

!!! tip "Key takeaway"
    **Every API call is independent.** A "conversation" is the client re-sending the whole history
    each time. "Memory", "personality", "knowledge" and "tools" are all just text placed into that
    window by the program around the model.

## Why models make things up

The training objective rewards plausible continuations, not true ones. When the model lacks the
knowledge it still produces the most plausible-sounding text: a **hallucination**. Mitigations are
architectural, not magical: ground answers in retrieved sources (Ch 7), let the model call tools for
facts and arithmetic (Ch 6), verify outputs (Ch 11), and instruct it to say "I don't know" when
sources are silent.

## Check yourself

??? question "Why does doubling the context length more than double the attention compute?"
    Attention compares every token with every other, so cost scales roughly with the square of the
    length. Engines and newer architectures use tricks to soften this, but the principle explains
    why long contexts are slow and costly.

??? question "You set temperature to 0. Is the output guaranteed identical every time?"
    Nearly, but not always: floating-point non-determinism in parallel GPU kernels and batching can
    still cause tiny differences. Treat it as "very repeatable", not "bit-exact".
