---
title: "13. Case Study: Creating a Blank Agent in Alphanetix Studio"
tags:
  - AI Agents
  - Alphanetix
  - Case Study
---

# 13. Case study: creating a blank agent in Alphanetix Studio

Theory meets product. On 3 Dec 2026 I walked through the `studio.alphanetix.io/ai-agents` screens,
created a blank agent with no workspace, and opened every configuration tab. This chapter maps each
screen to the concepts above. Nothing was changed after creation: every value below is the default
a new blank agent receives.

## Step 1: the "New AI agent" dialog

The dialog says: *"Start from a use case. It presets the instructions, knowledge, tools and
guardrails, and you can change everything afterwards."* A **preset** is a starting configuration
(Chapter 9, rungs 1 to 4) so you do not begin from nothing.

| Group | Presets offered | Archetype (Chapter 8) |
|---|---|---|
| Customer-facing | Customer support · Website and product docs · Order and account status · Appointments and bookings · Voice receptionist · Billing and payments | RAG assistant, tool-using agent, voice agent |
| Internal | Policy and HR helpdesk | Knowledge assistant |
| Operations | Workflow operator (runs deployed workflows by chat) · **Blank agent** | Workflow agent; "start empty" |

Choosing **Blank agent** showed: *"No preset. Write your own instructions and switch on knowledge,
tools or voice yourself."* The card lists what it sets up: only *platform defaults for the model and
guardrails*. The form has three fields:

- **Name** (default "Blank agent") and **Description** ("Start empty and configure everything").
- **Workspace:** set to *"No workspace (works alone)"*. Helper text: *"The agent keeps its own
  private documents and never reaches, or is reached by, another agent."* A workspace groups
  several agents that share documents and can hand conversations to each other: the multi-agent
  handoff pattern from Chapter 8. With none selected, the agent is a standalone single agent.

Pressing **Create agent** created agent `#7` and opened its settings at `/ai-agents/7/settings`. The
list page now shows 6 agents; the new card reads "default" (model provider), "0 sources" (knowledge
documents), "No workspace".

## Anatomy: how the settings tabs map onto an agent

<div class="cu-svg-diagram" markdown>
--8<-- "docs/ai-agents-from-zero/diagrams/alphanetix-agent-anatomy.svg"
</div>

Fig 13.1 · The ten settings tabs grouped by role: entry control, the agent's own configuration, and
observation/governance.

## Tab by tab: what each field means

### 1 · Overview: name, instructions, behaviour

- **Identity:** name and description (shown in lists; also useful for routing in a workspace).
- **Agent workspace:** "No workspace" or an existing workspace (e.g. a medical-billing demo
  workspace). Chapter 8, multi-agent.
- **System prompt:** the agent's instructions and persona. A blank agent starts with only *"You are
  a helpful assistant."*, the minimal prompt. Replace it using the template in Chapter 9: goal,
  rules, style, escalation.
- **Behaviour → remember conversation history (multi-turn memory):** whether earlier turns are
  re-sent in the context window. Off means every message is answered in isolation. (Chapter 3:
  statelessness.)
- **Project scaffolding:** default *Off*. When on, the agent can turn uploaded requirements into
  microservices and workflows, a platform-specific coding-agent capability.

### 2 · Model: provider, model, tuning

- **Provider choices:** Local (Ollama) · Local or custom (OpenAI-compatible) · Groq · OpenAI ·
  Anthropic (Claude). This is the hosted-vs-self-hosted decision of Chapter 5, exposed as a
  dropdown. "OpenAI-compatible" covers vLLM, LM Studio and other servers speaking that protocol.
- **Model:** which model on that provider. For Ollama the screen read *"Ollama has no chat models
  installed. Pull one with `ollama pull`, then reopen this page."* That is the exact situation from
  Chapter 5: the engine runs but holds no weights yet. An **Ollama address** field overrides the
  default, which is the AI server's own Ollama.
- **Tuning:** Temperature **0.2** (low: focused and repeatable), Top-P **0.9** (nucleus sampling),
  **Max reply length** (output tokens), **Context size** (tokens). Helper text warns that context
  covers *prompt, knowledge and reply together, and too small cuts the prompt off silently*:
  precisely the budget in Fig 3.3. Raising it costs KV-cache memory.

### 3 · Knowledge: documents the agent answers from

Default state: *"Off. The agent answers only from its model and system prompt, with no document
lookup."* Turning it on enables **RAG** (Chapter 7): upload documents, they are chunked and
embedded, and relevant excerpts are retrieved per question. The list page's "sources" counter counts
these documents.

### 4 · Tools: APIs and workflows it can use

Text: *"Tools let this agent act for the customer by calling your APIs or running your workflows:
look up prices, check an order, submit an application. The agent can use only the tools listed
here."* An empty list is a **whitelist with zero entries**: this agent can talk but cannot act. This
is least privilege (Chapter 11) and the tool-grant model of Chapter 10; in Alphanetix, deployed
workflows are natural coarse-grained tools.

### 5 · Access & keys: who can use it, publishing

- **Who can use this agent:** Everyone · Roles · Groups. Checked on every message; other agents hand
  a conversation over only if the person is allowed; admins always can; signed-out visitors reach
  only agents open to everyone.
- **Public keys:** a key exposes the agent to a website or app. Each key has a *label*, *requests
  per minute*, *requests per day* (0 means unlimited), a *max context sent to the model* in
  characters (keeps a public key answering Q&A instead of accumulating long context and cost) and
  an *allowed-origins* list (e.g. `https://acme.com`; a request from an unlisted origin is refused;
  blank means server-side use only). New agent state: *"No keys yet."* This is the perimeter layer
  of Fig 11.2 and the unbounded-consumption defence of Chapter 11.

### 6 · Voice & calls: phone numbers, in-app voice

A switch "Let people talk to this agent by voice" with a *Check devices* and *Test call*. Concepts
from Chapters 8 and 10 (voice agent):

| Setting | Meaning |
|---|---|
| Voice engine | On-premises or ElevenLabs available; OpenAI, Microsoft Azure Speech, Google Cloud and Deepgram shown as "coming soon". Chooses the speech-to-text/text-to-speech stack. Needs a connector for the cloud engines. |
| Language, speaking speed | English (UK/US), Urdu, Arabic; speed slider, 1.00× default. |
| First thing the agent says | The greeting on connect. |
| Callers can interrupt | "Barge-in": the agent stops talking when the caller speaks. |
| Only listen to the caller / background voices | Gentle, Balanced (recommended) or Strict: how aggressively to ignore other voices nearby (speaker isolation). |
| When the caller pauses | Reply quickly, Normal, Patient (recommended for older callers), Very patient: the end-of-turn detection delay. A latency versus interruption-risk trade-off. |
| Wait quietly when asked for a moment | Don't fill silence if the caller says "one second". |
| Record calls, recording notice | Legal consent: play a notice if recording. PCI mode forbids recording card data. |
| Hang up after silence; longest call | Cost and abuse controls: 10 to 60 seconds of silence; 5 to 30 minute cap. |
| Hand over to a person | Escalation target (human fallback). |
| Phone numbers, text messages, apps and websites | Channels: connect a number (e.g. via Twilio), SMS, or use an access key for in-app voice. Default: "No numbers yet." |

### 7 · Conversations: transcripts and actions

A searchable log with filters: all conversations, with actions, failed actions, on hold; by channel
(websites and apps, Studio). A banner warned *"Sign-in is off on this AI server, so anyone who can
reach it can read these conversations."*, a useful reminder that transcripts are sensitive data and
the AI server's own authentication must be on in production. This is the trace and review loop from
Chapters 9 and 12.

### 8 · Audit log: tamper-proof record

Filter by event type (tool calls, confirmations, personal-data access, exports, deletion and
retention, settings) and date, then *Refresh*, *Verify integrity* (checks that the chain of records
has not been altered, the tamper-evident design from Chapter 11) and *Export CSV*.

### 9 · Guardrails: safety and audit

<div class="grid cards" markdown>

- **Input**

    - Block prompt injection / jailbreaks
    - Redact PII in user input
    - Enforce max input length
    - Topic filter (deny list)

- **Output**

    - Protect system prompt (confidentiality)
    - Scan output for PII/secret leaks
    - Safety filter
    - Groundedness check (LLM-as-judge; adds a model call)

</div>

**Personal data filters:** 14 built-in, locked patterns grouped as Contact (email, US and
international phone, digits-only phone), Identity (US SSN, Pakistani CNIC, UK National Insurance
number), Financial (IBAN, payment card), Health (Medicare MBI, date of birth, medical record number,
member/policy ID, claim number, provider NPI, ICD-10 code). Most are on by default; two health ones
(Provider NPI and ICD-10 code) were off in this new agent. You can add **custom** filters for
organisation-specific identifiers and test any text in the "Test with your own text" box, which is
not saved or logged. **Operational:** persist every prompt and response in the audit log, and a
**fallback model** (`provider:model` tried on refusal or error), the reliability technique of
Chapter 12.

### 10 · Compliance: HIPAA and PCI safeguards

| Profile | What it enforces |
|---|---|
| None | No extra rules beyond the guardrails every agent has. |
| HIPAA | Patient data: only self-hosted providers or those on your BAA list; in production, the agent stops if sign-in, the encryption key or TLS is missing. |
| PCI | Card data stays out: calls not recorded; payments go to a keypad or secure link. |
| HIPAA + PCI | Both, for billing agents handling patients and payments. |

The page is explicit: these are *HIPAA-ready technical safeguards, not a certification*. Rules are
*checked every time the agent is saved and before every answer*, i.e. policy enforced as code, not
as prompt text.

## What the blank agent is, in the book's vocabulary

!!! note ""
    Agent #7 as created: **single agent** (no workspace), **no tools**, **no knowledge**, a one-line
    system prompt, low temperature, platform-default guardrails, no keys, no phone number. By
    Chapter 8's definitions it is a *model-based reflex chatbot*: a model plus conversation memory.
    It becomes an *agent* in the full sense once you add tools (Tools tab) and let it decide its own
    steps, and a *RAG assistant* once you turn on Knowledge.

## Suggested next steps in Studio (a learning path)

1. **Model:** pick a provider and model; if using Ollama, `ollama pull` a tool-capable instruct
   model first.
2. **Overview:** replace the system prompt using the template in Chapter 9, then click *Chat* and
   try the three suggested questions from the preset card ("What can you help me with?", "Summarise
   what you know about this topic.", "Explain that in simpler words.").
3. **Knowledge:** turn on and upload one document; ask something only that document can answer;
   check the answer cites it.
4. **Tools:** grant one read-only tool; watch the audit log record the call.
5. **Guardrails:** run an injection-style test in the test box and in chat.
6. **Access & keys:** create a rate-limited key restricted to one origin and embed the chat widget.

## Check yourself

??? question "Why does the Tools tab say the agent "can use only the tools listed here"?"
    It is an allow-list. Anything not granted is unavailable regardless of what the model asks for,
    so the runtime, not the prompt, enforces what the agent can do.

??? question "The Model tab says Ollama has no chat models installed. What do you do, and what layer is that from Chapter 1?"
    Pull a model on the Ollama server. It is the model-weights layer missing beneath a working
    inference-engine layer.
