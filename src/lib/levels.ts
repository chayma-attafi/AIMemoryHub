import type { Level } from '../data/types';

export const LEVELS: Level[] = ['Débutant', 'Intermédiaire', 'Avancé'];

export const levelRank = (l: Level) => LEVELS.indexOf(l);

/** true si un contenu de niveau `content` convient à quelqu'un de niveau `user`. */
export const fitsLevel = (content: Level, user: Level) => levelRank(content) <= levelRank(user);

export const LEVEL_INFO: Record<Level, { short: string; pitch: string }> = {
  Débutant: { short: 'Je découvre', pitch: 'Explications simples, analogies, uniquement l’essentiel.' },
  Intermédiaire: { short: 'Je connais les bases', pitch: 'Mécanismes, formules, code et pièges classiques.' },
  Avancé: { short: 'Je maîtrise', pitch: 'Détails d’implémentation, compromis, questions pointues.' },
};

/**
 * Niveau de chaque concept. Ceux qui ne sont pas listés sont de niveau Débutant.
 */
const CONCEPT_LEVEL: Record<string, Level> = {
  // ML
  boosting: 'Intermédiaire',
  pca: 'Intermédiaire',
  'validation-croisee': 'Intermédiaire',
  regularisation: 'Intermédiaire',
  // DL
  backpropagation: 'Intermédiaire',
  optimiseurs: 'Intermédiaire',
  cnn: 'Intermédiaire',
  rnn: 'Intermédiaire',
  dropout: 'Intermédiaire',
  normalisation: 'Avancé',
  // Transformers
  'self-attention': 'Intermédiaire',
  'multi-head': 'Intermédiaire',
  'encodeur-decodeur': 'Intermédiaire',
  'positional-encoding': 'Avancé',
  // LLM
  sft: 'Intermédiaire',
  lora: 'Intermédiaire',
  'eval-llm': 'Intermédiaire',
  'scaling-laws': 'Avancé',
  'rlhf-dpo': 'Avancé',
  'kv-cache': 'Avancé',
  quantization: 'Avancé',
  // RAG
  'recherche-semantique': 'Intermédiaire',
  'vector-db': 'Intermédiaire',
  'eval-rag': 'Intermédiaire',
  'hybrid-search': 'Avancé',
  reranking: 'Avancé',
  // Agentic
  'workflows-vs-agents': 'Intermédiaire',
  planification: 'Intermédiaire',
  memoire: 'Intermédiaire',
  mcp: 'Intermédiaire',
  'multi-agents': 'Avancé',
  // Harness
  'context-engineering': 'Intermédiaire',
  'hooks-permissions': 'Intermédiaire',
  subagents: 'Intermédiaire',
  'skills-claude-md': 'Intermédiaire',
  sandboxing: 'Avancé',
  'eval-harness': 'Avancé',
  // MLOps
  observabilite: 'Intermédiaire',
  'couts-latence': 'Intermédiaire',
  'prompt-injection': 'Intermédiaire',
  'eval-production': 'Avancé',
};

export const conceptLevel = (slug: string): Level => CONCEPT_LEVEL[slug] ?? 'Débutant';
