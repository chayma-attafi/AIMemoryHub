import type { Level } from '../data/types';
import { tr } from './lang';

export const LEVELS: Level[] = ['Beginner', 'Intermediate', 'Advanced'];

export const levelRank = (l: Level) => LEVELS.indexOf(l);

/** true si un contenu de niveau `content` convient à quelqu'un de niveau `user`. */
export const fitsLevel = (content: Level, user: Level) => levelRank(content) <= levelRank(user);

export const LEVEL_INFO: Record<Level, { short: string; pitch: string }> = {
  Beginner: { short: tr('Je découvre', 'New to it'), pitch: tr('Explications simples, analogies, uniquement l’essentiel.', 'Simple explanations, analogies, only the essentials.') },
  Intermediate: { short: tr('Je connais les bases', 'I know the basics'), pitch: tr('Mécanismes, formules, code et pièges classiques.', 'Mechanisms, formulas, code and classic pitfalls.') },
  Advanced: { short: tr('Je maîtrise', 'I master it'), pitch: tr('Détails d’implémentation, compromis, questions pointues.', 'Implementation details, trade-offs, sharp questions.') },
};

/**
 * Niveau de chaque concept. Ceux qui ne sont pas listés sont de niveau Débutant.
 */
const CONCEPT_LEVEL: Record<string, Level> = {
  // ML
  boosting: 'Intermediate',
  pca: 'Intermediate',
  'validation-croisee': 'Intermediate',
  regularisation: 'Intermediate',
  // DL
  backpropagation: 'Intermediate',
  optimiseurs: 'Intermediate',
  cnn: 'Intermediate',
  rnn: 'Intermediate',
  dropout: 'Intermediate',
  normalisation: 'Advanced',
  // Transformers
  'self-attention': 'Intermediate',
  'multi-head': 'Intermediate',
  'encodeur-decodeur': 'Intermediate',
  'positional-encoding': 'Advanced',
  // LLM
  sft: 'Intermediate',
  lora: 'Intermediate',
  'eval-llm': 'Intermediate',
  'scaling-laws': 'Advanced',
  'rlhf-dpo': 'Advanced',
  'kv-cache': 'Advanced',
  quantization: 'Advanced',
  // RAG
  'recherche-semantique': 'Intermediate',
  'vector-db': 'Intermediate',
  'eval-rag': 'Intermediate',
  'hybrid-search': 'Advanced',
  reranking: 'Advanced',
  // Agentic
  'workflows-vs-agents': 'Intermediate',
  planification: 'Intermediate',
  memoire: 'Intermediate',
  mcp: 'Intermediate',
  'multi-agents': 'Advanced',
  // Harness
  'context-engineering': 'Intermediate',
  'hooks-permissions': 'Intermediate',
  subagents: 'Intermediate',
  'skills-claude-md': 'Intermediate',
  sandboxing: 'Advanced',
  'eval-harness': 'Advanced',
  // MLOps
  observabilite: 'Intermediate',
  'couts-latence': 'Intermediate',
  'prompt-injection': 'Intermediate',
  'eval-production': 'Advanced',
};

export const conceptLevel = (slug: string): Level => CONCEPT_LEVEL[slug] ?? 'Beginner';
