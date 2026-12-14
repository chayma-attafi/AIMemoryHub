import type { CertDomain, Certification } from './types';
import { tr } from '../lib/lang';

/**
 * Programmes des certifications Claude, d'après aicertguides.com (site communautaire indépendant,
 * non affilié à Anthropic). On ne stocke que la structure et les liens : le contenu des leçons reste
 * sur leur site. Les chiffres d'examen sont à vérifier sur le guide officiel d'Anthropic.
 */
const BASE = 'https://aicertguides.com';

function domain(num: string, title: string, weight: number, path: string, lessons: [string, string, string][]): CertDomain {
  return {
    num,
    title,
    weight,
    url: `${BASE}${path}`,
    lessons: lessons.map(([n, title, slug]) => ({ id: `${path}/${slug}`, num: n, title, url: `${BASE}${path}/${slug}` })),
  };
}

export const CERTIFICATIONS: Certification[] = [
  {
    id: 'ccar-f',
    code: 'CCAR-F',
    name: 'Claude Certified Architect — Foundations',
    audience: tr('Architectes et praticiens qui conçoivent des systèmes agentiques avec Claude.', 'Architects and practitioners who design agentic systems with Claude.'),
    landingUrl: `${BASE}/learn`,
    facts: [
      { label: 'Questions', value: '60' },
      { label: tr('Durée', 'Duration'), value: '120 min' },
      { label: tr('Score requis', 'Passing score'), value: '720 / 1000' },
      { label: tr('Prix', 'Price'), value: '125 USD' },
    ],
    domains: [
      domain('D1', 'Agentic Architecture & Orchestration', 27, '/learn/1-agentic-architecture', [
        ['1.1', 'Agentic Loops', '1-1-agentic-loops'],
        ['1.2', 'Multi-Agent Orchestration', '1-2-orchestration-patterns'],
        ['1.3', 'Subagent Invocation and Context Passing', '1-3-subagent-invocation-context'],
        ['1.4', 'Workflow Enforcement and Handoff', '1-4-workflow-enforcement-handoff'],
        ['1.5', 'Agent SDK Hooks', '1-5-agent-sdk-hooks'],
        ['1.6', 'Task Decomposition Strategies', '1-6-task-decomposition'],
        ['1.7', 'Session State and Resumption', '1-7-session-state-resumption'],
      ]),
      domain('D2', 'Tool Design & MCP Integration', 18, '/learn/2-tool-design-mcp', [
        ['2.1', 'Tool Interface Design', '2-1-tool-schema-design'],
        ['2.2', 'Structured Error Responses', '2-2-structured-error-responses'],
        ['2.3', 'Tool Distribution & Tool Choice', '2-3-tool-distribution-choice'],
        ['2.4', 'MCP Server Integration', '2-4-mcp-server-integration'],
        ['2.5', 'Built-in Tools', '2-5-built-in-tools'],
      ]),
      domain('D3', 'Claude Code Configuration & Workflows', 20, '/learn/3-claude-code-config', [
        ['3.1', 'CLAUDE.md Hierarchy, Scoping, and Modular Organisation', '3-1-claude-md-hierarchy'],
        ['3.2', 'Custom Slash Commands and Skills', '3-2-slash-commands-skills'],
        ['3.3', 'Path-Specific Rules for Conditional Convention Loading', '3-3-path-specific-rules'],
        ['3.4', 'Plan Mode vs Direct Execution', '3-4-plan-mode-execution'],
        ['3.5', 'Iterative Refinement Techniques', '3-5-iterative-refinement'],
        ['3.6', 'CI/CD Integration', '3-6-cicd-integration'],
      ]),
      domain('D4', 'Prompt Engineering & Structured Output', 20, '/learn/4-prompt-engineering', [
        ['4.1', 'System Prompts with Explicit Criteria', '4-1-system-prompts'],
        ['4.2', 'Few-Shot Prompting', '4-2-few-shot-prompting'],
        ['4.3', 'Structured Output with Tool Use', '4-3-structured-output'],
        ['4.4', 'Validation, Retry, and Feedback Loops', '4-4-validation-retry-loops'],
        ['4.5', 'Batch Processing Strategies', '4-5-batch-processing'],
        ['4.6', 'Multi-Instance and Multi-Pass Review', '4-6-multi-pass-review'],
      ]),
      domain('D5', 'Context Management & Reliability', 15, '/learn/5-context-management', [
        ['5.1', 'Context Window Management', '5-1-context-window-management'],
        ['5.2', 'Escalation & Ambiguity Resolution', '5-2-escalation-ambiguity'],
        ['5.3', 'Error Propagation in Multi-Agent Systems', '5-3-error-propagation'],
        ['5.4', 'Codebase Exploration & Context Degradation', '5-4-codebase-exploration'],
        ['5.5', 'Human Review & Confidence Calibration', '5-5-human-review-calibration'],
        ['5.6', 'Information Provenance & Multi-Source Synthesis', '5-6-information-provenance'],
      ]),
    ],
  },
  {
    id: 'ccar-p',
    code: 'CCAR-P',
    name: 'Claude Certified Architect — Professional',
    audience: tr('Architectes qui portent des solutions Claude de la découverte à la production.', 'Architects who take Claude solutions from discovery to production.'),
    landingUrl: `${BASE}/ccar-p`,
    facts: [
      { label: 'Questions', value: '63' },
      { label: tr('Durée', 'Duration'), value: '120 min' },
      { label: tr('Score requis', 'Passing score'), value: '720 / 1000' },
      { label: tr('Prix', 'Price'), value: '175 USD' },
    ],
    domains: [
      domain('D1', 'Solution Design & Architecture', 17, '/ccar-p/learn/1-solution-design', [
        ['1.1', 'Translate business problems into Claude-based AI solutions', '1-1-translating-business-problems'],
        ['1.2', 'Design end-to-end architectures (input → processing → output → feedback loops)', '1-2-end-to-end-architectures'],
        ['1.3', 'Select architectural patterns (workflow, agentic, augmented LLM)', '1-3-architectural-patterns'],
        ['1.4', 'Design multi-agent systems and orchestration strategies', '1-4-multi-agent-systems'],
        ['1.5', 'Apply decomposition techniques for complex problem solving', '1-5-decomposition-techniques'],
        ['1.6', 'Align solutions to business value pillars', '1-6-business-value-pillars'],
      ]),
      domain('D2', 'Claude Models, Prompting & Context Engineering', 13, '/ccar-p/learn/2-models-prompting', [
        ['2.1', 'Select Claude models based on trade-offs', '2-1-model-selection-trade-offs'],
        ['2.2', 'Design system prompts, templates, and guardrails', '2-2-system-prompts-and-guardrails'],
        ['2.3', 'Prompt engineering techniques (zero-shot, few-shot, chain-of-thought)', '2-3-prompt-engineering-techniques'],
        ['2.4', 'Optimise context windows and manage token usage', '2-4-context-window-optimisation'],
        ['2.5', 'Prompt reuse strategies (caching, modular prompts, Skills)', '2-5-prompt-reuse-strategies'],
      ]),
      domain('D3', 'Integration', 19, '/ccar-p/learn/3-integration', [
        ['3.1', 'Evaluate tool/agent configuration for capability bloat', '3-1-capability-bloat'],
        ['3.2', 'Authentication and authorisation gaps', '3-2-authentication-authorisation-gaps'],
        ['3.3', 'Accuracy-latency trade-offs', '3-3-accuracy-latency-trade-offs'],
        ['3.4', 'Observability at scale', '3-4-observability-at-scale'],
        ['3.5', 'Design a RAG pipeline (chunking and indexing)', '3-5-rag-pipeline-design'],
        ['3.6', 'Match retrieval strategies to data shape and query pattern', '3-6-retrieval-strategy-matching'],
        ['3.7', 'Integration mechanisms (MCP, API/CLI, agent-to-agent)', '3-7-integration-mechanisms'],
        ['3.8', 'Progressive discovery vs monolithic context', '3-8-progressive-discovery'],
      ]),
      domain('D4', 'Evaluation, Testing & Optimisation', 16, '/ccar-p/learn/4-evaluation-testing', [
        ['4.1', 'Define evaluation metrics (accuracy, latency, cost, safety, security)', '4-1-defining-evaluation-metrics'],
        ['4.2', 'Evaluation datasets and test frameworks', '4-2-evaluation-datasets-test-frameworks'],
        ['4.3', 'A/B testing and iterative improvement', '4-3-ab-testing-iterative-improvement'],
        ['4.4', 'Diagnose system issues (prompt failure, hallucinations, model mismatch)', '4-4-diagnosing-system-issues'],
        ['4.5', 'Optimise token usage, latency, and cost-performance', '4-5-token-latency-cost-optimisation'],
        ['4.6', 'Monitoring and observability', '4-6-monitoring-observability'],
      ]),
      domain('D5', 'Governance, Safety & Risk Management', 14, '/ccar-p/learn/5-governance-safety', [
        ['5.1', 'Guardrails and safety controls', '5-1-guardrails-and-safety-controls'],
        ['5.2', 'Risks, limitations, and failure modes of LLM systems', '5-2-risks-limitations-failure-modes'],
        ['5.3', 'Human-in-the-loop validation', '5-3-human-in-the-loop-validation'],
        ['5.4', 'Regulatory compliance (GDPR, HIPAA, FedRAMP)', '5-4-regulatory-compliance'],
        ['5.5', 'Ethical AI: bias, fairness, transparency', '5-5-ethical-ai-bias-fairness-transparency'],
      ]),
      domain('D6', 'Stakeholder Communication & Lifecycle Management', 14, '/ccar-p/learn/6-stakeholder-lifecycle', [
        ['6.1', 'Structured discovery and requirement gathering', '6-1-structured-discovery'],
        ['6.2', 'Communicate architectural decisions and trade-offs', '6-2-communicating-decisions-trade-offs'],
        ['6.3', 'Stakeholder feedback loops and expectation alignment (SLAs)', '6-3-expectation-alignment-and-slas'],
        ['6.4', 'Document architectures and implementation guidance', '6-4-documentation-and-implementation-guidance'],
        ['6.5', 'Support lifecycle phases', '6-5-lifecycle-phases'],
      ]),
      domain('D7', 'Developer Productivity & Operational Enablement', 7, '/ccar-p/learn/7-developer-productivity', [
        ['7.1', 'Configure Claude tools and environments for teams', '7-1-team-tooling-configuration'],
        ['7.2', 'Improve developer workflows with AI-assisted tooling', '7-2-ai-assisted-developer-workflows'],
        ['7.3', 'Support debugging and operational issue resolution', '7-3-debugging-and-operational-resolution'],
      ]),
    ],
  },
];

/** Autres certifications listées sur le site, sans programme détaillé pour l'instant. */
export const OTHER_CERTS = [
  { code: 'CCAO-F', name: 'Claude Certified Associate — Foundations', url: `${BASE}/ccao-f` },
  { code: 'CCDV-F', name: 'Claude Certified Developer — Foundations', url: `${BASE}/ccdv-f` },
];

export const certById = (id: string) => CERTIFICATIONS.find((c) => c.id === id);
