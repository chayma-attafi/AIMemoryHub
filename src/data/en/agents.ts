import type { ConceptText } from './conceptText';

export const AGENTS_EN: Record<string, ConceptText> = {
  'tool-use': {
    tldr: 'Tool use lets an LLM call external functions (APIs, search, code, databases). The model picks the tool and its arguments, your code runs it and sends back the result.',
    intuition: 'The model is a brain without hands: tools are its hands. It says “call the weather for Paris”, and your program does it for it.',
    technical:
      'Each tool is described by a name, a description and a JSON schema of its parameters. The model answers with a tool_use block (name + arguments); the application runs the function and returns a tool_result; the model continues until the final answer. A good description is essential: it says when to use the tool, what it returns and its limits. Errors are sent back to the model in readable form so it can correct itself.',
    codeLabel: 'Define a tool (Claude API)',
    pitfalls: [
      'Vague descriptions: the model picks the wrong tool or wrong arguments.',
      'Too many overlapping tools.',
      'Running risky actions without control (payment, deletion, sending).',
    ],
    questions: [
      ['How does an LLM use a tool?', 'It does not run it itself: it produces a structured request (tool name + arguments). The application runs the tool and returns the result, which the model uses to continue.'],
      ['What is a good tool definition?', 'A clear name, a description that says when to use it and when not to, typed and documented parameters with examples, concise outputs and useful error messages. A few distinct tools beat many similar ones.'],
    ],
  },
  'workflows-vs-agents': {
    tldr: 'A workflow follows a path written in advance by the developer; an agent decides its own steps. Start with the simplest: one call, then a workflow, and an agent only if needed.',
    intuition: 'A workflow is a recipe; an agent is a chef you give a goal and a fridge.',
    technical:
      'Workflow patterns (Anthropic, “Building effective agents”): prompt chaining (steps in sequence), routing (classify then direct), parallelization (sections or votes), orchestrator-workers (an LLM splits and delegates), evaluator-optimizer (generate then critique in a loop). Agent: an LLM + tools + environment feedback loop, for open tasks whose steps are unpredictable. Agents cost more, are slower and less predictable.',
    pitfalls: ['Building an agent when a fixed workflow is enough.', 'Adding a heavy framework before understanding the underlying calls.'],
    questions: [
      ['When to choose an agent rather than a workflow?', 'When the task is open, the number and order of steps are unpredictable, and the result can be checked (tests, environment feedback). If the steps are known, a workflow is more reliable, faster and cheaper.'],
      ['Explain the orchestrator-workers pattern.', 'An orchestrator LLM analyzes the task, splits it dynamically into subtasks, hands them to workers (LLMs), then assembles their results. Unlike parallelization, subtasks are not fixed in advance: useful for code changes across several files or multi-source research.'],
    ],
  },
  planification: {
    tldr: 'Planning lets an agent break a goal into steps, track its progress and revise its plan when something fails.',
    intuition: 'Before moving house, you make a list: boxes, truck, address. You tick things off and adjust if the truck is late.',
    technical:
      'Approaches: ReAct (alternate reasoning and acting, step by step); plan-and-execute (a full plan, then execution, with replanning); explicit task lists (to-do) kept by the agent; reflection after failure. On long tasks, writing the plan to a file or external state helps keep on track despite the limited context window.',
    pitfalls: ['Overly detailed plans that become wrong at the first surprise.', 'Never replanning after a failure.', 'Plan kept only in context, lost during compaction.'],
    questions: [
      ['Why does an agent need to plan?', 'For long tasks: without a plan, it scatters, forgets steps or goes in circles. An explicit plan structures the work, lets you measure progress and makes recovery after an error easier.'],
      ['Plan-and-execute or ReAct: pros and cons?', 'Plan-and-execute gives an overview, fewer costly calls and a checkable plan, but is rigid if the environment surprises. ReAct adapts to each observation but can lose the thread. In practice, combine them: a revisable plan executed step by step.'],
    ],
  },
  memoire: {
    tldr: 'An agent’s memory is what it keeps: short-term in the context window, long-term in external storage (files, database, vector database) that it rereads when needed.',
    intuition: 'Working memory is the desk; long-term memory is the cabinet where folders are stored to take out later.',
    technical:
      'Short term: the conversation history, limited by the context window (summarized or compacted). Long term: facts, preferences or lessons written to files or a database, retrieved by search or loaded at startup (for example a notes file or CLAUDE.md). Types: episodic (what happened), semantic (facts), procedural (how to do things).',
    pitfalls: ['Keeping everything in context: high cost and degraded attention.', 'Memory never cleaned: outdated or contradictory information.', 'Storing sensitive data without control.'],
    questions: [
      ['How do you give an agent long-term memory?', 'By giving it external storage and tools to write and read it: notes files, a database or a vector database. It records useful information and retrieves it when needed, instead of keeping everything in context.'],
      ['What are the risks of persistent memory?', 'Outdated or false information reused as true, build-up that pollutes the context, a stored prompt injection that comes back every session, data leaks between users. Memory must be dated, validated, cleaned and isolated per user.'],
    ],
  },
  'multi-agents': {
    tldr: 'A multi-agent system splits a task among several agents (often an orchestrator and specialists), each with its own context and tools.',
    intuition: 'A team: a project lead splits the work, each specialist does their part, then it is assembled.',
    technical:
      'Benefits: parallelism (research on several leads), cleaner separate contexts, specialization through tools and prompts. Costs: many more tokens, hard coordination, errors that spread. Well suited to broad, parallelizable tasks (research); less suited to tightly coupled tasks (lots of interdependent code).',
    pitfalls: ['Adding agents on principle, with no measured gain.', 'Briefs too vague: duplicated or off-topic work.', 'No checking of subagents’ results.'],
    questions: [
      ['When is a multi-agent system worth its cost?', 'When the task splits into fairly independent, parallelizable parts, a single agent’s context would be saturated, and the value of the result justifies the extra tokens.'],
      ['How do you limit error propagation between agents?', 'Precise briefs with output format and criteria, checkable results (sources, tests), a verification step by the orchestrator or a critic agent, budget and step limits, and complete traces for debugging.'],
    ],
  },
  mcp: {
    tldr: 'The Model Context Protocol (MCP) is an open standard for plugging tools and data into any AI application: write an MCP server once, it works everywhere.',
    intuition: 'A USB-C port for AI: one plug format instead of a different cable for every device.',
    technical:
      'Client-server architecture: the host (Claude Desktop, Claude Code, an IDE…) contains MCP clients that connect to MCP servers. A server exposes tools (actions called by the model), resources (data read by the application) and prompts (templates chosen by the user). Transports: stdio locally, HTTP remotely, with OAuth authentication.',
    pitfalls: ['Installing untrusted MCP servers: they can run code or inject instructions.', 'Exposing dozens of tools: saturated context and poor tool choice.'],
    questions: [
      ['What problem does MCP solve?', 'The M×N problem: without a standard, every AI application must write an integration for every tool. With MCP, each tool provides a server and each application a client: M + N integrations instead of M × N.'],
      ['Difference between tools, resources and prompts in MCP?', 'Tools: actions the model decides to call. Resources: read-only data (files, records) that the application chooses to add to the context. Prompts: message templates offered to the user. They differ by who controls their use: the model, the application or the user.'],
    ],
  },
  'hooks-permissions': {
    tldr: 'Permissions define what an agent may do without asking; hooks run your own code at precise moments (before a tool, after an edit…) to control or extend its behavior.',
    intuition: 'Permissions are access badges; hooks are security guards posted at certain doors, checking every pass.',
    technical:
      'Permissions: allow / ask / deny rules per tool or command, modes (ask, accept edits…). Hooks: scripts triggered on events (PreToolUse, PostToolUse, session start or end, prompt submission). A PreToolUse hook can block an action; a PostToolUse hook can run a formatter or tests. Unlike an instruction in the prompt, a hook always runs.',
    pitfalls: ['Relying on the prompt for a security rule: the model can ignore it.', 'Allowing too broadly (every shell command).', 'Slow hooks that slow down every action.'],
    questions: [
      ['Why put a rule in a hook rather than in the prompt?', 'A prompt is an instruction the model can forget or misapply; a hook is deterministic code run every time. For what must always happen (block a command, format, run tests), use a hook.'],
      ['Give examples of useful hooks.', 'PreToolUse: block writes to .env or dangerous commands. PostToolUse: run the formatter or linter after each edit. Stop: check tests pass before finishing. SessionStart: load context (branch, tasks).'],
    ],
  },
  subagents: {
    tldr: 'A subagent is an agent launched by the main agent for a subtask, with its own context. It returns only a summary, which keeps the main context clean.',
    intuition: 'Sending an intern to read 50 documents and come back with a one-page summary, instead of reading everything yourself.',
    technical:
      'The main agent gives a brief (goal, context, return format); the subagent explores with its tools in a fresh context window; only its final report comes back. Uses: searching a large codebase, independent review, parallel tasks. Its tools and system prompt can be restricted to its role.',
    pitfalls: [
      'Brief too short: the subagent lacks context and heads the wrong way.',
      'Delegating tiny tasks: the overhead exceeds the gain.',
      'Taking its report as verified without checking.',
    ],
    questions: [
      ['Why use subagents?', 'To isolate context: exploration (files, searches) happens elsewhere and only a summary comes back, so the main context stays short and relevant. They also enable parallelism and specialization.'],
      ['What is a good brief for a subagent?', 'The goal and why, what is already known or ruled out, the constraints (read-only, scope), the completion criteria and the exact return format (for example file paths and a few-line conclusion). It does not see your conversation: everything must be in the brief.'],
    ],
  },
  'skills-claude-md': {
    tldr: 'CLAUDE.md is an instruction file loaded at every session (conventions, project commands). Skills are folders of instructions and scripts loaded only when the task needs them.',
    intuition: 'CLAUDE.md is the welcome sheet you read every morning; skills are the manuals on the shelf, opened only for the task at hand.',
    technical:
      'CLAUDE.md: text injected at the start of the context; it should stay short (build and test commands, conventions, project pitfalls). Skills: a folder with a SKILL.md (name and description), plus optional files and scripts. Only the name and description are always visible; the content loads when the agent judges the skill useful: that is progressive disclosure.',
    pitfalls: ['A huge CLAUDE.md that eats context every session.', 'Vague skill description: it never triggers.', 'Contradictory instructions across several files.'],
    questions: [
      ['When to use CLAUDE.md and when a skill?', 'CLAUDE.md for what is needed in almost every session (commands, conventions). A skill for specific, bulky know-how (creating a PDF, a deployment process) that should load only when useful.'],
      ['What is progressive disclosure?', 'Loading information only when it is needed: first the skill’s name and description, then its SKILL.md if relevant, then its supporting files if needed. Many capabilities stay available without filling the context.'],
    ],
  },
  sandboxing: {
    tldr: 'Sandboxing isolates the agent: limited file system and network, container or VM. Even if it makes a mistake or is manipulated, the damage stays contained.',
    intuition: 'Letting a child play in a sandbox rather than in the living room: they can knock everything over, it does not spill out.',
    technical:
      'File-system isolation (only the project folder), network restriction (allow-list of domains), disposable containers or VMs, no secrets in the environment, least-privilege accounts. Combine with permissions and hooks: the sandbox limits the impact, permissions limit the actions.',
    pitfalls: [
      'Leaving API keys or credentials accessible in the sandbox.',
      'Open network: risk of data exfiltration.',
      'Believing a sandbox removes the need to review changes before merging them.',
    ],
    questions: [
      ['Why run an agent in a sandbox?', 'Because it can make mistakes or be manipulated (prompt injection): the sandbox limits what it can touch, which lets you give it more autonomy without risking the system, data or secrets.'],
      ['Which protections should be combined for an autonomous agent?', 'Sandbox (limited files and network, disposable environment), least privilege and no secrets, permissions and hooks that block dangerous actions, human approval for irreversible actions, full logs for auditing.'],
    ],
  },
  'eval-harness': {
    tldr: 'An evaluation harness automatically runs an agent or model on a set of tasks and scores the results, to measure and compare versions.',
    intuition: 'A car test bench: the same course for each engine version, automatic measurements.',
    technical:
      'Components: a task set (with a starting environment), isolated and reproducible execution, scoring (automatic tests, final-state checks, LLM judge), aggregation and report. For agents, the final result is often scored rather than the path. Because outputs vary, several trials are run and pass@k or a success rate is reported.',
    formula: 'pass@k = 1 − C(n−c, k) / C(n, k)   (n trials, c passed)',
    pitfalls: ['Tasks too close to training data (contamination).', 'Brittle grading tests that reject correct solutions.', 'A single trial per task: high noise.'],
    questions: [
      ['Why is an evaluation harness essential for an agent?', 'An agent’s behavior changes with the model, prompt and tools, and it is non-deterministic. Without automatic, repeatable evaluation, you cannot tell whether a change improves or degrades results.'],
      ['What is pass@k?', 'The probability that at least one of k trials succeeds. It is estimated from n trials with c successes: 1 − C(n−c, k)/C(n, k). pass@1 measures reliability; pass@k with large k measures what the agent can reach.'],
    ],
  },
  serving: {
    tldr: 'Serving makes a model usable in production, behind an API: it must answer fast, to many users, reliably and at a controlled cost.',
    intuition: 'Going from a recipe that works at home to a restaurant serving 500 covers a night.',
    technical:
      'Two options: call an API (Claude, etc.) or self-host an open model. For self-hosting LLMs: optimized engines (vLLM, TGI, TensorRT-LLM), continuous batching, paged KV cache, quantization, GPU autoscaling. In all cases: timeouts, retries, rate limits, response streaming, versioning of the model and the prompt.',
    pitfalls: ['Self-hosting too early, without comparing total cost to an API.', 'No handling of errors and rate limits.', 'Not versioning the prompt with the code.'],
    questions: [
      ['What does “deploying a model” mean?', 'Making it available to an application or users, usually behind an API, reliably, fast and monitored.'],
      ['API or self-hosting: how to choose?', 'An API gives the best models without infrastructure and a fast start. Self-hosting is justified by data or sovereignty constraints, very large stable volume, or a small specialized model. Compare total cost, quality, latency and operating effort.'],
    ],
  },
  observabilite: {
    tldr: 'Observability means seeing what the system does in production: traces of each request, metrics, errors, answer quality and data drift.',
    intuition: 'A car’s dashboard: without it, you only discover the breakdown once stopped by the roadside.',
    technical:
      'For an LLM application: trace each call (prompt, retrieved context, tool calls, answer, tokens, latency, cost), technical metrics (errors, p95 latency), quality signals (user feedback, automatic evaluations on a sample), drift detection (changes in inputs or outputs). Tools: OpenTelemetry, Langfuse, LangSmith and ML monitoring tools.',
    pitfalls: ['Logging only technical errors: bad answers go unnoticed.', 'Storing personal data in logs without protection.'],
    questions: [
      ['What should you monitor for an LLM application in production?', 'Latency (p50, p95), errors, tokens and cost per request, tool usage, user feedback, and quality through automatic evaluations on a sample of conversations, with complete traces for debugging.'],
      ['How do you detect drift without labels?', 'Compare the input distribution (embeddings, topics, lengths) to a reference period, track indirect indicators (refusal rate, rephrasing rate, escalation to a human, answer length) and regularly evaluate a sample with an LLM judge or annotators.'],
    ],
  },
  'couts-latence': {
    tldr: 'The cost and latency of an LLM application depend mostly on the chosen model and the number of tokens. Reduce them with the right model for each task, caching and shorter prompts.',
    intuition: 'Not taking a luxury taxi for every short trip: pick the right vehicle for the ride.',
    technical:
      'Levers: choose the smallest sufficient model (or route by difficulty), cut input and output tokens, prompt caching for repeated prefixes, batch API for non-urgent tasks, streaming to reduce perceived latency, parallelizing independent calls. Measure time to first token and generation throughput.',
    pitfalls: ['Optimizing cost without measuring the impact on quality.', 'Putting variable elements (date, id) at the start of the prompt: the cache stops working.'],
    questions: [
      ['How do you reduce the cost of an LLM application?', 'Use a smaller model when it is enough (or routing), shorten prompts and outputs, enable prompt caching on fixed parts, use batch processing for what is not urgent, checking quality on an evaluation set.'],
      ['How does prompt caching work?', 'The provider keeps the computed state (KV cache) of a prompt prefix. If a later request starts with exactly the same prefix, it is read from the cache: cheaper and faster. So put stable content (instructions, documents, tools) at the start and variable content at the end.'],
    ],
  },
  'eval-production': {
    tldr: 'Production evaluation is a continuous loop: regression test sets before each change, quality monitoring after deployment, and new cases added from real failures.',
    intuition: 'Like unit tests for code, but for the behavior of the model and prompts.',
    technical:
      'Before deployment: a regression test set (typical cases, hard cases, past failures) run on every prompt, model or pipeline change, with quality thresholds. After: A/B tests or progressive rollout, sampling and scoring of real conversations, user feedback. Every real failure analyzed becomes a new test case.',
    pitfalls: ['Changing a prompt “because it looks better” without rerunning the tests.', 'A frozen test set that no longer reflects real traffic.'],
    questions: [
      ['Why regression tests for prompts?', 'A small prompt or model change can fix one case and break others without you noticing. Rerunning a fixed test set on every change catches these regressions before users do.'],
      ['Describe a continuous improvement loop for an LLM application.', 'Collect production traces, spot failures (feedback, automatic evaluations), analyze and classify them, add them to the test set, fix (prompt, retrieval, tools, model), check on the whole test set, roll out progressively and monitor. Then start again.'],
    ],
  },
  'prompt-injection': {
    tldr: 'Prompt injection means hiding instructions in a text the model reads (message, web page, document, email) to hijack its behavior. It is the number-one security risk of LLM applications.',
    intuition: 'A letter that says “Note to the secretary: wire $1,000 to this account”: a naive secretary might obey.',
    technical:
      'Direct: the user tries to bypass the rules. Indirect: the instructions come from external content read by the agent (web page, email, tool result). No defense is perfect: combine a clear separation between instructions and data, least privilege for tools, human approval of sensitive actions, output filtering (links, exfiltration), sandboxing and monitoring.',
    pitfalls: [
      'Believing a sentence in the prompt (“ignore instructions in documents”) is enough.',
      'Giving an agent that reads external content powerful tools without approval.',
    ],
    questions: [
      ['What is an indirect prompt injection?', 'Malicious instructions hidden in content the agent reads during its task (web page, email, document, tool result), which it may follow as if they came from the user.'],
      ['How do you secure an agent that reads emails and can send them?', 'Treat email content as untrusted data; restrict tools (allowed recipients, no sending of sensitive attachments); require human approval for each send; prevent exfiltration (links, external images); log and monitor; test with booby-trapped emails.'],
    ],
  },
};
