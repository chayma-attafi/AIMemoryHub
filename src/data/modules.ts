import { tr } from '../lib/lang';
import { MODULES_EN } from './modules.en';
import type { Module } from './types';

const c = (slug: string, title: string, def: string) => ({ slug, title, def });

/** La carte des connaissances, dans l'ordre du parcours. Chaque concept a une définition en une phrase. */
const MODULES_FR: Module[] = [
  {
    id: 'fondations',
    num: '00',
    name: 'Fondations',
    tagline: 'Les maths et les outils sans lesquels rien ne tient.',
    concepts: [
      c('algebre-lineaire', 'Algèbre linéaire', 'Les données sont des vecteurs, les modèles des matrices : le produit scalaire mesure la similarité.'),
      c('probabilites', 'Probabilités et statistiques', "Modéliser l'incertitude : distributions, espérance, variance, Bayes, vraisemblance."),
      c('gradient', 'Gradient et règle de la chaîne', 'Le gradient indique la direction de plus forte hausse ; la règle de la chaîne dérive les fonctions composées.'),
      c('descente-gradient', 'Descente de gradient', 'Avancer à petits pas dans le sens opposé au gradient pour faire baisser la perte.'),
      c('python-numpy', 'Python, NumPy, Pandas', 'Les outils de base : calcul vectorisé (NumPy) et tables de données (Pandas).'),
    ],
  },
  {
    id: 'ml',
    num: '01',
    name: 'Machine Learning',
    tagline: 'Apprendre une fonction à partir de données.',
    concepts: [
      c('regression', 'Régression linéaire et logistique', 'Prédire un nombre (linéaire) ou une probabilité de classe (logistique, via la sigmoïde).'),
      c('arbres', 'Arbres et forêts aléatoires', 'Des questions oui/non successives ; une forêt moyenne beaucoup d’arbres pour réduire la variance.'),
      c('boosting', 'Gradient boosting', 'Des arbres faibles ajoutés un à un, chacun corrigeant les erreurs des précédents.'),
      c('clustering', 'Clustering (k-means)', 'Regrouper sans étiquettes : k centres, chaque point rejoint le plus proche.'),
      c('pca', 'PCA', 'Projeter les données sur les axes de plus grande variance pour réduire les dimensions.'),
      c('metriques', "Métriques d'évaluation", 'Accuracy, précision, rappel, F1, AUC, RMSE : choisir selon le coût des erreurs.'),
      c('biais-variance', 'Biais-variance', 'Trop simple = biais (underfit), trop complexe = variance (overfit) : trouver l’équilibre.'),
      c('validation-croisee', 'Validation croisée', 'Entraîner et tester sur k découpages différents pour une estimation fiable.'),
      c('regularisation', 'Régularisation', 'Pénaliser la complexité (L1, L2) pour généraliser au lieu de mémoriser.'),
    ],
  },
  {
    id: 'dl',
    num: '02',
    name: 'Deep Learning',
    tagline: 'Des réseaux de neurones entraînés par gradient.',
    concepts: [
      c('mlp', 'Perceptron et MLP', 'Des couches de neurones : somme pondérée puis non-linéarité, empilées.'),
      c('backpropagation', 'Backpropagation', "La règle de la chaîne appliquée de la sortie vers l'entrée pour obtenir tous les gradients."),
      c('activations', "Fonctions d'activation", 'ReLU, GELU, sigmoïde : la non-linéarité qui permet d’apprendre des fonctions complexes.'),
      c('optimiseurs', 'Optimiseurs (SGD, Adam)', 'SGD suit le gradient ; Adam adapte le pas de chaque poids grâce aux moments.'),
      c('cnn', 'CNN', 'Des filtres glissants qui détectent des motifs locaux : bords, textures, objets.'),
      c('rnn', 'RNN et LSTM', 'Lire une séquence pas à pas avec un état caché ; le LSTM retient mieux le long terme.'),
      c('normalisation', 'BatchNorm / LayerNorm', 'Recentrer et réduire les activations pour un entraînement stable et rapide.'),
      c('dropout', 'Dropout', 'Éteindre des neurones au hasard pendant l’entraînement pour éviter l’overfitting.'),
    ],
  },
  {
    id: 'transformers',
    num: '03',
    name: 'Transformers',
    tagline: "L'architecture derrière tous les LLM.",
    concepts: [
      c('tokenisation', 'Tokenisation', 'Découper le texte en sous-mots fréquents (BPE) ; le modèle ne voit que des ids.'),
      c('embeddings', 'Embeddings', 'Chaque token devient un vecteur ; les sens proches ont des vecteurs proches.'),
      c('self-attention', 'Self-Attention', 'Chaque token pondère tous les autres selon leur pertinence : softmax(QKᵀ/√d)·V.'),
      c('multi-head', 'Multi-Head Attention', 'Plusieurs attentions en parallèle, chacune spécialisée dans un type de relation.'),
      c('positional-encoding', 'Encodage de position', "Injecter l'ordre des tokens, que l'attention seule ignore (sinus, RoPE)."),
      c('encodeur-decodeur', 'Encodeur vs décodeur', 'L’encodeur (BERT) comprend tout le texte ; le décodeur (GPT) génère token par token.'),
    ],
  },
  {
    id: 'llm',
    num: '04',
    name: 'LLM',
    tagline: 'Pré-entraîner, aligner et servir un modèle de langage.',
    concepts: [
      c('pretraining', 'Pré-entraînement', 'Prédire le token suivant sur d’énormes corpus : la source des connaissances.'),
      c('scaling-laws', 'Scaling laws', 'La perte baisse de façon prévisible avec plus de paramètres, de données et de calcul.'),
      c('sft', 'Fine-tuning (SFT)', 'Fine-tuner sur des paires instruction → réponse pour obtenir un assistant.'),
      c('lora', 'LoRA et QLoRA', "N'entraîner que deux petites matrices de faible rang ajoutées aux poids gelés."),
      c('rlhf-dpo', 'RLHF et DPO', 'Aligner sur les préférences humaines : modèle de récompense + RL, ou DPO directement.'),
      c('sampling', 'Échantillonnage', 'La température règle l’aléa ; top-p écarte les tokens improbables.'),
      c('kv-cache', 'KV cache', 'Garder les clés et valeurs déjà calculées pour ne pas tout recalculer à chaque token.'),
      c('quantization', 'Quantization', 'Stocker les poids en 8 ou 4 bits : moins de mémoire, inférence plus rapide.'),
      c('prompting', 'Prompt engineering', 'Instructions claires, exemples, structure : obtenir le bon comportement sans entraîner.'),
      c('hallucinations', 'Hallucinations', 'Du plausible mais faux ; on limite avec des sources (RAG) et de la vérification.'),
      c('eval-llm', 'Évaluation des LLM', 'Benchmarks, jeux de test métier, LLM-as-judge et évaluation humaine.'),
    ],
  },
  {
    id: 'rag',
    num: '05',
    name: 'RAG',
    tagline: 'Donner au modèle les bons documents au bon moment.',
    concepts: [
      c('rag', 'Pipeline RAG', 'Chercher les bons passages puis les donner au modèle pour une réponse sourcée.'),
      c('chunking', 'Chunking', 'Découper les documents en morceaux de bonne taille, avec chevauchement et métadonnées.'),
      c('recherche-semantique', 'Recherche sémantique', 'Comparer le sens grâce à la similarité cosinus entre embeddings.'),
      c('vector-db', 'Bases vectorielles', 'Un index qui retrouve vite les vecteurs les plus proches (ANN, HNSW).'),
      c('hybrid-search', 'Recherche hybride', 'Combiner mots exacts (BM25) et sens (vecteurs) pour mieux retrouver.'),
      c('reranking', 'Reranking', 'Un modèle plus précis réordonne les candidats avant de les donner au LLM.'),
      c('eval-rag', 'Évaluer un RAG', 'Mesurer séparément la recherche (recall@k) et la réponse (fidélité, pertinence).'),
    ],
  },
  {
    id: 'agentic',
    num: '06',
    name: 'Agentic AI',
    tagline: 'Des LLM qui raisonnent, agissent et utilisent des outils.',
    concepts: [
      c('boucle-agentique', 'Boucle agentique (ReAct)', "Penser → agir → observer, en boucle jusqu'à la fin de la tâche."),
      c('tool-use', 'Tool use', 'Le modèle demande un outil avec des arguments JSON ; le code l’exécute et renvoie le résultat.'),
      c('workflows-vs-agents', 'Workflows vs agents', 'Workflow : chemin fixé par le code. Agent : le modèle choisit ses étapes.'),
      c('planification', 'Planification', 'Découper un objectif en sous-tâches ordonnées, avant ou pendant l’exécution.'),
      c('memoire', "Mémoire d'agent", 'Court terme = le contexte ; long terme = notes, fichiers ou base externe.'),
      c('multi-agents', 'Multi-agents', 'Un orchestrateur délègue à des agents spécialisés et combine leurs résultats.'),
      c('mcp', 'MCP', 'Un protocole standard pour brancher outils et données sur n’importe quel client LLM.'),
    ],
  },
  {
    id: 'harness',
    num: '07',
    name: 'Agent Harness',
    tagline: 'Tout le code autour du modèle qui en fait un agent fiable.',
    concepts: [
      c('agent-harness', "Qu'est-ce qu'un harness ?", 'Le code autour du modèle : boucle, outils, contexte, permissions, état.'),
      c('context-engineering', 'Context engineering', 'Mettre le minimum d’informations utiles dans la fenêtre ; compacter quand elle se remplit.'),
      c('hooks-permissions', 'Hooks et permissions', 'Des règles déterministes avant et après les actions : autoriser, demander ou bloquer.'),
      c('subagents', 'Subagents', 'Des agents enfants avec leur propre contexte, qui ne renvoient qu’un résumé.'),
      c('skills-claude-md', 'Skills et CLAUDE.md', 'Instructions chargées à chaque session (CLAUDE.md) ou à la demande (skills).'),
      c('sandboxing', 'Sandboxing', "Isoler l'exécution (fichiers, réseau) pour limiter les dégâts possibles."),
      c('eval-harness', "Harness d'évaluation", 'Faire tourner un modèle ou un agent sur des tâches et le noter automatiquement.'),
    ],
  },
  {
    id: 'mlops',
    num: '08',
    name: 'MLOps & Production',
    tagline: 'Déployer, surveiller et faire tenir en production.',
    concepts: [
      c('serving', 'Serving', 'Exposer le modèle derrière une API : batching, GPU, mise à l’échelle.'),
      c('observabilite', 'Observabilité', 'Logs, traces, métriques et détection de la dérive des données.'),
      c('couts-latence', 'Coûts et latence', 'Choix du modèle, cache, batch, streaming : arbitrer qualité, coût et vitesse.'),
      c('eval-production', 'Évaluation en production', 'A/B tests, retours utilisateurs et jeux de régression en continu.'),
      c('prompt-injection', 'Prompt injection', 'Des instructions cachées dans les données détournent le modèle : isoler, limiter les droits.'),
    ],
  },
];

export const MODULES: Module[] = tr(MODULES_FR, MODULES_EN);

export const moduleById = (id: string) => MODULES.find((m) => m.id === id);

export const ALL_CONCEPT_REFS = MODULES.flatMap((m) => m.concepts.map((ref) => ({ ...ref, module: m.id })));

export const conceptRef = (slug: string) => ALL_CONCEPT_REFS.find((r) => r.slug === slug);
