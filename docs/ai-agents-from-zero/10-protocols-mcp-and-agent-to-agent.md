---
title: "10. Protocols and Integration: Tools, MCP, Agent-to-Agent"
tags:
  - AI Agents
  - MCP
  - Integration
---

# 10. Protocols and integration: tools, MCP, agent-to-agent

Agents are only as useful as what they can connect to. A few conventions have emerged so that you
do not hand-write every integration.

## Where tools come from

| Source | How it becomes a tool |
|---|---|
| Your own functions | Write a name, description and JSON Schema; the runtime calls your function. |
| Existing REST API | Import its **OpenAPI** description; each operation becomes a tool. Add auth and an allow-list of operations. |
| Workflows / automation platforms | Each deployed workflow (a business process with approvals, retries, logging) is exposed as one coarse-grained tool. Safer than raw API access. |
| MCP servers | Plug in a ready-made server that advertises its tools over a standard protocol (below). |
| Built-ins | Web search, code interpreter, file reading, browser, provided by the platform. |

!!! tip "Design tip"
    Prefer **few, coarse, well-named tools** over dozens of low-level ones:
    `submit_refund_request(order_id, reason)` beats `get_db_row`, `update_db_row`, `send_email`.
    Business rules then live in deterministic code, not in the model's judgement.

## MCP: the Model Context Protocol

Introduced by Anthropic in late 2024 and since adopted widely, **MCP** standardises how an AI
application discovers and uses external capabilities. It is to agents roughly what the Language
Server Protocol is to editors: write the integration once, use it from any compliant client.

<div class="cu-svg-diagram" markdown>
--8<-- "docs/ai-agents-from-zero/diagrams/mcp-architecture.svg"
</div>

Fig 10.1 · One client per server. The host decides which servers to trust and what the model may
call. Treat third-party servers like third-party code.

## Other pieces of the ecosystem

- **A2A (agent-to-agent) protocols:** standards such as Google's Agent2Agent protocol describe how
  independent agents advertise skills and delegate tasks to each other across vendors,
  complementing MCP (agent-to-tool).
- **Structured outputs:** constrain the model to emit JSON matching a schema, via
  grammar-constrained decoding. Greatly reduces parse failures.
- **Webhooks and events:** let external systems trigger an agent (new ticket, incoming call) rather
  than waiting for a human message.
- **Sandboxes:** containers or microVMs in which agents run code and shell commands without
  touching the host.
- **Voice stack:** speech-to-text → agent → text-to-speech, with voice-activity detection and
  barge-in (interruption) handling; or speech-to-speech models that skip the text hop.

## Check yourself

??? question "Why expose a workflow as a tool instead of giving the agent the underlying APIs?"
    The workflow encodes validation, approvals, idempotency and audit in deterministic code. The
    agent gets one safe verb instead of several dangerous ones.

??? question "What problem does MCP solve that function calling alone does not?"
    Function calling describes how a model requests a tool. MCP standardises how tools are
    packaged, discovered and connected across applications, avoiding N×M custom integrations.
