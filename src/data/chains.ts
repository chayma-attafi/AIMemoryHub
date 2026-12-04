/**
 * La chaîne mémo de chaque chapitre : 5 ou 6 maillons à retenir dans l'ordre,
 * et une phrase-clé courte. C'est ce qu'on voit en premier, le texte vient après.
 */
export interface ChainLink {
  icon: string;
  /** Un ou deux mots. */
  word: string;
  /** Trois ou quatre mots au maximum. */
  hint: string;
  /** Concept ouvert au clic. */
  slug?: string;
}

export interface MemoChain {
  /** La phrase à se répéter. */
  mnemonic: string;
  links: ChainLink[];
  /** La chaîne recommence (boucle). */
  loop?: string;
}

export const CHAINS: Record<string, MemoChain> = {
  fondations: {
    mnemonic: 'Des vecteurs, une erreur, une pente, un petit pas.',
    links: [
      { icon: '🔢', word: 'Vecteurs', hint: 'tout devient nombres', slug: 'algebre-lineaire' },
      { icon: '🎲', word: 'Probabilités', hint: 'mesurer le doute', slug: 'probabilites' },
      { icon: '🎯', word: 'Perte', hint: "l'erreur à réduire", slug: 'descente-gradient' },
      { icon: '⛰️', word: 'Gradient', hint: 'la pente', slug: 'gradient' },
      { icon: '👣', word: 'Petit pas', hint: 'θ ← θ − η·∇L', slug: 'descente-gradient' },
    ],
    loop: 'on répète jusqu’au fond de la vallée',
  },
  ml: {
    mnemonic: 'Apprendre sur le passé, réussir sur le nouveau.',
    links: [
      { icon: '📊', word: 'Données', hint: 'exemples + réponses', slug: 'validation-croisee' },
      { icon: '🧩', word: 'Modèle', hint: 'une fonction f(x)', slug: 'regression' },
      { icon: '⚖️', word: 'Biais / variance', hint: 'ni trop simple, ni par cœur', slug: 'biais-variance' },
      { icon: '🔧', word: 'Régulariser', hint: 'freiner le par-cœur', slug: 'regularisation' },
      { icon: '✅', word: 'Tester', hint: 'sur des données neuves', slug: 'metriques' },
    ],
  },
  dl: {
    mnemonic: 'En avant pour prédire, en arrière pour corriger.',
    links: [
      { icon: '🧱', word: 'Couches', hint: 'neurones empilés', slug: 'mlp' },
      { icon: '⚡', word: 'Activation', hint: 'casser la ligne droite', slug: 'activations' },
      { icon: '➡️', word: 'Forward', hint: 'calculer la prédiction', slug: 'mlp' },
      { icon: '⬅️', word: 'Backprop', hint: "remonter l'erreur", slug: 'backpropagation' },
      { icon: '🏃', word: 'Optimiseur', hint: 'Adam met à jour', slug: 'optimiseurs' },
    ],
    loop: 'un batch après l’autre',
  },
  transformers: {
    mnemonic: 'Découper, placer, se regarder, prédire.',
    links: [
      { icon: '✂️', word: 'Tokens', hint: 'texte en morceaux', slug: 'tokenisation' },
      { icon: '📍', word: 'Embeddings', hint: 'sens + position', slug: 'embeddings' },
      { icon: '👀', word: 'Attention', hint: 'chaque mot regarde les autres', slug: 'self-attention' },
      { icon: '🧠', word: 'Couches × N', hint: 'attention + MLP', slug: 'multi-head' },
      { icon: '🔮', word: 'Token suivant', hint: 'une probabilité par mot', slug: 'encodeur-decodeur' },
    ],
  },
  llm: {
    mnemonic: 'Tout lire, apprendre à répondre, apprendre à bien répondre.',
    links: [
      { icon: '📚', word: 'Pré-entraînement', hint: 'prédire le mot suivant', slug: 'pretraining' },
      { icon: '🎓', word: 'SFT', hint: 'imiter de bonnes réponses', slug: 'sft' },
      { icon: '👍', word: 'Préférences', hint: 'RLHF / DPO', slug: 'rlhf-dpo' },
      { icon: '💬', word: 'Prompt', hint: 'bien briefer', slug: 'prompting' },
      { icon: '🎲', word: 'Génération', hint: 'température, top-p', slug: 'sampling' },
    ],
  },
  rag: {
    mnemonic: 'Chercher avant de répondre.',
    links: [
      { icon: '📄', word: 'Découper', hint: 'documents en chunks', slug: 'chunking' },
      { icon: '🗂️', word: 'Indexer', hint: 'embeddings stockés', slug: 'vector-db' },
      { icon: '🔍', word: 'Chercher', hint: 'mots + sens', slug: 'hybrid-search' },
      { icon: '🥇', word: 'Reclasser', hint: 'garder les meilleurs', slug: 'reranking' },
      { icon: '✍️', word: 'Répondre', hint: 'avec les sources', slug: 'rag' },
    ],
  },
  agentic: {
    mnemonic: 'Penser, agir, observer… et recommencer.',
    links: [
      { icon: '🎯', word: 'Objectif', hint: 'ce qu’on veut obtenir', slug: 'workflows-vs-agents' },
      { icon: '🤔', word: 'Penser', hint: 'choisir l’étape', slug: 'planification' },
      { icon: '🛠️', word: 'Agir', hint: 'appeler un outil', slug: 'tool-use' },
      { icon: '👁️', word: 'Observer', hint: 'lire le résultat', slug: 'boucle-agentique' },
      { icon: '🗃️', word: 'Mémoriser', hint: 'garder l’utile', slug: 'memoire' },
    ],
    loop: 'jusqu’à ce que l’objectif soit atteint',
  },
  harness: {
    mnemonic: 'Le modèle pense, le harness agit et protège.',
    links: [
      { icon: '🧠', word: 'Modèle', hint: 'le cerveau', slug: 'agent-harness' },
      { icon: '📦', word: 'Contexte', hint: 'le bon contenu, au bon moment', slug: 'context-engineering' },
      { icon: '📘', word: 'Instructions', hint: 'CLAUDE.md, skills', slug: 'skills-claude-md' },
      { icon: '🔐', word: 'Garde-fous', hint: 'permissions, hooks', slug: 'hooks-permissions' },
      { icon: '👥', word: 'Subagents', hint: 'déléguer, résumer', slug: 'subagents' },
      { icon: '📏', word: 'Évaluer', hint: 'mesurer chaque version', slug: 'eval-harness' },
    ],
  },
  mlops: {
    mnemonic: 'Déployer, surveiller, corriger, en boucle.',
    links: [
      { icon: '🚀', word: 'Déployer', hint: 'derrière une API', slug: 'serving' },
      { icon: '📈', word: 'Surveiller', hint: 'traces, qualité, dérive', slug: 'observabilite' },
      { icon: '💰', word: 'Optimiser', hint: 'coût et latence', slug: 'couts-latence' },
      { icon: '🛡️', word: 'Sécuriser', hint: 'prompt injection', slug: 'prompt-injection' },
      { icon: '🧪', word: 'Évaluer', hint: 'tests de régression', slug: 'eval-production' },
    ],
    loop: 'chaque échec devient un test',
  },
};
