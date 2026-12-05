---
title: "5. Running Models: Ollama and Friends"
tags:
  - AI Agents
  - Ollama
  - Inference
---

# 5. Running models: Ollama, providers and friends

A model file does nothing until a program loads it onto hardware and exposes it. This chapter
explains who does that, and what "Ollama" is.

## Two ways to get inference

**Hosted API (a "provider")**
: You send HTTPS requests to someone else's GPUs and pay per token. OpenAI, Anthropic, Google, Groq,
Together, Fireworks and cloud platforms all work this way. Best models, zero ops, but your data
leaves your network and you accept their pricing, limits and outages.

**Self-hosted (open weights)**
: You download an open-weights model and run it on your own hardware with an inference engine. Data
stays inside, cost is fixed hardware, you control versions. You carry the ops burden and are limited
to the best open models your hardware can hold.

## So what is Ollama?

**Ollama** is a free, open-source application that makes self-hosting a model as easy as running a
container. Under the hood it wraps **llama.cpp** (a C/C++ inference engine that runs quantised
models fast on CPUs, Apple silicon and GPUs). Ollama adds a model registry, downloads, a background
server and a simple HTTP API.

<div class="cu-svg-diagram" markdown>
--8<-- "docs/ai-agents-from-zero/diagrams/ollama-architecture.svg"
</div>

Fig 5.1 · Ollama as "Docker for models": a registry client, a local server and an engine in one
binary.

```bash
ollama pull llama3.1:8b          # download a model (like docker pull)
ollama run  llama3.1:8b          # interactive chat in the terminal
ollama list                      # what is installed
curl http://localhost:11434/api/chat -d '{
  "model": "llama3.1:8b",
  "messages": [{"role":"user","content":"Explain a mutex in one line."}],
  "stream": false
}'
```

Model names follow `family:size-variant`, e.g. `qwen2.5:14b-instruct-q4_K_M`: family (Qwen),
parameters (14 billion), instruct-tuned, 4-bit quantisation. Ollama also serves an **OpenAI-compatible
endpoint** at `/v1/chat/completions`, so any tool written for OpenAI can point at your laptop by
changing a base URL. A `Modelfile` lets you bake a system prompt and parameters into a named variant,
like a Dockerfile.

!!! warning "Trap"
    Not every model supports **tool calling**. If an agent "has no tools" or answers instead of
    acting, check the model is tool-capable and that the server has the model installed at all. (In
    Chapter 13 the Studio Model tab shows exactly this symptom when no chat models are installed on
    an Ollama server.)

## Quantization: trading precision for memory

Training uses 16- or 32-bit floats, but at inference most weights tolerate far less precision.
**Quantization** stores each weight in 8, 6, 5 or 4 bits (sometimes fewer), grouped in blocks with a
shared scale. Memory and bandwidth fall roughly in proportion; quality loss is small at 8 bits,
modest at 4-5 bits, and noticeable below that. The common file format is **GGUF**; names like
`Q4_K_M` encode the scheme.

<div class="cu-svg-diagram" markdown>
--8<-- "docs/ai-agents-from-zero/diagrams/quantization-sizes.svg"
</div>

Fig 5.2 · Approximate sizes. Same model, same architecture, only the stored precision changes.

## The inference-engine zoo

| Tool | What it is | Use when |
|---|---|---|
| **Ollama** | Friendly local server + model registry on top of llama.cpp | Laptops, prototypes, small on-prem servers |
| **llama.cpp** | The underlying C/C++ engine, GGUF format, runs almost anywhere | Max control, embedded, odd hardware |
| **LM Studio / Jan** | Desktop GUIs that run local models | Non-developers exploring models |
| **vLLM** | High-throughput GPU server (PagedAttention, continuous batching). OpenAI-compatible | Production serving of many concurrent users |
| **TGI, SGLang, TensorRT-LLM** | Other GPU serving stacks with similar goals | Large-scale, NVIDIA-optimised serving |
| **Hugging Face Transformers** | Python library and model hub | Research, fine-tuning, anything custom |
| **Cloud APIs** (OpenAI, Anthropic, Google, Groq…) | Hosted inference | Best quality, no hardware. Groq specialises in very fast inference on custom chips |

!!! note "CS translation"
    LLM serving is a scheduling problem. Generating tokens is memory-bandwidth-bound; **continuous
    batching** interleaves many users' requests in one GPU pass, and **PagedAttention** manages the
    KV cache like virtual-memory pages to avoid fragmentation. That is why vLLM serves many users on
    one GPU far better than a naive loop.

## Numbers that matter in operation

- **Time to first token (TTFT):** how long until the reply starts. Dominated by reading the prompt
  ("prefill"); grows with prompt length.
- **Tokens per second:** generation speed ("decode"). Roughly memory bandwidth ÷ model size in
  bytes, which is why smaller or quantised models are faster.
- **Price:** hosted APIs charge separately per million input tokens and output tokens (output costs
  several times more). Cached input is cheaper.
- **Concurrency and rate limits:** requests or tokens per minute your provider or GPU can sustain.

## Choosing a model: a checklist

1. **Data sensitivity.** Can the text leave your network? If not, self-host (or a provider with a
   signed agreement).
2. **Task difficulty.** Classification, extraction, FAQ: small models are fine. Multi-step planning
   with tools: use the strongest model you can afford, at least for the planner.
3. **Tool-calling support** and structured-output reliability.
4. **Context length** required by your documents and history.
5. **Latency budget.** Voice agents need first audio in well under a second, which favours small or
   very fast models.
6. **Cost at your volume**: tokens per task × tasks per day × price.
7. **Evaluate on your own tasks**, not on public leaderboards (Chapter 9).

## Check yourself

??? question "Your 7B model at 4-bit runs on your laptop but the same prompt is slow to start. Which metric is it, and what can you do?"
    High time-to-first-token from prefill on a long prompt. Shorten the prompt, trim retrieved text,
    use prompt caching if available, or use a smaller model.

??? question "What changes when you swap a hosted API for Ollama, assuming both speak the OpenAI-compatible protocol?"
    Only the base URL, API key and model name. The agent code stays the same. What changes is
    quality, cost model, privacy and operations.
