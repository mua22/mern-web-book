---
title: "15. Glossary"
tags:
  - AI Agents
  - Glossary
---

# 15. Glossary

Terms in rough alphabetical order, each with its CS handle.

**Agent**
: An LLM in a loop with tools, memory and goals. A workflow with a model choosing the control flow.

**Alignment**
: Making a model's behaviour match human intent and values; mostly via stage 2 to 4 training.

**Attention**
: Mechanism letting each token weigh all others: soft key-value lookup. O(n²).

**Base model**
: Pretrained only; completes text, does not follow instructions.

**Batching (continuous)**
: Serving many requests in one GPU pass, joining and leaving per token.

**BPE**
: Byte-pair encoding: tokenizer algorithm merging frequent pairs.

**Chain-of-thought**
: Intermediate reasoning text before an answer; improves multi-step accuracy.

**Chunking**
: Splitting documents into retrievable pieces for RAG.

**Context window**
: Max tokens the model can consider in one call. The model's RAM.

**Distillation**
: Training a small model on a large model's outputs.

**Embedding**
: Vector representation where closeness means similarity of meaning.

**Eval**
: A test set plus graders for measuring a model or agent.

**Few-shot**
: Examples placed in the prompt to steer behaviour.

**Fine-tuning**
: Further training on your data; changes weights.

**Function calling / tool use**
: Model emits a structured request for a named function; your code runs it.

**Gradient descent**
: Iterative optimisation by following the slope of the loss.

**Guardrail**
: A check before or after the model (or around tools) that blocks or modifies unsafe behaviour.

**GGUF**
: File format for quantised weights used by llama.cpp and Ollama.

**Hallucination**
: Fluent output not supported by facts or sources.

**HNSW**
: Hierarchical navigable small-world graph: popular ANN index.

**Inference**
: Running a trained model on new input.

**Jailbreak**
: Input crafted to make a model ignore its safety training or rules.

**KV cache**
: Stored attention keys/values for processed tokens; speeds up decoding, uses memory.

**llama.cpp**
: C/C++ inference engine behind Ollama; runs quantised models on commodity hardware.

**LLM**
: Large language model; next-token predictor with billions of parameters.

**LoRA / QLoRA**
: Parameter-efficient fine-tuning with small low-rank adapters (on a 4-bit base for QLoRA).

**MCP**
: Model Context Protocol: standard for connecting AI apps to tools, data and prompts.

**MoE**
: Mixture of experts: only some sub-networks run per token.

**Ollama**
: Local model runner and registry with an HTTP API; Docker for models.

**OpenAI-compatible API**
: De-facto standard request format (`/v1/chat/completions`) many servers implement.

**Parameter**
: A learned weight. "7B" = seven billion of them.

**Prompt**
: All text sent to the model in one call.

**Prompt caching**
: Provider-side reuse of a repeated prompt prefix at lower cost and latency.

**Prompt injection**
: Untrusted text that hijacks the model's behaviour; the SQL injection of LLMs.

**Quantization**
: Storing weights with fewer bits to save memory.

**RAG**
: Retrieve relevant text, add to prompt, then generate.

**ReAct**
: Interleaving reasoning and actions in an agent loop.

**Reasoning model**
: Model trained to think at length before answering.

**RLHF / DPO**
: Preference-based tuning from human or AI rankings.

**Reranker**
: Model that rescores retrieved candidates for relevance.

**Sampling**
: Choosing the next token from the predicted distribution (temperature, top-k, top-p).

**SFT**
: Supervised fine-tuning on instruction/response pairs.

**System prompt**
: Top-priority instructions given to the model before the conversation.

**Temperature**
: Randomness control in sampling; low is focused, high is varied.

**Token**
: Unit of text the model reads and writes (~¾ word).

**Tool**
: A function the agent may request: API call, query, code run.

**Top-p (nucleus)**
: Sample only from the smallest token set whose probabilities sum to p.

**Transformer**
: Neural architecture built on attention; basis of modern LLMs.

**Vector database**
: Store with ANN search over embeddings.

**vLLM**
: High-throughput LLM serving engine with paged KV cache.

**Workflow**
: LLM steps orchestrated by predefined code paths, as opposed to model-directed control flow.
