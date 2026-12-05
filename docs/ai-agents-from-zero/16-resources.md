---
title: "16. Resources"
tags:
  - AI Agents
  - Resources
---

# 16. Resources

Ordered roughly by how I would consume them. Links were written from memory of well-known sources;
if one has moved, search the title.

## Start here: watch and read (free)

- [Andrej Karpathy: Intro to Large Language Models](https://www.youtube.com/watch?v=zjkBMFhNj_g) *(1 hour; the best single orientation)*
- [3Blue1Brown: Neural networks series](https://www.youtube.com/playlist?list=PLZHQObOWTQDNU6R1_67000Dx_ZCJB-3pi) *(visual intuition for networks, gradient descent, attention)*
- [Karpathy: Let's build GPT from scratch](https://www.youtube.com/watch?v=kCc8FmEb1nY) *(code a tiny transformer; ideal for programmers)*
- [Anthropic: Building effective agents](https://www.anthropic.com/research/building-effective-agents) *(the workflow-vs-agent taxonomy used in Chapter 8)*
- [Lilian Weng: LLM-powered autonomous agents](https://lilianweng.github.io/posts/2023-06-23-agent/) *(planning, memory, tools overview)*
- [Hugging Face Learn](https://huggingface.co/learn) *(LLM course, agents course, free)*

## Tools and documentation

- [Ollama](https://ollama.com): model library, install, API docs ([GitHub](https://github.com/ollama/ollama))
- [llama.cpp](https://github.com/ggml-org/llama.cpp): the engine under Ollama
- [vLLM docs](https://docs.vllm.ai): production serving
- [Hugging Face model hub](https://huggingface.co/models) and [Transformers docs](https://huggingface.co/docs/transformers)
- [Model Context Protocol](https://modelcontextprotocol.io): spec, SDKs, server list
- [OpenAI API docs](https://platform.openai.com/docs) and [Anthropic docs](https://docs.anthropic.com): tool use, structured output, prompt caching guides
- [OWASP Top 10 for LLM Applications](https://owasp.org/www-project-top-10-for-large-language-model-applications/)
- [OpenAI tokenizer playground](https://platform.openai.com/tokenizer) *(see tokens live)*

## Books

- Russell & Norvig, *Artificial Intelligence: A Modern Approach*: the classical agent taxonomy (Chapter 8, Part A)
- Chip Huyen, *AI Engineering* (O'Reilly, 2025): building applications on foundation models, evals, RAG, agents
- Sutton & Barto, *Reinforcement Learning: An Introduction* (free at [incompleteideas.net](http://incompleteideas.net/book/the-book-2nd.html))
- Goodfellow, Bengio & Courville, *Deep Learning* (free at [deeplearningbook.org](https://www.deeplearningbook.org))
- Sebastian Raschka, *Build a Large Language Model (From Scratch)*

## Landmark papers (arXiv)

| Paper | Why it matters | Link |
|---|---|---|
| Attention Is All You Need (2017) | Introduced the transformer | [1706.03762](https://arxiv.org/abs/1706.03762) |
| Scaling Laws for Neural Language Models (2020) | Loss vs compute, data and size | [2001.08361](https://arxiv.org/abs/2001.08361) |
| Training Compute-Optimal LLMs, "Chinchilla" (2022) | Balance model size and data | [2203.15556](https://arxiv.org/abs/2203.15556) |
| Training language models to follow instructions with human feedback, "InstructGPT" (2022) | RLHF recipe behind chat models | [2203.02155](https://arxiv.org/abs/2203.02155) |
| Direct Preference Optimization (2023) | Preference tuning without a reward model | [2305.18290](https://arxiv.org/abs/2305.18290) |
| Chain-of-Thought Prompting (2022) | Reasoning by writing steps | [2201.11903](https://arxiv.org/abs/2201.11903) |
| ReAct: Synergizing Reasoning and Acting (2022) | The agent loop pattern | [2210.03629](https://arxiv.org/abs/2210.03629) |
| Toolformer (2023) | Models learning to call tools | [2302.04761](https://arxiv.org/abs/2302.04761) |
| Retrieval-Augmented Generation for Knowledge-Intensive NLP (2020) | Original RAG paper | [2005.11401](https://arxiv.org/abs/2005.11401) |
| Reflexion (2023) | Agents improving via self-reflection | [2303.11366](https://arxiv.org/abs/2303.11366) |
| Generative Agents (2023) | Memory, reflection and planning in simulated characters | [2304.03442](https://arxiv.org/abs/2304.03442) |
| MemGPT (2023) | OS-style memory management for LLMs | [2310.08560](https://arxiv.org/abs/2310.08560) |
| LoRA (2021) and QLoRA (2023) | Cheap fine-tuning | [2106.09685](https://arxiv.org/abs/2106.09685) · [2305.14314](https://arxiv.org/abs/2305.14314) |
| Efficient Memory Management for LLM Serving with PagedAttention (2023) | The idea behind vLLM | [2309.06180](https://arxiv.org/abs/2309.06180) |
| DeepSeek-R1 (2025) | Reasoning via reinforcement learning, open weights | [2501.12948](https://arxiv.org/abs/2501.12948) |
| SWE-bench (2023) | Benchmark for coding agents on real issues | [2310.06770](https://arxiv.org/abs/2310.06770) |

## Security reading

- Simon Willison's writing on prompt injection and "the lethal trifecta": [simonwillison.net](https://simonwillison.net)
- NIST AI Risk Management Framework: [nist.gov/itl/ai-risk-management-framework](https://www.nist.gov/itl/ai-risk-management-framework)

## Frameworks you will meet

LangChain / LangGraph, LlamaIndex, CrewAI, AutoGen, OpenAI Agents SDK, Anthropic Agent SDK, Semantic
Kernel, Pydantic AI. They all package the loop, tool schemas, memory and tracing from this book.
Learn the concepts first; the frameworks then read as variations. Many teams find the plain loop in
Chapter 14 plus a few libraries is enough.

!!! success "Where to go from here"
    Pick one real task in your own work, build the smallest agent that could do it, write 30 eval
    cases, and let the failures tell you what to learn next. That loop is the whole job.
