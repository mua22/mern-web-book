---
title: "2. What a \"Model\" Actually Is"
tags:
  - AI Agents
  - Machine Learning
---

# 2. What a "model" actually is

Machine learning is program synthesis by search. Instead of writing the function, you pick a shape
for it and let an optimiser find the numbers.

## From `y = w·x + b` to a neural network

Suppose you want a function that estimates house price from floor area. You could hand-code a rule.
Or you could say: "price is a line, `w·area + b`; I do not know `w` and `b`, but I have 10,000 sold
houses". Pick the `w` and `b` that make the predictions closest to reality. That is machine learning
in its smallest form: a **parametric function**, a set of **examples**, and a **loss** that measures
how wrong the function is.

A neural network is the same idea with millions or billions of parameters and a richer function
shape: many layers, each doing a matrix multiply followed by a simple nonlinearity.

<div class="cu-svg-diagram" markdown>
--8<-- "docs/ai-agents-from-zero/diagrams/neural-network.svg"
</div>

Fig 2.1 · A toy network: 4 inputs, two hidden layers, 2 outputs. Each line is a parameter. This one
has 12+12+6 = 30 weights; a "7B" model has seven billion.

## The pieces, in CS language

| ML term | What it is | CS analogy |
|---|---|---|
| Parameter / weight | A learned number | A constant in the function, but found by search, not typed in |
| Layer | One matrix multiply plus nonlinearity | One stage of a pipeline |
| Activation | A cheap non-linear function (e.g. ReLU, GELU) | Without it, stacked linear maps collapse into one linear map |
| Loss function | A single number: how wrong the output is | The objective function of an optimisation problem |
| Gradient descent | Nudge every weight a little in the direction that lowers loss | Hill-climbing on a surface with billions of dimensions |
| Backpropagation | Efficiently computes how much each weight contributed to the error | Reverse-mode automatic differentiation, i.e. the chain rule on a computation graph |
| Epoch / batch | One pass over data / a chunk processed at once | Iteration / mini-batch |

## The whole training loop in eight lines

```python
weights = random_small_numbers()
for step in range(millions):
    batch  = sample(training_data)
    pred   = model(batch.input, weights)      # forward pass
    loss   = how_wrong(pred, batch.target)    # one number
    grads  = backprop(loss, weights)          # d loss / d every weight
    weights = weights - learning_rate * grads # nudge
save(weights)   # this file IS the model
```

Everything in this book that sounds mystical ("training", "fine-tuning", "LoRA", "RLHF") is a
variation on this loop: different data, different loss, different subset of weights being nudged.

## How big is "big"?

Parameter count drives both capability and cost. Because every weight is just a number, the memory
a model needs is simple arithmetic: `parameters × bytes per parameter`.

| Model size | 16-bit (2 bytes) | 8-bit | 4-bit | Runs comfortably on |
|---|---|---|---|---|
| 1–3 B | 2–6 GB | 1–3 GB | ~1–2 GB | A phone or a laptop CPU |
| 7–8 B | ~15 GB | ~8 GB | ~4–5 GB | Laptop with 16 GB RAM, or a modest GPU |
| 30–35 B | ~65 GB | ~35 GB | ~18–20 GB | A 24 GB GPU (4-bit) or a high-RAM Mac |
| 70 B | ~140 GB | ~70 GB | ~40 GB | Multiple GPUs or a 64–128 GB unified-memory machine |
| Hundreds of B+ | Hundreds of GB | — | — | A GPU cluster (usually someone else's) |

Add overhead for the *KV cache* (Chapter 3), which grows with conversation length. "Quantization"
(shrinking bytes per weight) is covered in Chapter 5.

## Three families of learning

**Supervised**
: Examples come with the right answer (image → "cat"). Loss compares prediction to label.

**Self-supervised**
: The data supplies its own labels (hide the next word, predict it). This is how LLMs get trillions
of free training examples.

**Reinforcement learning**
: No labelled answer; an environment returns a reward after the model acts. Used to polish chat
behaviour and to teach multi-step reasoning and tool use.

**Unsupervised**
: Find structure without labels (clustering, embeddings). Less central to agents, but embeddings are
everywhere in Chapter 7.

!!! warning "Trap"
    "The model learned X" does not mean it stored X as a fact in a database. Knowledge is smeared
    across billions of weights as statistical tendencies. This is why models can be fluent and
    wrong, and why you cannot "delete a fact" by editing a row.

## Check yourself

??? question "A 13B model at 4 bits per weight needs roughly how much memory for weights?"
    13e9 × 0.5 bytes ≈ 6.5 GB, plus overhead (KV cache, runtime). So ~8 GB in practice.

??? question "What is the difference between training and inference?"
    Training changes the weights by gradient descent over lots of data. Inference holds weights
    fixed and just computes the forward pass for a new input.
