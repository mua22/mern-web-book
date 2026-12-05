---
title: "4. How Models Are Trained"
tags:
  - AI Agents
  - LLM
  - Training
---

# 4. How models are trained

A chat model is made in stages. Knowing the stages tells you what a model can and cannot be
expected to do, and what you can change yourself.

<div class="cu-svg-diagram" markdown>
--8<-- "docs/ai-agents-from-zero/diagrams/training-pipeline.svg"
</div>

Fig 4.1 · The modern pipeline. Labs run stages 1 to 4; practitioners usually start from the released
result.

## Stage 1: pretraining ("read the internet")

Take a huge corpus, cut it into token sequences, and train the transformer to predict each next
token. The loss is cross-entropy: how much probability did you give the token that actually came
next. After enough data and compute, the model has absorbed grammar, facts, coding patterns and
reasoning habits as a side effect of compressing text well. The result is a **base model**: a
brilliant autocomplete that will continue a question with more questions rather than answer it.

**Scaling laws:** loss falls predictably as you grow parameters, data and compute together (Kaplan
et al. 2020; Hoffmann et al. 2022, "Chinchilla", showed many models were under-trained on data).
This predictability is why labs can plan billion-dollar runs.

## Stage 2: supervised fine-tuning (SFT)

Show the base model examples of the form `instruction → ideal response` in chat format. Same loss,
vastly smaller dataset. This teaches the *format* of being an assistant: answer, follow constraints,
call a tool using the right JSON shape. The result is the **instruct** or **chat** variant you
actually use (names like `-instruct` or `-it`).

## Stage 3: preference tuning

For a prompt, generate two answers; a human (or another model) says which is better. **RLHF** trains
a reward model on those judgements and uses reinforcement learning to push the LLM toward higher
reward. **DPO** and relatives skip the reward model and optimise directly on the preference pairs.
This is where tone, helpfulness, refusal behaviour and much of "safety" are shaped.

## Stage 4: reasoning and agentic reinforcement learning

For tasks with an automatic checker (a math answer, a unit test, "did the order get refunded?") you
can let the model attempt, score the attempt programmatically, and reinforce what worked. Models
trained this way learn to produce a long hidden chain of reasoning before answering and to use tools
over many steps. These are the **reasoning models**; they are slower and costlier per answer, but
much better at multi-step problems, which is exactly what agents need.

## Model vocabulary you will meet on download pages

| Label | Meaning |
|---|---|
| Base / pretrained | Raw next-token predictor. For researchers and fine-tuners, not for chatting. |
| Instruct / chat / -it | Stage 2+3 applied. This is what agents use. |
| Reasoning / thinking | Trained to deliberate before answering. Better at planning and maths, costs more tokens. |
| Distilled | A small model trained to imitate a big one's outputs. Cheap, surprisingly capable. |
| MoE (mixture of experts) | Only a fraction of the weights activate per token: big knowledge, cheaper inference, but you still need memory for all of it. |
| Multimodal / vision | Accepts images (sometimes audio/video) as well as text. |
| Open weights | You can download the weights and run them. Not always "open source" in the licence sense: read the licence. |
| Knowledge cutoff | The date after which the model has seen no data. It does not know later events unless you supply them (via search or RAG). |

## Fine-tuning, LoRA and distillation (the bits you can actually do)

**Full fine-tuning** continues stage 2 on your data and updates all weights: expensive, needs lots
of GPU memory. **LoRA** (low-rank adaptation) freezes the original weights and learns small add-on
matrices (often well under 1% of the parameters); the adapter is a tiny file you can swap in and
out. **QLoRA** does this on a 4-bit-quantised base so a single consumer GPU can tune a mid-size
model. **Distillation** generates lots of high-quality outputs from a strong "teacher" and
fine-tunes a smaller "student" on them.

!!! warning "Trap"
    Fine-tuning is good at *style, format and narrow skills*. It is a poor, expensive way to inject
    *facts* that change; for facts use retrieval. Many teams jump to fine-tuning when better prompts
    and RAG would have solved it in an afternoon.

## Check yourself

??? question "Why does a base model answer "What is the capital of France?" with more questions?"
    It was only trained to continue text. In its training data, a list of quiz questions is a
    plausible continuation of a question. Instruction tuning teaches it that a question should be
    answered.

??? question "Your agent must follow a company refund policy that changes monthly. Fine-tune or RAG?"
    RAG (or putting the policy in the prompt). Weights are the wrong place for fast-changing facts.
