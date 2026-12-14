import { fiche, q } from './fiche';

/** Fiches : Transformers, LLM, RAG. */
export const FICHES_LLM = [
  // ——— 03 · Transformers
  fiche('tokenisation', 'transformers', {
    tldr: 'La tokenisation découpe le texte en tokens (souvent des morceaux de mots) et les remplace par des numéros. Le modèle ne voit jamais les lettres, seulement ces numéros.',
    intuition: 'Comme des pièces de Lego : avec un vocabulaire de quelques dizaines de milliers de pièces, on reconstruit n’importe quel texte, même des mots inconnus.',
    technical:
      'BPE (Byte-Pair Encoding) part des caractères ou des octets et fusionne les paires les plus fréquentes jusqu’à la taille de vocabulaire voulue. Variantes : WordPiece, Unigram (SentencePiece). Un mot courant = 1 token ; un mot rare = plusieurs. Les langues autres que l’anglais et le code utilisent souvent plus de tokens par mot, donc coûtent plus cher.',
    pitfalls: [
      'Estimer les coûts en mots plutôt qu’en tokens.',
      'Les difficultés des LLM à compter les lettres viennent en partie de la tokenisation.',
      'Changer de tokenizer sans réentraîner le modèle : les ids ne correspondent plus.',
    ],
    questions: [
      q('Beginner', "Qu'est-ce qu'un token ?", "L'unité de texte que voit le modèle : un mot, un morceau de mot ou un signe, converti en numéro dans un vocabulaire fixe."),
      q('Intermediate', 'Pourquoi des sous-mots plutôt que des mots ou des caractères ?', 'Les mots donnent un vocabulaire énorme et ne gèrent pas les mots inconnus ; les caractères donnent des séquences très longues. Les sous-mots (BPE) sont un compromis : vocabulaire raisonnable, aucun mot inconnu, séquences assez courtes.'),
    ],
    prerequisites: [],
    next: ['embeddings'],
    resources: ['hf-llm-course', 'karpathy-z2h'],
  }),
  fiche('embeddings', 'transformers', {
    tldr: 'Un embedding transforme un token, une phrase ou un document en vecteur de nombres. Des sens proches donnent des vecteurs proches.',
    intuition: 'Placer chaque mot sur une carte : « roi » et « reine » sont voisins, « banane » est loin.',
    technical:
      'La table d’embeddings est une matrice apprise de taille vocabulaire × dimension : le token d’id i prend la ligne i. Dans un Transformer, ces vecteurs deviennent contextuels couche après couche. Pour la recherche (RAG), des modèles d’embedding produisent un vecteur par phrase ou passage, comparés par similarité cosinus.',
    pitfalls: [
      'Comparer des vecteurs issus de deux modèles d’embedding différents.',
      'Oublier que les embeddings statiques (word2vec) ne distinguent pas les sens d’un même mot.',
    ],
    questions: [
      q('Beginner', 'À quoi sert un embedding ?', 'À représenter du texte par des nombres de façon que des sens proches soient des vecteurs proches : on peut alors comparer, chercher ou classer des textes.'),
      q('Intermediate', 'Différence entre embeddings statiques et contextuels ?', 'Statiques (word2vec, GloVe) : un seul vecteur par mot, quel que soit le contexte. Contextuels (Transformers) : le vecteur dépend de la phrase, donc « avocat » (fruit) et « avocat » (métier) sont représentés différemment.'),
    ],
    prerequisites: ['algebre-lineaire', 'tokenisation'],
    next: ['self-attention', 'recherche-semantique'],
    resources: ['illustrated-transformer', 'hf-llm-course'],
  }),
  fiche('multi-head', 'transformers', {
    tldr: "Le multi-head attention calcule plusieurs attentions en parallèle avec des projections différentes, puis combine leurs résultats.",
    intuition: 'Plusieurs lecteurs relisent la même phrase : l’un suit la grammaire, l’autre qui fait quoi, un autre les références.',
    technical:
      'Avec h têtes, on projette Q, K, V dans h sous-espaces de dimension d/h, on calcule l’attention dans chacun, on concatène et on applique une projection de sortie W_O. Le coût total est proche d’une seule attention de dimension d. Les variantes MQA et GQA partagent K et V entre têtes pour réduire la mémoire en inférence.',
    formula: 'MultiHead(Q, K, V) = Concat(head₁, …, head_h) · W_O',
    pitfalls: [
      'Croire que chaque tête a un rôle clair et interprétable : parfois oui, souvent non.',
      'La dimension du modèle doit être divisible par le nombre de têtes.',
    ],
    questions: [
      q('Intermediate', 'Pourquoi plusieurs têtes plutôt qu’une grande attention ?', 'Une seule softmax ne produit qu’une distribution de poids par token. Plusieurs têtes permettent de regarder plusieurs positions pour des raisons différentes en même temps, pour un coût similaire.'),
      q('Advanced', "Qu'est-ce que le grouped-query attention ?", 'Les têtes de query sont réparties en groupes qui partagent les mêmes clés et valeurs. On réduit la taille du KV cache, donc la mémoire et la latence en génération, avec une faible perte de qualité. MQA est le cas extrême d’un seul groupe.'),
    ],
    prerequisites: ['self-attention'],
    next: ['positional-encoding', 'kv-cache'],
    resources: ['illustrated-transformer', 'attention-paper'],
  }),
  fiche('positional-encoding', 'transformers', {
    tldr: "L'attention ne connaît pas l'ordre des tokens. L'encodage de position injecte cette information, par des vecteurs ajoutés ou par une rotation des queries et des keys (RoPE).",
    intuition: 'Numéroter les pages d’un livre découpé : sans numéros, on a tous les mots mais plus leur ordre.',
    technical:
      'Transformer original : sinus et cosinus de fréquences différentes ajoutés aux embeddings. Positions apprises (BERT, GPT-2). Encodages relatifs : RoPE tourne Q et K d’un angle proportionnel à la position, si bien que le score ne dépend que de la distance ; ALiBi ajoute une pénalité linéaire selon la distance. RoPE est le standard actuel, et on étend le contexte en interpolant ses fréquences.',
    pitfalls: [
      'Positions apprises : impossible de dépasser la longueur vue à l’entraînement.',
      'Étendre le contexte sans adapter RoPE ni fine-tuner : la qualité s’effondre.',
    ],
    questions: [
      q('Intermediate', "Pourquoi un Transformer a-t-il besoin d'un encodage de position ?", "L'attention ne dépend pas de l'ordre des tokens : sans position, « le chien mord l'homme » et « l'homme mord le chien » donneraient les mêmes représentations."),
      q('Advanced', 'Comment fonctionne RoPE ?', 'Chaque paire de dimensions de Q et K est tournée d’un angle proportionnel à la position. Le produit scalaire entre une query en position m et une key en position n ne dépend alors que de m − n : on obtient un encodage relatif, sans paramètre appris.'),
    ],
    prerequisites: ['self-attention'],
    next: ['encodeur-decodeur'],
    resources: ['attention-paper', 'cs224n'],
  }),
  fiche('encodeur-decodeur', 'transformers', {
    tldr: "L'encodeur lit tout le texte d'un coup pour le comprendre (BERT). Le décodeur génère un token à la fois en ne voyant que le passé (GPT, Claude). L'encodeur-décodeur combine les deux (T5, traduction).",
    intuition: 'L’encodeur est un lecteur qui lit tout avant d’analyser ; le décodeur est un écrivain qui écrit mot après mot sans voir la suite.',
    technical:
      "Encodeur : attention bidirectionnelle, pré-entraîné en retrouvant des mots masqués ; idéal pour classer, extraire, produire des embeddings. Décodeur : attention causale, pré-entraîné à prédire le token suivant ; idéal pour générer. Encodeur-décodeur : le décodeur lit la sortie de l'encodeur via la cross-attention ; utile pour la traduction ou le résumé.",
    pitfalls: [
      'Utiliser un modèle encodeur pour générer du texte.',
      'Croire que les décodeurs ne « comprennent » pas : à grande échelle, ils excellent aussi en compréhension.',
    ],
    questions: [
      q('Intermediate', 'Différence entre BERT et GPT ?', 'BERT est un encodeur bidirectionnel entraîné à retrouver des mots masqués : bon pour comprendre et classer. GPT est un décodeur causal entraîné à prédire le token suivant : bon pour générer.'),
      q('Advanced', 'Pourquoi presque tous les LLM actuels sont-ils des décodeurs seuls ?', "La prédiction du token suivant utilise tout le texte comme signal, passe très bien à l'échelle, et une seule architecture couvre toutes les tâches sous forme de génération. Le KV cache rend aussi la génération efficace."),
    ],
    prerequisites: ['self-attention'],
    next: ['pretraining'],
    resources: ['hf-llm-course', 'illustrated-transformer'],
  }),

  // ——— 04 · LLM
  fiche('pretraining', 'llm', {
    tldr: 'Le pré-entraînement apprend au modèle à prédire le token suivant sur des milliers de milliards de tokens. C’est là qu’il acquiert la langue, les connaissances et une capacité de raisonnement.',
    intuition: 'Lire une bibliothèque immense en essayant, à chaque phrase, de deviner le mot suivant : pour bien deviner, il faut finir par comprendre.',
    technical:
      "Données : web filtré et dédupliqué, livres, code, articles, et de plus en plus de données synthétiques. Objectif : entropie croisée sur le token suivant (auto-supervisé, sans étiquettes humaines). Entraînement distribué sur des milliers de GPU pendant des semaines. Le résultat est un modèle de base : il complète du texte mais ne suit pas encore bien les instructions.",
    formula: 'L = − Σₜ log P(xₜ | x₁, …, xₜ₋₁)',
    pitfalls: [
      'Un modèle de base ne répond pas comme un assistant : il continue le texte.',
      'La date de coupure des données limite ses connaissances.',
      'La qualité et la diversité des données comptent autant que leur quantité.',
    ],
    questions: [
      q('Beginner', 'Comment un LLM apprend-il pendant le pré-entraînement ?', 'En prédisant le token suivant sur une énorme quantité de texte et en ajustant ses poids à chaque erreur. Aucune étiquette humaine n’est nécessaire : le texte lui-même fournit la réponse.'),
      q('Intermediate', 'Différence entre un modèle de base et un modèle instruit ?', 'Le modèle de base sort du pré-entraînement et continue du texte. Le modèle instruit a ensuite été fine-tuné (SFT) et aligné (RLHF ou DPO) pour suivre des instructions, dialoguer et refuser les demandes dangereuses.'),
    ],
    prerequisites: ['encodeur-decodeur'],
    next: ['scaling-laws', 'sft'],
    resources: ['karpathy-gpt', 'cs336'],
  }),
  fiche('scaling-laws', 'llm', {
    tldr: 'La perte d’un LLM baisse de façon prévisible quand on augmente les paramètres, les données et le calcul. On peut donc planifier un entraînement avant de le lancer.',
    intuition: 'Une courbe d’apprentissage très régulière : on prédit la performance d’un grand modèle en entraînant des petits.',
    technical:
      'Kaplan et al. (2020) : la perte suit une loi de puissance en N (paramètres), D (tokens) et C (calcul, environ 6·N·D opérations). Chinchilla (2022) : à calcul fixe, il faut augmenter N et D ensemble, soit environ 20 tokens par paramètre. En pratique, on entraîne souvent bien au-delà pour obtenir un modèle plus petit et moins cher à servir.',
    formula: 'C ≈ 6 · N · D',
    pitfalls: [
      'La perte prédit mal certaines capacités précises, qui semblent apparaître brusquement.',
      "L'optimum de Chinchilla ignore le coût d'inférence.",
    ],
    questions: [
      q('Intermediate', 'Que disent les scaling laws ?', 'Que la perte diminue de façon régulière et prévisible quand on augmente la taille du modèle, la quantité de données et le calcul, ce qui permet d’extrapoler à partir de petits modèles.'),
      q('Advanced', "Qu'a montré Chinchilla ?", 'Que beaucoup de grands modèles étaient sous-entraînés : à budget fixe, un modèle plus petit entraîné sur plus de tokens (environ 20 par paramètre) atteint une perte plus basse. Chinchilla (70 milliards de paramètres) surpassait Gopher (280 milliards) avec le même calcul.'),
    ],
    prerequisites: ['pretraining'],
    next: ['quantization'],
    resources: ['cs336'],
  }),
  fiche('sft', 'llm', {
    tldr: 'Le fine-tuning supervisé (SFT) entraîne un modèle de base sur des exemples instruction → bonne réponse, pour qu’il devienne un assistant ou se spécialise.',
    intuition: 'Après avoir lu toute la bibliothèque, le modèle fait un stage où on lui montre comment bien répondre.',
    technical:
      'Mêmes calculs que le pré-entraînement, mais sur un jeu bien plus petit et soigné, au format conversation avec un template de chat. La perte est souvent calculée seulement sur les tokens de réponse. On peut tout fine-tuner ou utiliser LoRA. La qualité et la diversité des exemples comptent plus que leur nombre.',
    pitfalls: [
      'Oubli catastrophique : le modèle perd des capacités générales si on sur-entraîne.',
      'Template de chat différent entre entraînement et inférence.',
      'Fine-tuner pour ajouter des faits : le RAG est souvent plus fiable.',
    ],
    questions: [
      q('Intermediate', "Qu'est-ce que le SFT et à quoi sert-il ?", "Entraîner un modèle pré-entraîné sur des paires instruction-réponse de qualité pour lui apprendre un format, un style ou une tâche : c'est l'étape qui transforme un modèle de base en assistant."),
      q('Advanced', 'Pourquoi masque-t-on la perte sur les tokens du prompt ?', "Pour que le modèle apprenne à produire les réponses, pas à prédire les instructions de l'utilisateur : on concentre le signal sur ce qu'on veut qu'il génère."),
    ],
    prerequisites: ['pretraining'],
    next: ['lora', 'rlhf-dpo'],
    resources: ['smol-course', 'hf-llm-course'],
  }),
  fiche('rlhf-dpo', 'llm', {
    tldr: 'Le RLHF et le DPO alignent le modèle sur les préférences humaines : entre deux réponses, laquelle est la meilleure ? Le modèle apprend à produire celles qu’on préfère.',
    intuition: 'Plutôt que montrer la réponse parfaite, on dit « celle-ci est mieux que celle-là », comme un coach qui compare deux essais.',
    technical:
      "RLHF : (1) collecter des paires de réponses classées par des humains, (2) entraîner un modèle de récompense, (3) optimiser le LLM par apprentissage par renforcement (souvent PPO) avec une pénalité KL qui le garde proche du modèle SFT. DPO : une perte de classification directement sur les paires de préférences, sans modèle de récompense ni RL. Variante : préférences données par une IA (RLAIF, Constitutional AI).",
    pitfalls: [
      'Reward hacking : le modèle exploite les défauts du modèle de récompense.',
      'Sycophantie : il apprend à plaire plutôt qu’à être juste.',
      'Sans pénalité KL, la qualité de langue se dégrade.',
    ],
    questions: [
      q('Intermediate', 'Pourquoi aligner un modèle après le SFT ?', "Le SFT imite des exemples, mais il est difficile d'écrire la réponse parfaite pour tout. Comparer des réponses est plus facile pour un humain, et ce signal rend le modèle plus utile, honnête et sûr."),
      q('Advanced', 'Avantages de DPO par rapport à RLHF avec PPO ?', "DPO n'a besoin ni de modèle de récompense séparé ni de boucle de RL : c'est une perte supervisée sur les paires de préférences, plus simple, moins chère et plus stable. PPO garde l'avantage d'explorer en générant de nouvelles réponses pendant l'entraînement."),
    ],
    prerequisites: ['sft'],
    next: ['eval-llm', 'hallucinations'],
    resources: ['instructgpt-paper', 'dpo-paper', 'smol-course'],
  }),
  fiche('sampling', 'llm', {
    tldr: "À chaque étape, le modèle donne une probabilité à chaque token possible. L'échantillonnage choisit lequel garder : la température et le top-p règlent l'équilibre entre fiabilité et créativité.",
    intuition: 'Une température basse, c’est toujours choisir son plat préféré ; une température haute, c’est accepter de goûter autre chose.',
    technical:
      'Greedy : toujours le plus probable (déterministe, parfois répétitif). Température T : on divise les logits par T avant la softmax ; T < 1 concentre la distribution, T > 1 l’aplatit. Top-k : garder les k tokens les plus probables. Top-p : garder le plus petit ensemble dont la probabilité cumulée dépasse p.',
    formula: 'pᵢ = exp(zᵢ / T) / Σⱼ exp(zⱼ / T)',
    pitfalls: [
      'Température élevée pour des tâches factuelles ou de l’extraction.',
      'Croire qu’une température de 0 garantit des réponses strictement identiques à chaque appel.',
    ],
    questions: [
      q('Beginner', 'À quoi sert la température ?', 'À régler le hasard dans le choix des mots : basse pour des réponses précises et stables, plus haute pour des réponses variées et créatives.'),
      q('Intermediate', 'Différence entre top-k et top-p ?', 'Top-k garde toujours k candidats ; top-p garde un nombre variable de candidats selon la distribution : peu quand le modèle est sûr, beaucoup quand il hésite. Top-p s’adapte donc mieux.'),
    ],
    prerequisites: ['pretraining'],
    next: ['kv-cache'],
    resources: ['hf-llm-course'],
  }),
  fiche('kv-cache', 'llm', {
    tldr: 'Pendant la génération, le KV cache garde les clés et valeurs déjà calculées pour les tokens précédents, afin de ne calculer que le nouveau token à chaque étape.',
    intuition: 'Garder ses notes de lecture au lieu de relire tout le livre à chaque nouvelle phrase.',
    technical:
      'Sans cache, chaque nouveau token recalcule les clés et valeurs de tous les tokens précédents. Avec le cache, on calcule Q, K, V seulement pour le nouveau token et on réutilise les K et V stockés. Le cache grandit avec la longueur et le batch. On le réduit avec GQA/MQA, sa quantization, PagedAttention (gestion par pages, vLLM) et le partage de préfixes communs.',
    formula: 'taille ≈ 2 × couches × têtes KV × dim. de tête × tokens × octets',
    pitfalls: [
      'Sous-estimer la mémoire du cache pour de longs contextes et de gros batchs.',
      'Confondre KV cache (dans une requête) et prompt caching (réutilisation entre requêtes).',
    ],
    questions: [
      q('Intermediate', 'Pourquoi le KV cache accélère-t-il la génération ?', 'Les clés et valeurs des tokens précédents ne changent pas : en les gardant en mémoire, chaque nouveau token ne demande qu’un petit calcul au lieu de tout recalculer.'),
      q('Advanced', 'Estime la taille du KV cache d’un modèle.', '2 (K et V) × couches × têtes KV × dimension de tête × tokens × octets. Exemple : 32 couches, 8 têtes KV, dimension 128, 8 192 tokens en bf16 (2 octets) → 2 × 32 × 8 × 128 × 8 192 × 2 ≈ 1 Go par séquence.'),
    ],
    prerequisites: ['self-attention', 'sampling'],
    next: ['quantization'],
    resources: ['llm-viz', 'cs336'],
  }),
  fiche('quantization', 'llm', {
    tldr: 'La quantization stocke les poids (et parfois les activations) avec moins de bits, par exemple 8 ou 4 au lieu de 16. Le modèle prend moins de mémoire et tourne plus vite, avec une petite perte de qualité.',
    intuition: 'Arrondir des prix au centime puis à l’euro : on perd un peu de précision, mais tout prend beaucoup moins de place.',
    technical:
      "On convertit les valeurs vers un format plus court (int8, int4, fp8) avec une échelle par tenseur, par canal ou par groupe. Post-training quantization (GPTQ, AWQ) : sans réentraînement, avec quelques exemples de calibration. Quantization-aware training : on simule l'arrondi pendant l'entraînement. QLoRA entraîne des adaptateurs au-dessus d'un modèle en 4 bits. Les valeurs aberrantes sont la principale difficulté.",
    pitfalls: [
      'Mesurer la qualité seulement sur la perplexité : tester sur ses propres tâches.',
      'Les petits modèles supportent moins bien une quantization agressive.',
    ],
    questions: [
      q('Intermediate', 'Pourquoi quantizer un modèle ?', 'Pour réduire la mémoire (un modèle de 7 milliards de paramètres passe d’environ 14 Go en 16 bits à environ 4 Go en 4 bits), tenir sur un GPU plus petit et accélérer l’inférence.'),
      q('Advanced', 'Pourquoi les valeurs aberrantes posent-elles problème ?', 'Une seule grande valeur impose une grande échelle à tout son groupe : les autres valeurs perdent leur précision. Des méthodes comme LLM.int8, SmoothQuant ou AWQ isolent ou redistribuent ces valeurs, ou protègent les canaux les plus importants.'),
    ],
    prerequisites: ['kv-cache'],
    next: ['lora', 'serving'],
    resources: ['mlabonne-llm-course'],
  }),
  fiche('prompting', 'llm', {
    tldr: "Le prompt engineering consiste à écrire des instructions claires et structurées pour obtenir le comportement voulu d'un LLM, sans l'entraîner.",
    intuition: 'Briefer un collègue brillant qui ne connaît rien à ton projet : contexte, objectif, format attendu, exemples.',
    technical:
      'Techniques : rôle et contexte dans le system prompt ; instructions explicites et critères de réussite ; exemples (few-shot) ; balises ou sections pour séparer instructions et données ; laisser le modèle raisonner avant de répondre ; format de sortie imposé (JSON, schéma) ; découper une tâche complexe en plusieurs appels. On évalue un prompt sur un jeu de cas représentatifs, pas sur un seul exemple.',
    kinds: {
      title: 'Les techniques de prompt engineering',
      items: [
        { name: 'Instructions claires', icon: '🎯', what: 'Dire exactement quoi faire, pour qui, avec quelles contraintes et quel critère de réussite. La base de tout le reste.', example: 'Résume ce rapport en 3 puces pour un manager non technique, 15 mots maximum par puce.' },
        { name: 'Zero-shot', icon: '0️⃣', what: 'Demander la tâche directement, sans exemple. Suffit pour les tâches simples et courantes.', example: 'Classe ce message : positif, négatif ou neutre.' },
        { name: 'Few-shot (exemples)', icon: '📋', what: 'Montrer 2 à 5 exemples entrée → sortie. Idéal quand le format ou le style est difficile à décrire.', example: 'Avis : « Livraison rapide » → positif\nAvis : « Colis abîmé » → négatif\nAvis : « {texte} » →' },
        { name: 'Rôle (system prompt)', icon: '🎭', what: 'Donner au modèle un rôle et un contexte dans le prompt système : il adapte son vocabulaire, son niveau et ses priorités.', example: 'Tu es un juriste en droit du travail français. Tu réponds à des salariés sans formation juridique.' },
        { name: 'Format de sortie imposé', icon: '🧾', what: 'Exiger une structure précise (JSON, tableau, sections) pour que la réponse soit lisible par un programme.', example: 'Réponds uniquement en JSON : {"sentiment": ..., "raison": ...}' },
        { name: 'Chain-of-thought', icon: '🧠', what: 'Laisser le modèle raisonner étape par étape avant de conclure. Améliore les maths, la logique et l’analyse.', example: 'Réfléchis étape par étape dans <reflexion>, puis donne ta réponse finale dans <reponse>.', level: 'Intermediate' },
        { name: 'Balises et délimiteurs', icon: '🏷️', what: 'Séparer instructions, documents et exemples avec des balises (XML) : le modèle ne confond plus les données avec les consignes.', example: '<document>{contrat}</document>\nListe les clauses de résiliation présentes dans le document.', level: 'Intermediate' },
        { name: 'Prompt chaining', icon: '🔗', what: 'Découper une tâche complexe en plusieurs appels simples, la sortie de l’un alimentant le suivant. Plus fiable et plus facile à déboguer.', example: '1) Extraire les chiffres clés → 2) Les analyser → 3) Rédiger la synthèse.', level: 'Intermediate' },
        { name: 'Documents longs', icon: '📚', what: 'Placer les documents en haut et la question à la fin ; demander de citer d’abord les passages utiles, puis de répondre à partir d’eux.', example: 'Cite les extraits pertinents dans <citations>, puis réponds en t’appuyant uniquement sur eux.', level: 'Intermediate' },
        { name: 'Préremplir la réponse', icon: '✏️', what: 'Écrire le début de la réponse de l’assistant (par exemple « { ») pour forcer un format. Possible selon l’API et le modèle utilisés.', example: 'assistant : {', level: 'Intermediate' },
        { name: 'Self-consistency', icon: '🗳️', what: 'Générer plusieurs raisonnements indépendants et garder la réponse majoritaire. Plus fiable, mais plus coûteux.', level: 'Advanced' },
        { name: 'ReAct', icon: '🔄', what: 'Alterner raisonnement et appels d’outils (recherche, code) : c’est la base des agents.', example: 'Pensée → Action (outil) → Observation → Pensée → …', level: 'Advanced' },
        { name: 'Auto-critique', icon: '🔍', what: 'Faire critiquer puis réviser une première réponse, par le même modèle ou un second appel (pattern evaluator-optimizer).', level: 'Advanced' },
        { name: 'Optimiser un prompt', icon: '📈', what: 'Construire un jeu de tests, changer une seule chose à la fois, mesurer. Un LLM peut proposer des variantes (meta-prompting), mais c’est l’évaluation qui tranche.', level: 'Advanced' },
      ],
    },
    pitfalls: [
      'Instructions vagues (« sois précis ») au lieu de critères vérifiables.',
      'Mélanger instructions et données non fiables : risque de prompt injection.',
      'Juger un prompt sur un seul essai.',
      'Exemples few-shot tous semblables : le modèle copie leurs particularités.',
    ],
    questions: [
      q('Beginner', "Qu'est-ce qu'un bon prompt ?", 'Un prompt qui donne le contexte, l’objectif, les contraintes, le format attendu et, si besoin, des exemples, avec des instructions claires et précises.'),
      q('Beginner', 'Différence entre zero-shot et few-shot ?', 'Zero-shot : on décrit la tâche sans exemple. Few-shot : on ajoute quelques exemples entrée → sortie pour montrer le format ou le style attendu.'),
      q('Intermediate', 'Qu’est-ce que le few-shot prompting et quand l’utiliser ?', 'Donner quelques exemples entrée → sortie dans le prompt. Utile quand le format ou le style est difficile à décrire, ou pour des cas limites. Les exemples doivent être variés et représentatifs, car le modèle les imite fortement.'),
      q('Intermediate', "Qu'est-ce que le chain-of-thought et quand l'utiliser ?", 'Demander au modèle de raisonner étape par étape avant de répondre. Utile pour les problèmes à plusieurs étapes (calcul, logique, analyse). Coût : plus de tokens et de latence. Avec les modèles qui ont un mode de réflexion intégré, il suffit souvent de l’activer.'),
      q('Advanced', 'Comment améliorer un prompt de façon fiable ?', 'Définir des critères de réussite, construire un jeu de tests représentatif avec des cas limites, changer une seule chose à la fois, mesurer automatiquement (tests ou LLM juge calibré) et garder les versions. On ne juge jamais sur un seul exemple.'),
    ],
    prerequisites: [],
    next: ['hallucinations', 'rag'],
    resources: ['anthropic-courses', 'claude-docs'],
  }),
  fiche('hallucinations', 'llm', {
    tldr: 'Une hallucination est une réponse fausse présentée avec assurance. Elle vient du fait que le modèle génère du texte plausible, pas du texte vérifié.',
    intuition: 'Un étudiant qui ne sait pas, mais qui répond avec aplomb plutôt que dire « je ne sais pas ».',
    technical:
      'Causes : connaissances absentes ou périmées, informations rares dans les données d’entraînement, questions ambiguës, pression à toujours répondre. Remèdes : fournir des sources (RAG) et demander des citations, autoriser explicitement « je ne sais pas », faire vérifier les affirmations contre les sources, utiliser des outils (recherche, calcul, code), mesurer la fidélité aux sources.',
    pitfalls: [
      'Croire qu’une réponse détaillée et sûre d’elle est forcément juste.',
      'Demander des références sans les vérifier : le modèle peut en inventer.',
    ],
    questions: [
      q('Beginner', "Qu'est-ce qu'une hallucination ?", 'Une information inventée ou fausse que le modèle présente comme vraie, par exemple une citation ou une référence qui n’existe pas.'),
      q('Intermediate', 'Comment réduire les hallucinations dans une application ?', 'Ancrer les réponses dans des sources (RAG) avec citations, autoriser l’abstention, vérifier avec des outils, utiliser une température basse pour les tâches factuelles, et mesurer la fidélité sur un jeu de test.'),
    ],
    prerequisites: ['pretraining'],
    next: ['rag', 'eval-llm'],
    resources: ['claude-docs', 'contextual-retrieval'],
  }),
  fiche('eval-llm', 'llm', {
    tldr: "Évaluer un LLM, c'est mesurer s'il fait bien la tâche qui t'intéresse : les benchmarks publics servent à comparer des modèles, mais ce sont tes propres jeux de test qui comptent.",
    intuition: 'Un permis de conduire ne dit pas si quelqu’un sera un bon chauffeur de bus : il faut le tester sur ton trajet.',
    technical:
      "Méthodes : vérifications automatiques (réponse exacte, JSON valide, tests de code), LLM-as-judge avec une grille précise, évaluation humaine. Bonnes pratiques : jeu de test représentatif avec cas limites, critères de réussite définis à l'avance, comparaison entre versions (régression), plusieurs essais quand la sortie varie. Benchmarks publics (MMLU, GPQA, SWE-bench…) : attention à la contamination.",
    pitfalls: [
      'Choisir un modèle pour sa tâche d’après les benchmarks publics seulement.',
      'LLM juge non calibré : vérifier son accord avec des annotations humaines.',
      'Évaluer sur trop peu d’exemples.',
    ],
    questions: [
      q('Intermediate', 'Comment évaluerais-tu un chatbot de support client ?', 'Je construis un jeu de vraies questions (dont des cas difficiles et hors périmètre) avec les réponses ou critères attendus, puis je mesure l’exactitude, la fidélité aux sources, le respect des règles et le ton, avec des tests automatiques, un LLM juge calibré et un échantillon relu par des humains. Chaque nouvelle version passe le même jeu.'),
      q('Advanced', 'Quelles sont les limites du LLM-as-judge ?', 'Biais de position (préférer la première réponse), de longueur (préférer les longues), d’auto-préférence (son propre style), et peu de fiabilité sur les faits. On les réduit avec des grilles précises, l’inversion de l’ordre, des réponses de référence et une calibration contre des jugements humains.'),
    ],
    prerequisites: ['metriques', 'prompting'],
    next: ['eval-rag', 'eval-production'],
    resources: ['anthropic-courses', 'lm-eval-harness'],
  }),

  // ——— 05 · RAG
  fiche('chunking', 'rag', {
    tldr: 'Le chunking découpe les documents en morceaux (chunks) avant de les indexer. Leur taille et leur découpage déterminent ce que la recherche pourra retrouver.',
    intuition: 'Découper un livre en fiches : trop petites, elles perdent le sens ; trop grandes, elles mélangent plusieurs sujets.',
    technical:
      'Stratégies : taille fixe en tokens (souvent quelques centaines) avec chevauchement ; découpage récursif selon la structure (titres, paragraphes, phrases) ; découpage sémantique selon les changements de sujet ; règles spécifiques pour le code, les tableaux et les PDF. On ajoute des métadonnées (titre, section, date, source) et éventuellement un court contexte du document à chaque chunk.',
    pitfalls: [
      'Couper au milieu d’une phrase ou d’un tableau.',
      'Choisir la taille au hasard au lieu de la mesurer sur un jeu de questions.',
      'Perdre le contexte (« il », « ce produit ») en isolant un chunk.',
    ],
    questions: [
      q('Beginner', 'Pourquoi découper les documents en chunks ?', 'Parce qu’on ne peut pas donner des documents entiers au modèle, et qu’une recherche précise a besoin de petits passages centrés sur un sujet.'),
      q('Intermediate', 'Comment choisir la taille des chunks ?', 'Selon les documents et les questions : petits chunks pour des faits précis, plus grands pour des explications. On teste plusieurs tailles et chevauchements et on mesure le recall@k et la qualité des réponses sur un jeu de questions.'),
    ],
    prerequisites: ['rag'],
    next: ['recherche-semantique'],
    resources: ['contextual-retrieval', 'claude-cookbooks'],
  }),
  fiche('recherche-semantique', 'rag', {
    tldr: "La recherche sémantique compare le sens d'une question et de passages grâce à leurs embeddings, plutôt que les mots exacts.",
    intuition: 'Chercher « voiture pas chère » trouve aussi « automobile économique », même sans mot commun.',
    technical:
      'Un modèle d’embedding (souvent un bi-encoder) transforme la question et chaque chunk en vecteurs ; on renvoie les chunks les plus proches par similarité cosinus. Les vecteurs des documents sont calculés une seule fois, à l’indexation. On choisit le modèle sur ses propres données (et des classements comme MTEB).',
    pitfalls: [
      'Mauvais résultats sur les codes, noms propres et termes rares : ajouter BM25.',
      'Changer de modèle d’embedding sans réindexer.',
      'Domaine très spécifique : évaluer, voire fine-tuner le modèle d’embedding.',
    ],
    questions: [
      q('Intermediate', 'Avantage et limite de la recherche sémantique ?', 'Elle comprend les synonymes et les reformulations, mais elle rate souvent les correspondances exactes (codes, identifiants, noms rares) et peut renvoyer des passages proches mais non pertinents.'),
      q('Advanced', "Qu'est-ce qu'un bi-encoder et pourquoi l'utiliser pour la recherche ?", 'Un modèle qui encode séparément la requête et le document en vecteurs. Les vecteurs des documents sont pré-calculés, donc la recherche sur des millions de passages est très rapide ; en contrepartie, il est moins précis qu’un cross-encoder qui lit la paire ensemble.'),
    ],
    prerequisites: ['embeddings'],
    next: ['vector-db', 'hybrid-search'],
    resources: ['hf-llm-course', 'contextual-retrieval'],
  }),
  fiche('vector-db', 'rag', {
    tldr: 'Une base vectorielle stocke des embeddings et retrouve très vite les plus proches d’une requête, même parmi des millions.',
    intuition: 'Un rayon de bibliothèque rangé par sujet, pour aller directement au bon endroit au lieu de parcourir tous les livres.',
    technical:
      'Comparer la requête à tous les vecteurs devient trop lent à grande échelle. Les index ANN (approximate nearest neighbors) comme HNSW (graphe navigable) ou IVF (partitionnement), éventuellement avec quantization, échangent un peu de précision contre beaucoup de vitesse. Fonctions utiles : filtres sur métadonnées, recherche hybride, mises à jour. Exemples : pgvector, FAISS, Qdrant, Weaviate, Pinecone, Milvus.',
    pitfalls: [
      'Ajouter une base dédiée pour quelques milliers de documents : une recherche exacte ou pgvector suffit souvent.',
      'Oublier les filtres de droits d’accès.',
      'Ne pas mesurer le recall de l’index approximatif.',
    ],
    questions: [
      q('Intermediate', 'Pourquoi utiliser une base vectorielle ?', 'Pour retrouver rapidement les vecteurs les plus proches parmi un très grand nombre, avec des filtres et des mises à jour, ce qu’un calcul exhaustif ne permet plus à grande échelle.'),
      q('Advanced', 'Comment fonctionne HNSW ?', 'Il construit un graphe à plusieurs niveaux où chaque vecteur est relié à ses voisins proches. La recherche part du niveau le plus haut (peu de nœuds, grands sauts) et descend en se rapprochant de la requête. Les paramètres M et ef règlent le compromis entre vitesse, mémoire et recall.'),
    ],
    prerequisites: ['recherche-semantique'],
    next: ['hybrid-search'],
    resources: ['claude-cookbooks'],
  }),
  fiche('hybrid-search', 'rag', {
    tldr: 'La recherche hybride combine une recherche par mots-clés (BM25) et une recherche sémantique (embeddings), puis fusionne les résultats.',
    intuition: 'Demander à deux bibliothécaires : l’un cherche les mots exacts, l’autre le sens ; on combine leurs listes.',
    technical:
      'BM25 note les documents selon la fréquence des termes de la requête, pondérée par leur rareté (IDF) et normalisée par la longueur. On lance les deux recherches puis on fusionne, souvent par Reciprocal Rank Fusion, qui n’utilise que les rangs et évite de calibrer des scores de natures différentes.',
    formula: 'RRF(d) = Σᵢ 1 / (k + rangᵢ(d)),  k ≈ 60',
    pitfalls: [
      'Additionner directement des scores BM25 et cosinus qui ne sont pas sur la même échelle.',
      'Négliger la langue pour BM25 (accents, racines des mots).',
    ],
    questions: [
      q('Intermediate', 'Pourquoi combiner BM25 et la recherche vectorielle ?', 'BM25 excelle sur les mots exacts (codes, noms, termes techniques), la recherche vectorielle sur le sens et les reformulations. Leurs erreurs sont différentes : les combiner améliore nettement le recall.'),
      q('Advanced', 'Comment fonctionne la Reciprocal Rank Fusion ?', 'Chaque document reçoit la somme, sur toutes les listes, de 1/(k + son rang), puis on trie par ce score. Seuls les rangs comptent, donc on peut fusionner des systèmes aux scores incomparables, et les documents bien classés par plusieurs systèmes sont favorisés.'),
    ],
    prerequisites: ['recherche-semantique'],
    next: ['reranking'],
    resources: ['contextual-retrieval'],
  }),
  fiche('reranking', 'rag', {
    tldr: 'Le reranking reprend les meilleurs candidats d’une première recherche et les reclasse avec un modèle plus précis, avant de les donner au LLM.',
    intuition: 'Une présélection rapide sur CV, puis un vrai entretien avec les 20 meilleurs candidats.',
    technical:
      'Un cross-encoder lit la question et le passage ensemble et produit un score de pertinence : bien plus précis qu’un bi-encoder, mais trop lent pour tout le corpus. Pipeline typique : recherche hybride → quelques dizaines à une centaine de candidats → reranking → les 5 à 20 meilleurs dans le prompt. Un LLM peut aussi servir de reranker, plus cher.',
    pitfalls: [
      'Reranker trop de candidats : latence élevée.',
      'Reranker trop peu : le bon passage n’est pas dans la liste de départ.',
    ],
    questions: [
      q('Intermediate', 'À quoi sert un reranker ?', 'À améliorer la précision des passages envoyés au LLM : un modèle plus fin reclasse les candidats de la première recherche et ne garde que les plus pertinents.'),
      q('Advanced', 'Pourquoi ne pas utiliser directement un cross-encoder pour toute la recherche ?', 'Il doit lire chaque paire question-document au moment de la requête : impossible sur des millions de documents. On l’utilise donc en seconde étape, sur une courte liste trouvée par une recherche rapide.'),
    ],
    prerequisites: ['hybrid-search'],
    next: ['eval-rag'],
    resources: ['contextual-retrieval', 'claude-cookbooks'],
  }),
  fiche('eval-rag', 'rag', {
    tldr: 'On évalue un RAG en deux parties : la recherche trouve-t-elle les bons passages ? La réponse est-elle correcte et fidèle à ces passages ?',
    intuition: 'Pour un examen à livre ouvert : l’élève a-t-il ouvert les bonnes pages, puis les a-t-il bien utilisées ?',
    technical:
      'Recherche : jeu de questions annotées avec les passages pertinents, recall@k, précision@k, MRR, nDCG. Génération : exactitude par rapport à une réponse de référence, fidélité (chaque affirmation est-elle soutenue par les sources ?), pertinence, qualité des citations, abstention quand l’information manque. Outils : jeux annotés, LLM juges calibrés, frameworks comme Ragas.',
    pitfalls: [
      'Évaluer seulement la réponse finale : on ne sait pas si le problème vient de la recherche.',
      'Questions de test trop faciles ou générées sans vérification.',
    ],
    questions: [
      q('Intermediate', 'Comment savoir si un problème vient de la recherche ou de la génération ?', 'Je regarde si les bons passages étaient dans le contexte. S’ils n’y sont pas, c’est la recherche (recall@k). S’ils y sont mais que la réponse est fausse ou non fidèle, c’est la génération ou le prompt.'),
      q('Advanced', "Qu'est-ce que la fidélité (faithfulness) et comment la mesurer ?", 'La part des affirmations de la réponse qui sont soutenues par les passages fournis. On découpe la réponse en affirmations et on vérifie chacune contre les sources, souvent avec un LLM juge calibré sur un échantillon annoté par des humains.'),
    ],
    prerequisites: ['rag', 'metriques'],
    next: ['eval-production'],
    resources: ['dlai-short', 'claude-cookbooks'],
  }),
];
