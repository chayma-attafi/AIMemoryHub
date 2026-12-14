import type { Level } from './types';
import { chapterById } from './chapters';
import { tr } from '../lib/lang';
import { BY_LEVEL_EN } from './chapterLevels.en';

export interface LevelContent {
  summary: string;
  keyIdeas: { t: string; d: string }[];
  interview: string[];
}

/**
 * Versions Débutant et Avancé de chaque chapitre.
 * La version Intermédiaire est celle de chapters.ts.
 */
const BY_LEVEL_FR: Record<string, { Beginner: LevelContent; Advanced: LevelContent }> = {
  fondations: {
    Beginner: {
      summary:
        "Une IA ne voit que des nombres. Un texte, une image ou un son est d'abord transformé en liste de nombres (un vecteur). Ensuite, l'IA apprend en se trompant : elle mesure son erreur, puis corrige un peu ses réglages pour se tromper moins la fois suivante. On répète ça des milliers de fois.",
      keyIdeas: [
        { t: 'Tout devient des nombres', d: 'Une photo = des pixels, un mot = une liste de nombres. C’est ce que l’IA manipule.' },
        { t: 'Se ressembler = être proche', d: 'Deux choses semblables ont des listes de nombres proches.' },
        { t: "L'erreur guide", d: 'On mesure à quel point la réponse est fausse : c’est la « perte ».' },
        { t: 'Des petits pas', d: 'À chaque essai, on ajuste un peu les réglages dans la direction qui réduit l’erreur.' },
      ],
      interview: [
        'Un vecteur est une liste de nombres qui représente une donnée.',
        'Apprendre, c’est réduire une erreur pas à pas (descente de gradient).',
        'Le learning rate est la taille de chaque pas.',
      ],
    },
    Advanced: {
      summary:
        "L'apprentissage est un problème d'optimisation non convexe en très grande dimension : on minimise une perte empirique par SGD sur mini-lots, avec un gradient obtenu par différentiation automatique en mode inverse. Les pertes découlent du maximum de vraisemblance (MSE ↔ bruit gaussien, entropie croisée ↔ distribution catégorielle), et les régularisations s'interprètent comme des a priori (L2 ↔ gaussien, L1 ↔ Laplace).",
      keyIdeas: [
        { t: 'Vraisemblance et pertes', d: 'Minimiser l’entropie croisée = maximiser la log-vraisemblance = minimiser la KL avec la distribution des données.' },
        { t: "Géométrie de l'optimisation", d: 'En grande dimension, les points selles sont plus fréquents que les minima locaux ; le bruit du SGD aide à en sortir.' },
        { t: 'Conditionnement', d: 'Un Hessien mal conditionné ralentit la descente : d’où momentum, Adam, normalisation et warmup.' },
        { t: 'Autodiff', d: 'Le mode inverse donne le gradient d’un scalaire pour un coût proche d’une passe avant.' },
      ],
      interview: [
        'L2 correspond à un a priori gaussien sur les poids (MAP), L1 à un a priori de Laplace qui pousse vers la parcimonie.',
        "L'entropie croisée vient du maximum de vraisemblance d'une distribution catégorielle.",
        'Un batch plus grand donne un gradient moins bruité ; on augmente alors souvent le learning rate, avec un warmup.',
      ],
    },
  },
  ml: {
    Beginner: {
      summary:
        "Au lieu d'écrire des règles à la main, on montre à l'ordinateur beaucoup d'exemples avec la bonne réponse (par exemple des emails marqués « spam » ou « pas spam »). Il trouve tout seul une règle qui sépare les cas. Ensuite, on vérifie qu'elle marche sur des exemples qu'il n'a jamais vus.",
      keyIdeas: [
        { t: 'Des exemples, pas des règles', d: 'On donne des exemples avec la bonne réponse, le modèle en déduit la règle.' },
        { t: 'Deux grandes familles', d: 'Prédire un nombre (un prix) ou une catégorie (spam ou non).' },
        { t: 'Tester sur du nouveau', d: 'On garde des exemples de côté pour vérifier que le modèle n’a pas juste appris par cœur.' },
        { t: 'Apprendre par cœur, c’est raté', d: 'Un modèle parfait sur ses exemples mais mauvais sur du neuf « sur-apprend ».' },
      ],
      interview: [
        'Supervisé = avec la bonne réponse ; non supervisé = sans.',
        'On sépare les données en entraînement et en test pour mesurer la généralisation.',
        "L'overfitting, c'est apprendre par cœur au lieu de comprendre.",
      ],
    },
    Advanced: {
      summary:
        'Le ML est de la minimisation du risque empirique sous contrainte de capacité. La généralisation se contrôle par la régularisation et la sélection de modèle par validation croisée (imbriquée si l’on règle des hyperparamètres). En pratique, les fuites de données, le décalage de distribution, le déséquilibre des classes et la calibration font plus de dégâts que le choix d’algorithme.',
      keyIdeas: [
        { t: 'Protocole avant algorithme', d: 'Découpage temporel ou par groupe quand les exemples ne sont pas indépendants ; aucun prétraitement ajusté sur le test.' },
        { t: 'Boosting en profondeur', d: 'Chaque arbre est ajusté au gradient négatif de la perte ; shrinkage et sous-échantillonnage régularisent.' },
        { t: 'Déséquilibre et seuils', d: 'Choisir le seuil selon le coût métier ; la PR-AUC est plus informative que la ROC-AUC quand les positifs sont rares.' },
        { t: 'Calibration', d: 'Un score n’est pas une probabilité : calibrer (Platt, isotonique) si les décisions en dépendent.' },
      ],
      interview: [
        'Sur données déséquilibrées : métriques PR, pondération des classes ou rééchantillonnage, puis choix du seuil selon les coûts.',
        'La validation croisée imbriquée évite un score optimiste quand on règle les hyperparamètres.',
        'Le covariate shift change P(x) mais pas P(y|x) ; on le détecte en comparant les distributions des features.',
      ],
    },
  },
  dl: {
    Beginner: {
      summary:
        "Un réseau de neurones est une grande machine à calculer faite de couches. Chaque couche transforme un peu l'information : la première repère des détails simples (des bords dans une image), les suivantes des formes, puis des objets. Quand la réponse est fausse, le réseau ajuste automatiquement ses millions de réglages pour faire mieux.",
      keyIdeas: [
        { t: 'Des couches empilées', d: 'Chaque couche prend le résultat de la précédente et le transforme.' },
        { t: 'Du simple au complexe', d: 'Bords → formes → objets : le réseau construit lui-même ses représentations.' },
        { t: "Il s'auto-corrige", d: 'L’erreur remonte dans le réseau et chaque réglage est ajusté (backpropagation).' },
        { t: 'Il faut beaucoup d’exemples', d: 'Plus le réseau est grand, plus il lui faut de données et de calcul.' },
      ],
      interview: [
        "Un neurone fait une somme pondérée puis applique une fonction d'activation.",
        'La backpropagation sert à calculer comment corriger chaque poids.',
        'Les CNN sont faits pour les images, les RNN pour les séquences.',
      ],
    },
    Advanced: {
      summary:
        "Les réseaux profonds s'entraînent grâce à des choix qui gardent les gradients bien conditionnés : initialisation adaptée à l'activation, connexions résiduelles, normalisation, optimiseurs adaptatifs avec warmup et décroissance du learning rate. Leur généralisation malgré la sur-paramétrisation s'explique en partie par les biais implicites du SGD (double descente, minima plats).",
      keyIdeas: [
        { t: 'Résiduels', d: 'y = x + F(x) crée un chemin direct pour le gradient et rend entraînables des réseaux de 100+ couches.' },
        { t: 'Normalisation', d: 'BatchNorm dépend du batch ; LayerNorm / RMSNorm est la norme pour les Transformers.' },
        { t: 'AdamW et planning', d: 'Weight decay découplé, warmup puis décroissance cosinus : la recette par défaut des grands modèles.' },
        { t: 'Précision mixte', d: 'bf16 pour la vitesse et la mémoire ; gradient checkpointing pour échanger mémoire contre calcul.' },
      ],
      interview: [
        "Adam + L2 ≠ AdamW : avec Adam, le terme L2 est mis à l'échelle par le pas adaptatif ; AdamW découple le weight decay.",
        'Le warmup évite de grandes mises à jour instables au début, quand les statistiques d’Adam ne sont pas encore fiables.',
        'Pre-LN (normalisation avant le sous-bloc) est plus stable que Post-LN pour les Transformers profonds.',
      ],
    },
  },
  transformers: {
    Beginner: {
      summary:
        "Un Transformer lit une phrase en entier d'un coup. Pour comprendre chaque mot, il regarde tous les autres mots et décide lesquels sont importants pour lui : c'est « l'attention ». Dans « le chat dort car il est fatigué », il comprend que « il » parle du chat. C'est l'architecture de tous les LLM, dont Claude.",
      keyIdeas: [
        { t: 'Le texte est découpé', d: 'En petits morceaux appelés tokens (souvent des bouts de mots).' },
        { t: 'Chaque token devient un vecteur', d: 'Une liste de nombres qui représente son sens.' },
        { t: "L'attention", d: 'Chaque mot regarde les autres et se concentre sur ceux qui comptent pour lui.' },
        { t: 'Tout en parallèle', d: 'Il lit toute la phrase en même temps, ce qui le rend rapide à entraîner.' },
      ],
      interview: [
        "L'attention permet à chaque mot de tenir compte des autres mots de la phrase.",
        'Un token est un morceau de texte, souvent un bout de mot.',
        'Un modèle comme GPT ou Claude génère le texte un token après l’autre.',
      ],
    },
    Advanced: {
      summary:
        "Un bloc décodeur moderne enchaîne RMSNorm, attention multi-tête causale avec RoPE, puis un MLP SwiGLU, chacun dans une connexion résiduelle. Les variantes d'attention (multi-query, grouped-query) réduisent le KV cache, FlashAttention rend l'attention exacte efficace en mémoire, et l'extension de contexte passe par l'interpolation de RoPE et l'attention à fenêtre.",
      keyIdeas: [
        { t: 'GQA / MQA', d: 'Partager clés et valeurs entre têtes divise la taille du KV cache, avec peu de perte de qualité.' },
        { t: 'RoPE', d: 'Encode la position relative par rotation de Q et K ; extensible à de longs contextes par interpolation.' },
        { t: 'FlashAttention', d: 'Calcul par tuiles en SRAM : même résultat, beaucoup moins de lectures en mémoire HBM.' },
        { t: 'Coût', d: '≈ 2N FLOPs par token en inférence (N paramètres) + l’attention en O(n²).' },
      ],
      interview: [
        'Le KV cache occupe 2 × couches × têtes KV × dim. de tête × longueur × octets : GQA réduit le facteur « têtes KV ».',
        'Les embeddings d’entrée et de sortie sont souvent partagés (weight tying).',
        "Le masque causal rend l'entraînement parallèle tout en gardant une génération autorégressive.",
      ],
    },
  },
  llm: {
    Beginner: {
      summary:
        "Un LLM a lu une quantité énorme de textes et a appris un seul jeu : deviner le mot suivant. À force, il a appris la langue, beaucoup de connaissances et une forme de raisonnement. Ensuite, on lui a appris à suivre des instructions et à répondre de façon utile. Attention : il peut inventer des choses fausses avec assurance.",
      keyIdeas: [
        { t: 'Deviner la suite', d: 'Il produit le texte un morceau à la fois, en choisissant parmi les suites probables.' },
        { t: 'Appris en lisant', d: 'Ses connaissances viennent des textes vus à l’entraînement, jusqu’à une certaine date.' },
        { t: 'Entraîné à aider', d: 'Une seconde étape lui apprend à suivre des instructions et à bien se comporter.' },
        { t: 'Il peut se tromper', d: 'Il dit du plausible, pas forcément du vrai : c’est une hallucination.' },
      ],
      interview: [
        'Un LLM prédit le token suivant.',
        'Le prompt est l’instruction qu’on donne au modèle.',
        'Une hallucination est une réponse inventée mais présentée comme vraie.',
      ],
    },
    Advanced: {
      summary:
        "Les capacités suivent des scaling laws (Chinchilla : ≈ 20 tokens par paramètre à calcul optimal), mais le coût d'inférence pousse à sur-entraîner des modèles plus petits. L'alignement combine SFT, optimisation de préférences (RLHF avec PPO, DPO et variantes) et du RL sur des récompenses vérifiables pour le raisonnement. Côté service : quantization, KV cache paginé, batching continu et décodage spéculatif.",
      keyIdeas: [
        { t: 'Chinchilla', d: 'À calcul fixe, paramètres et tokens croissent ensemble ; sur-entraîner un petit modèle réduit le coût d’inférence.' },
        { t: 'DPO', d: 'Optimise directement les préférences avec une perte de classification, sans modèle de récompense ni PPO.' },
        { t: 'Raisonnement', d: 'RL sur des tâches vérifiables (maths, code) et plus de calcul au moment de l’inférence.' },
        { t: 'Serving', d: 'PagedAttention, batching continu, décodage spéculatif (un petit modèle propose, le grand vérifie).' },
      ],
      interview: [
        'La pénalité KL en RLHF empêche la politique de trop s’éloigner du modèle SFT et d’exploiter le modèle de récompense.',
        'Le décodage spéculatif conserve exactement la distribution du grand modèle grâce à l’acceptation / rejet.',
        'La quantization post-entraînement (GPTQ, AWQ) souffre surtout des poids et activations aberrants.',
      ],
    },
  },
  rag: {
    Beginner: {
      summary:
        "Un LLM ne connaît pas tes documents (ceux de ton entreprise, tes cours…). Le RAG règle ça : quand tu poses une question, on cherche d'abord les passages utiles dans tes documents, puis on les donne au modèle avec ta question. Il répond à partir de ces passages et peut dire d'où vient l'information.",
      keyIdeas: [
        { t: "Chercher d'abord", d: 'On retrouve les morceaux de documents qui parlent de la question.' },
        { t: 'Puis répondre', d: 'Le modèle lit ces morceaux et répond à partir d’eux.' },
        { t: 'Toujours à jour', d: 'Il suffit de changer les documents, pas besoin de réentraîner le modèle.' },
        { t: 'Des sources', d: 'On peut citer les passages utilisés, donc vérifier la réponse.' },
      ],
      interview: [
        'RAG = recherche + génération.',
        'Il sert à répondre avec des informations que le modèle ne connaît pas.',
        'Il réduit les hallucinations, car le modèle s’appuie sur des sources.',
      ],
    },
    Advanced: {
      summary:
        "Un RAG de production se conçoit comme un système de recherche : chunking guidé par la structure, contexte ajouté à chaque chunk, recherche hybride (BM25 + dense) avec fusion RRF, reranking par cross-encoder, réécriture ou décomposition des requêtes, filtrage par métadonnées et droits d'accès. On l'évalue composant par composant, avec des jeux annotés et des juges LLM calibrés.",
      keyIdeas: [
        { t: 'Contexte des chunks', d: 'Préfixer chaque chunk d’un court contexte sur son document réduit fortement les échecs de recherche.' },
        { t: 'Requêtes', d: 'Réécriture, HyDE, décomposition multi-sauts, routage selon le type de question.' },
        { t: 'Au-delà du top-k', d: 'Graph RAG pour les questions globales, recherche agentique quand plusieurs recherches sont nécessaires.' },
        { t: 'Sécurité', d: 'Filtrer par droits d’accès avant la génération ; les documents peuvent contenir des prompt injections.' },
      ],
      interview: [
        'Bi-encoder = vecteurs pré-calculés, rapide ; cross-encoder = lit question et passage ensemble, plus précis mais lent, donc réservé au reranking.',
        'RRF fusionne des classements sans calibrer les scores : somme de 1 / (k + rang).',
        'Même avec de très longs contextes, le RAG reste utile pour le coût, la latence, la fraîcheur et la traçabilité.',
      ],
    },
  },
  agentic: {
    Beginner: {
      summary:
        "Un agent, c'est un LLM qui peut agir, pas seulement parler. On lui donne un objectif et des outils (chercher sur le web, lancer du code, lire des fichiers). Il décide quoi faire, regarde le résultat, puis décide de la suite, jusqu'à avoir fini. Comme un assistant à qui on confie une mission.",
      keyIdeas: [
        { t: 'Un objectif', d: 'On lui dit quoi obtenir, pas chaque étape.' },
        { t: 'Des outils', d: 'Recherche, code, API : il les utilise quand il en a besoin.' },
        { t: 'Une boucle', d: 'Réfléchir, agir, regarder le résultat, recommencer.' },
        { t: 'Des limites', d: 'On fixe ce qu’il a le droit de faire et quand il doit s’arrêter.' },
      ],
      interview: [
        'Un agent est un LLM qui utilise des outils en boucle pour atteindre un objectif.',
        'Le tool use, c’est quand le modèle demande à utiliser un outil.',
        'Un workflow suit des étapes fixes ; un agent choisit ses étapes.',
      ],
    },
    Advanced: {
      summary:
        "Concevoir un système agentique, c'est arbitrer autonomie, fiabilité et coût : d'abord les patterns de workflow (chaining, routing, parallélisation, orchestrator-workers, evaluator-optimizer), puis des agents autonomes quand le chemin est imprévisible. Les points durs : la conception des outils, la gestion des erreurs, leur propagation en multi-agents, l'évaluation des trajectoires et la sécurité des actions.",
      keyIdeas: [
        { t: 'Interface agent-outil', d: 'Noms explicites, paramètres peu ambigus, erreurs actionnables, réponses concises : l’outil est un prompt.' },
        { t: 'Multi-agents', d: 'Parallélisme et contextes propres, mais plus de tokens et des erreurs qui se propagent : contrats de sortie stricts.' },
        { t: 'Évaluation', d: 'Évaluer le résultat et la trajectoire (outils, étapes inutiles), sur des tâches réalistes, avec plusieurs essais.' },
        { t: 'Sécurité', d: 'Moindre privilège, confirmation humaine des actions irréversibles, isolation des données non fiables.' },
      ],
      interview: [
        "Orchestrator-workers : l'orchestrateur décompose dynamiquement ; en parallélisation, les sous-tâches sont fixées à l'avance.",
        'Une erreur d’outil structurée (cause + correction possible) permet au modèle de se corriger.',
        'MCP sépare clients et serveurs d’outils : un serveur sert n’importe quel client compatible.',
      ],
    },
  },
  harness: {
    Beginner: {
      summary:
        "Un LLM seul ne peut que produire du texte. Le harness, c'est le programme autour de lui qui lui permet d'agir : il lui envoie la tâche, exécute vraiment les actions demandées (lire un fichier, lancer une commande), lui renvoie les résultats, et vérifie qu'il n'a pas le droit de faire n'importe quoi. Claude Code en est un exemple.",
      keyIdeas: [
        { t: 'Le modèle propose', d: 'Il dit « je veux lire ce fichier ».' },
        { t: 'Le harness exécute', d: 'Le programme lit vraiment le fichier et renvoie son contenu.' },
        { t: 'Il protège', d: 'Il demande la permission avant les actions risquées.' },
        { t: 'Il se souvient', d: 'Il garde l’historique et des notes pour que le travail continue.' },
      ],
      interview: [
        'Le harness est le code autour du modèle qui le fait agir.',
        'Claude Code est un harness pour coder avec Claude.',
        'Les permissions évitent qu’un agent fasse des actions dangereuses.',
      ],
    },
    Advanced: {
      summary:
        "Le harness détermine une grande partie de la performance d'un agent : stratégie de contexte (compaction, mémoire sur fichiers, récupération juste-à-temps, divulgation progressive via les skills), choix des outils, politique de permissions et sandbox, hooks déterministes, orchestration de subagents, persistance et reprise de session, et une boucle d'évaluation pour comparer des variantes de harness.",
      keyIdeas: [
        { t: 'Tâches longues', d: 'Une première session pose l’environnement (plan, progression, tests) ; chaque session suivante avance d’un pas et laisse un état propre.' },
        { t: 'Divulgation progressive', d: 'Charger d’abord une description courte (skill, outil), le détail seulement si nécessaire.' },
        { t: 'Déterminisme', d: 'Ce qui doit toujours arriver (lint, tests, blocage de commandes) va dans des hooks, pas dans le prompt.' },
        { t: 'Prompt caching', d: 'Un préfixe stable (system prompt, outils) maximise les hits de cache et réduit coût et latence.' },
      ],
      interview: [
        'La compaction échange de la fidélité contre de la place : garder décisions, bugs ouverts et fichiers clés.',
        'Un subagent ne voit pas la conversation principale : il faut lui passer un brief complet.',
        'Modifier le system prompt ou l’ordre des outils à chaque tour casse le cache de prompt.',
      ],
    },
  },
  mlops: {
    Beginner: {
      summary:
        "Créer un modèle ne suffit pas : il faut le rendre utilisable par une application (le « déployer ») et vérifier qu'il continue de bien marcher. Avec le temps, les données changent et le modèle peut devenir moins bon. Il faut aussi surveiller ce qu'il coûte et sa rapidité.",
      keyIdeas: [
        { t: 'Déployer', d: 'Rendre le modèle accessible à une application, souvent via une API.' },
        { t: 'Surveiller', d: 'Vérifier qu’il répond bien, vite et pas trop cher.' },
        { t: 'Mettre à jour', d: 'Le monde change, le modèle doit suivre.' },
        { t: 'Sécuriser', d: 'Empêcher qu’on le détourne avec des instructions cachées.' },
      ],
      interview: [
        'Déployer, c’est mettre le modèle à disposition d’une application.',
        'La dérive, c’est quand les données réelles changent et que le modèle devient moins bon.',
        'Une API permet à une application d’appeler le modèle.',
      ],
    },
    Advanced: {
      summary:
        "La production LLM est un problème de systèmes : objectifs de latence (time-to-first-token, tokens/s), routage entre modèles selon la difficulté, cache de prompts, budgets de tokens, observabilité par traces (chaque appel modèle et outil), évaluation continue (offline sur jeux de régression, online par échantillonnage et juges), et défense en profondeur contre l'injection de prompt et l'exfiltration.",
      keyIdeas: [
        { t: 'Latence', d: 'Le TTFT dépend surtout du prefill (longueur du prompt), le débit du décodage ; le streaming améliore la latence perçue.' },
        { t: 'Routage', d: 'Petit modèle pour les cas simples, grand modèle pour les cas durs, avec escalade selon la tâche.' },
        { t: 'Éval continue', d: 'Chaque changement de prompt, de modèle ou d’outil passe un jeu de régression avant d’être livré.' },
        { t: 'Défense en profondeur', d: 'Séparer instructions et données, limiter les droits, filtrer les sorties, journaliser les actions.' },
      ],
      interview: [
        'Le traitement par batch et le prompt caching réduisent fortement le coût quand la latence n’est pas critique.',
        'Le TTFT dépend surtout de la longueur du prompt ; le temps total, du nombre de tokens générés.',
        "Aucun filtre ne bloque toutes les injections : on réduit l'impact par le moindre privilège.",
      ],
    },
  },
};

const BY_LEVEL = tr(BY_LEVEL_FR, BY_LEVEL_EN);

/** Le contenu du chapitre adapté au niveau choisi. */
export function chapterContent(id: string, level: Level): LevelContent {
  if (level !== 'Intermediate' && BY_LEVEL[id]) return BY_LEVEL[id][level];
  const ch = chapterById(id)!;
  return { summary: ch.summary, keyIdeas: ch.keyIdeas, interview: ch.interview };
}
