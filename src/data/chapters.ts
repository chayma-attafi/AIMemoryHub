import { LANG } from '../lib/lang';
import { CHAPTERS_EN } from './chapters.en';

/**
 * Le résumé visuel de chaque chapitre (un chapitre = un module de modules.ts).
 * x / y : position du chapitre dans la constellation (viewBox 1400 × 820).
 */
export interface Chapter {
  id: string;
  short: string;
  /** Couleur sur fond clair (graphe, cartes). */
  color: string;
  /** Couleur sur fond sombre (schémas, en-tête du chapitre). */
  light: string;
  x: number;
  y: number;
  oneLiner: string;
  summary: string;
  analogy: string;
  keyIdeas: { t: string; d: string }[];
  interview: string[];
}

const CHAPTERS_FR: Chapter[] = [
  {
    id: 'fondations',
    short: 'Fondations',
    color: '#64748B',
    light: '#94A3B8',
    x: 207,
    y: 610,
    oneLiner: "Les maths de toute l'IA : des vecteurs pour représenter, des dérivées pour apprendre.",
    summary:
      "Tout modèle d'IA manipule des vecteurs et des matrices, mesure l'incertitude avec des probabilités, et apprend en faisant baisser une erreur grâce au gradient. Si tu comprends le produit scalaire, la règle de la chaîne et la descente de gradient, tu comprends le moteur de tout le reste du parcours.",
    analogy:
      'Le gradient, c’est la pente sous tes pieds dans le brouillard : pour descendre au fond de la vallée, tu fais un pas dans le sens où ça descend le plus.',
    keyIdeas: [
      { t: 'Tout est vecteur', d: 'Un mot, une image, un utilisateur : tout devient une liste de nombres. Deux vecteurs proches = deux choses semblables.' },
      { t: 'Le produit scalaire', d: "L'opération reine de l'IA : elle mesure la similarité et se cache dans chaque couche et dans l'attention." },
      { t: 'Apprendre = minimiser', d: "On définit une perte (l'erreur) et on ajuste les paramètres pour la faire baisser." },
      { t: 'La règle de la chaîne', d: 'Elle dérive une fonction composée de milliers d’étapes : c’est la base de la backpropagation.' },
    ],
    interview: [
      'La descente de gradient met à jour θ ← θ − η·∇L ; le learning rate η règle la taille du pas.',
      'La similarité cosinus (produit scalaire normalisé) sert à comparer des embeddings.',
      'Bayes : P(A|B) = P(B|A)·P(A) / P(B).',
    ],
  },
  {
    id: 'ml',
    short: 'Machine Learning',
    color: '#0284C7',
    light: '#38BDF8',
    x: 366,
    y: 410,
    oneLiner: "Apprendre une règle à partir d'exemples, au lieu de la programmer à la main.",
    summary:
      "En apprentissage supervisé, on montre au modèle des exemples avec la bonne réponse, et il apprend une fonction qui marche sur des données nouvelles. En non supervisé, il cherche une structure sans étiquettes (groupes, axes principaux). Tout l'enjeu est de généraliser : un modèle qui récite ses données d'entraînement ne sert à rien.",
    analogy:
      'Comme un élève : apprendre par cœur les exercices corrigés (overfitting) ne suffit pas, il faut comprendre la méthode pour réussir avec de nouveaux exercices.',
    keyIdeas: [
      { t: 'Supervisé ou non', d: 'Avec étiquettes : régression (un nombre) ou classification (une classe). Sans : clustering, réduction de dimension.' },
      { t: 'Train / validation / test', d: 'On apprend sur le train, on règle sur la validation, on mesure une seule fois sur le test.' },
      { t: 'Biais-variance', d: 'Trop simple = sous-apprentissage. Trop complexe = sur-apprentissage. On cherche le juste milieu.' },
      { t: 'Les bonnes métriques', d: "L'accuracy trompe sur des données déséquilibrées : regarder précision, rappel, F1, AUC." },
    ],
    interview: [
      'Précision = parmi mes prédictions positives, combien sont justes. Rappel = parmi les vrais positifs, combien j’en trouve.',
      'Sur des données tabulaires, le gradient boosting (XGBoost, LightGBM) est souvent le meilleur point de départ.',
      'Une fuite de données (data leakage) donne d’excellents scores en test… et un modèle inutile en production.',
    ],
  },
  {
    id: 'dl',
    short: 'Deep Learning',
    color: '#4F46E5',
    light: '#818CF8',
    x: 524,
    y: 620,
    oneLiner: 'Empiler des couches de neurones pour apprendre automatiquement les bonnes représentations.',
    summary:
      'Un réseau de neurones enchaîne des couches : une somme pondérée, puis une non-linéarité. Les premières couches détectent des motifs simples, les suivantes des concepts de plus en plus abstraits. On l’entraîne avec la backpropagation, qui calcule le gradient de l’erreur pour chaque poids, et un optimiseur comme Adam.',
    analogy:
      'Une chaîne d’usine : chaque poste transforme un peu la pièce. Quand le produit final est raté, chaque poste reçoit un retour sur sa part de responsabilité et s’ajuste.',
    keyIdeas: [
      { t: 'Forward', d: 'Les données traversent les couches pour produire une prédiction, puis une perte.' },
      { t: 'Backward', d: "La backprop renvoie l'erreur de la sortie vers l'entrée et donne le gradient de chaque poids." },
      { t: 'Non-linéarité', d: 'Sans activation (ReLU, GELU), empiler des couches reviendrait à une seule couche linéaire.' },
      { t: 'Architectures', d: 'CNN pour les images, RNN/LSTM pour les séquences, puis les Transformers.' },
    ],
    interview: [
      'Les connexions résiduelles et la normalisation permettent d’entraîner des réseaux très profonds.',
      'Le dropout et l’early stopping sont des régularisations simples contre l’overfitting.',
      'Adam combine momentum et pas adaptatif par paramètre : c’est l’optimiseur par défaut.',
    ],
  },
  {
    id: 'transformers',
    short: 'Transformers',
    color: '#9333EA',
    light: '#C084FC',
    x: 682,
    y: 400,
    oneLiner: "L'architecture où chaque mot regarde tous les autres : la base de tous les LLM.",
    summary:
      "Le texte est découpé en tokens, chacun transformé en vecteur (embedding) auquel on ajoute sa position. Puis des blocs répètent deux étapes : l'attention, où chaque token va chercher l'information utile chez les autres, et un petit réseau appliqué à chaque token. Tout se calcule en parallèle, ce qui permet d'entraîner sur des quantités énormes de texte.",
    analogy:
      'Une réunion où, avant de parler, chacun écoute tout le monde, mais prête surtout attention aux personnes qui parlent de son sujet.',
    keyIdeas: [
      { t: 'Tokens et embeddings', d: "Le texte devient une suite d'ids, puis de vecteurs qui encodent le sens." },
      { t: 'Attention', d: 'Query, Key, Value : chaque token pondère les autres selon leur pertinence.' },
      { t: 'Multi-head', d: 'Plusieurs attentions en parallèle capturent différents types de liens.' },
      { t: 'Encodeur ou décodeur', d: 'BERT lit tout pour comprendre ; GPT génère un token après l’autre avec un masque causal.' },
    ],
    interview: [
      'On divise par √d pour que la softmax ne sature pas quand la dimension est grande.',
      "L'attention coûte O(n²) en longueur de séquence : c'est la limite des très longs contextes.",
      'Contrairement aux RNN, le Transformer traite toute la séquence en parallèle à l’entraînement.',
    ],
  },
  {
    id: 'llm',
    short: 'LLM',
    color: '#DB2777',
    light: '#F472B6',
    x: 841,
    y: 600,
    oneLiner: 'Un Transformer géant entraîné à prédire le token suivant, puis aligné pour devenir un assistant.',
    summary:
      'Un LLM acquiert ses connaissances en prédisant le token suivant sur une immense quantité de texte (pré-entraînement). Il est ensuite fine-tuné sur des exemples d’instructions (SFT), puis aligné sur les préférences humaines (RLHF ou DPO). À l’usage, il génère token par token en tirant dans une distribution de probabilités.',
    analogy:
      'Le pré-entraînement, c’est lire toute une bibliothèque. Le SFT, c’est apprendre le métier d’assistant. L’alignement, c’est apprendre ce que les gens trouvent utile et sûr.',
    keyIdeas: [
      { t: 'Pré-entraînement', d: 'Prédire le token suivant : c’est là que le modèle acquiert langue, faits et raisonnement.' },
      { t: 'Fine-tuning et LoRA', d: 'Spécialiser le modèle ; LoRA n’entraîne qu’une infime partie des paramètres.' },
      { t: 'Alignement', d: 'RLHF ou DPO rendent les réponses utiles, honnêtes et sûres.' },
      { t: 'Inférence', d: 'Température, top-p, KV cache et quantization règlent qualité, vitesse et coût.' },
    ],
    interview: [
      'Température basse = réponses plus déterministes ; haute = plus variées.',
      'Le fine-tuning change le comportement ; pour ajouter des connaissances à jour, on préfère le RAG.',
      'Les hallucinations viennent de ce que le modèle optimise le plausible, pas le vrai.',
    ],
  },
  {
    id: 'rag',
    short: 'RAG',
    color: '#EA580C',
    light: '#FB923C',
    x: 990,
    y: 360,
    oneLiner: "Chercher les bons documents, puis demander au modèle de répondre à partir d'eux.",
    summary:
      'Un LLM ne connaît que ses données d’entraînement. Le RAG lui donne accès à tes documents : on les découpe en chunks, on les transforme en embeddings et on les indexe. À chaque question, on récupère les passages les plus proches, on les place dans le prompt, et le modèle répond en citant ses sources.',
    analogy: 'Un examen à livre ouvert : la qualité de la réponse dépend surtout de ta capacité à trouver la bonne page.',
    keyIdeas: [
      { t: 'Indexation', d: 'Découper, vectoriser et stocker les documents avec leurs métadonnées.' },
      { t: 'Recherche', d: 'Similarité vectorielle + mots exacts (BM25), puis reranking des meilleurs candidats.' },
      { t: 'Génération ancrée', d: 'Le modèle répond uniquement à partir des passages fournis et cite ses sources.' },
      { t: 'Évaluation', d: 'Mesurer séparément la recherche (recall@k) et la réponse (fidélité, pertinence).' },
    ],
    interview: [
      'RAG pour des connaissances qui changent ; fine-tuning pour un comportement ou un format.',
      'La taille des chunks est un compromis : trop gros = bruit, trop petits = contexte perdu.',
      'Si la réponse est fausse, vérifie d’abord si le bon passage a été retrouvé.',
    ],
  },
  {
    id: 'agentic',
    short: 'Agentic AI',
    color: '#B45309',
    light: '#FACC15',
    x: 1026,
    y: 660,
    oneLiner: 'Un LLM qui agit en boucle : il réfléchit, utilise des outils, observe et recommence.',
    summary:
      'Un agent reçoit un objectif et une liste d’outils (recherche, code, API…). À chaque tour, il choisit une action, le code l’exécute, et le résultat revient dans son contexte. Il s’arrête quand la tâche est finie. Quand les étapes sont connues à l’avance, un workflow fixe est souvent plus simple et plus fiable qu’un agent.',
    analogy:
      'Un stagiaire autonome : tu lui donnes un objectif et des accès, il essaie, regarde le résultat et ajuste, au lieu de suivre une recette figée.',
    keyIdeas: [
      { t: 'La boucle', d: 'Penser → agir → observer, jusqu’à la réponse finale (pattern ReAct).' },
      { t: 'Tool use', d: "Le modèle produit un appel d'outil structuré (JSON) ; le code l'exécute." },
      { t: 'Workflow ou agent ?', d: 'Chemin fixé par le code = workflow. Le modèle choisit ses étapes = agent.' },
      { t: 'MCP', d: 'Un standard pour brancher outils et données sur n’importe quel client LLM.' },
    ],
    interview: [
      'Commencer simple ; n’ajouter de l’autonomie que si elle améliore vraiment les résultats.',
      'Des outils peu nombreux, bien nommés et bien décrits comptent souvent plus que le prompt.',
      'En production : limite d’étapes, logs de chaque action, validation humaine des actions sensibles.',
    ],
  },
  {
    id: 'harness',
    short: 'Harness',
    color: '#059669',
    light: '#34D399',
    x: 1202,
    y: 520,
    oneLiner: 'Tout le code autour du modèle qui transforme un LLM en agent fiable.',
    summary:
      'Le modèle ne fait que proposer la prochaine action. Le harness fait le reste : il tourne la boucle, exécute les outils, applique les permissions, gère le contexte qui se remplit, sauvegarde l’état et déclenche des hooks. Claude Code et le Claude Agent SDK sont des harness : avec le même modèle, un meilleur harness donne un meilleur agent.',
    analogy: 'Le modèle est le moteur, le harness est la voiture : volant, freins, tableau de bord et réservoir.',
    keyIdeas: [
      { t: 'Boucle et outils', d: "Appeler le modèle, exécuter ses appels d'outils, lui renvoyer les résultats." },
      { t: 'Le contexte', d: 'Charger le minimum utile, compacter quand la fenêtre se remplit, prendre des notes.' },
      { t: 'Le contrôle', d: 'Permissions, sandbox et hooks rendent le comportement sûr et prévisible.' },
      { t: 'La délégation', d: 'Des subagents explorent dans leur propre contexte et ne renvoient qu’un résumé.' },
    ],
    interview: [
      'Le harness fait souvent la différence entre deux agents qui utilisent le même modèle.',
      'Les hooks rendent certaines règles déterministes au lieu de dépendre du modèle.',
      'Pour une tâche longue : compaction, fichiers de progression et subagents.',
    ],
  },
  {
    id: 'mlops',
    short: 'MLOps',
    color: '#DC2626',
    light: '#F87171',
    x: 1193,
    y: 170,
    oneLiner: 'Mettre un modèle en production et le garder fiable dans le temps.',
    summary:
      'Un modèle utile doit être déployé derrière une API, surveillé et amélioré en continu. Les données réelles changent (dérive), les coûts et la latence comptent, et chaque nouvelle version doit être évaluée avant d’être livrée. Pour les LLM, il faut en plus suivre la qualité des réponses et se protéger des prompt injections.',
    analogy:
      'Ouvrir un restaurant ne s’arrête pas à la recette : il faut servir vite, contrôler la qualité chaque jour et s’adapter aux clients.',
    keyIdeas: [
      { t: 'Déployer', d: 'API, batching, GPU, mise à l’échelle, versions de modèle.' },
      { t: 'Surveiller', d: 'Logs, traces, qualité, coût et latence, dérive des données.' },
      { t: 'Évaluer en continu', d: 'Jeux de régression, A/B tests et retours utilisateurs avant chaque mise à jour.' },
      { t: 'Sécuriser', d: 'Prompt injection, fuites de données, droits minimaux pour les agents.' },
    ],
    interview: [
      'La dérive des données fait baisser la performance sans qu’aucune ligne de code ne change.',
      'Pour réduire coût et latence : modèle plus petit, cache, batch, streaming.',
      'Une prompt injection cache des instructions dans les données : on isole et on limite les droits.',
    ],
  },
];

export const CHAPTERS: Chapter[] = LANG === 'en' ? CHAPTERS_FR.map((c) => ({ ...c, ...CHAPTERS_EN[c.id] })) : CHAPTERS_FR;

/** Les liens du parcours : « on a besoin de A pour comprendre B ». */
export const CHAPTER_LINKS: [string, string][] = [
  ['fondations', 'ml'],
  ['ml', 'dl'],
  ['dl', 'transformers'],
  ['transformers', 'llm'],
  ['llm', 'rag'],
  ['llm', 'agentic'],
  ['rag', 'agentic'],
  ['agentic', 'harness'],
  ['rag', 'mlops'],
  ['harness', 'mlops'],
];

export const chapterById = (id: string) => CHAPTERS.find((c) => c.id === id);
