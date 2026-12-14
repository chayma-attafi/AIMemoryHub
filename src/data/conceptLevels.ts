import type { InterviewQuestion } from './types';
import { tr } from '../lib/lang';
import { CONCEPT_EXTRAS_EN } from './conceptLevels.en';

/**
 * Compléments par niveau pour les fiches complètes :
 * - Débutant : une explication sans jargon + une question simple.
 * - Avancé : des points approfondis + une question pointue.
 */
export interface ConceptLevelExtras {
  debutant: { explain: string; question: InterviewQuestion };
  avance: { deeper: string[]; question: InterviewQuestion };
}

const CONCEPT_EXTRAS_FR: Record<string, ConceptLevelExtras> = {
  'biais-variance': {
    debutant: {
      explain:
        "Un modèle trop simple rate l'essentiel (comme tracer une ligne droite sur une courbe). Un modèle trop compliqué colle à chaque détail, même au bruit, et se trompe sur les nouveaux cas. On cherche le juste milieu.",
      question: { q: "Qu'est-ce que l'overfitting ?", a: 'Le modèle apprend par cœur ses exemples d’entraînement, y compris le bruit : il est excellent sur eux et mauvais sur des données nouvelles.' },
    },
    avance: {
      deeper: [
        'La décomposition exacte biais² + variance + bruit vaut pour la perte quadratique ; pour la perte 0-1, les décompositions sont moins nettes.',
        "Double descente : au-delà du seuil d'interpolation, l'erreur de test peut redescendre quand la capacité augmente encore.",
        'Un ensemble réduit d’autant plus la variance que les erreurs de ses modèles sont peu corrélées.',
      ],
      question: {
        q: 'Comment la double descente remet-elle en cause la courbe en U ?',
        a: "Quand le nombre de paramètres dépasse ce qu'il faut pour interpoler les données, l'erreur de test, après un pic au seuil d'interpolation, peut redescendre. Le biais implicite de l'optimisation (solutions de norme minimale) favorise des solutions qui généralisent : la complexité effective n'est pas le nombre de paramètres.",
      },
    },
  },
  backpropagation: {
    debutant: {
      explain:
        'Quand le réseau se trompe, on remonte de la fin vers le début pour savoir quels réglages ont causé l’erreur, et de combien les corriger. Ensuite on les ajuste un peu.',
      question: { q: 'À quoi sert la backpropagation ?', a: 'À calculer, pour chaque poids du réseau, dans quel sens et de combien le modifier pour réduire l’erreur.' },
    },
    avance: {
      deeper: [
        "C'est l'autodiff en mode inverse : le gradient d'un scalaire coûte de l'ordre d'une passe avant, quel que soit le nombre de paramètres.",
        'Il faut stocker les activations ; le gradient checkpointing en recalcule une partie pour réduire la mémoire.',
        'Les primitives des bibliothèques d’autodiff : produit vecteur-Jacobien (mode inverse) et Jacobien-vecteur (mode direct).',
      ],
      question: {
        q: 'Pourquoi le mode inverse plutôt que le mode direct en deep learning ?',
        a: 'Le mode direct coûte une passe par entrée (paramètre), le mode inverse une passe par sortie. Avec des millions de paramètres et une seule perte scalaire, le mode inverse donne tout le gradient en une passe arrière.',
      },
    },
  },
  'self-attention': {
    debutant: {
      explain:
        'Chaque mot regarde tous les autres mots de la phrase et décide lesquels l’aident à se comprendre. Il reçoit ensuite un mélange d’informations, surtout des mots importants pour lui.',
      question: { q: "Qu'est-ce que l'attention, simplement ?", a: 'Un mécanisme qui permet à chaque mot de tenir compte des autres mots de la phrase, en donnant plus de poids à ceux qui sont pertinents pour lui.' },
    },
    avance: {
      deeper: [
        'GQA / MQA partagent K et V entre têtes pour réduire le KV cache.',
        'FlashAttention calcule l’attention exacte par tuiles avec une softmax incrémentale, sans matérialiser la matrice n×n.',
        'RoPE applique à Q et K une rotation qui dépend de la position : le score ne dépend que de la position relative.',
      ],
      question: {
        q: 'Comment fonctionne FlashAttention et pourquoi est-ce plus rapide ?',
        a: "L'attention est limitée par la bande passante mémoire, pas par le calcul. FlashAttention découpe Q, K, V en tuiles qui tiennent en SRAM, calcule la softmax de façon incrémentale (online softmax) et n'écrit jamais la matrice n×n en mémoire HBM. Le résultat est exact, avec beaucoup moins d'accès mémoire et une mémoire linéaire en n.",
      },
    },
  },
  lora: {
    debutant: {
      explain:
        'Au lieu de réentraîner tout un énorme modèle, on lui ajoute de petites pièces et on n’entraîne qu’elles. C’est beaucoup moins cher, et on peut garder plusieurs « adaptateurs » pour différentes tâches.',
      question: { q: 'Pourquoi LoRA coûte-t-il moins cher qu’un fine-tuning classique ?', a: 'On gèle le modèle et on n’entraîne que de petites matrices ajoutées : beaucoup moins de paramètres à apprendre, donc moins de mémoire et de calcul.' },
    },
    avance: {
      deeper: [
        'Le facteur α/r rend le learning rate moins sensible au choix du rang.',
        'Cibler toutes les couches linéaires (attention + MLP) donne souvent de meilleurs résultats que q/v seules.',
        'Variantes : DoRA (sépare amplitude et direction), LoRA+ (learning rates différents pour A et B), service multi-adaptateurs.',
      ],
      question: {
        q: 'Pourquoi initialiser B à zéro et A aléatoirement ?',
        a: 'Pour que BA = 0 au départ : le modèle adapté est exactement le modèle de base au début, ce qui stabilise l’entraînement. A aléatoire évite que les deux matrices restent bloquées à zéro, car le gradient de B dépend de A.',
      },
    },
  },
  rag: {
    debutant: {
      explain: 'Avant de répondre, on cherche dans tes documents les passages qui parlent de la question, puis on les donne au modèle pour qu’il réponde à partir d’eux.',
      question: { q: 'Pourquoi utiliser un RAG ?', a: 'Pour que le modèle réponde avec des informations qu’il ne connaît pas (documents privés ou récents), en citant ses sources.' },
    },
    avance: {
      deeper: [
        'Contextual retrieval : ajouter à chaque chunk un court contexte sur son document avant l’indexation.',
        'RRF pour fusionner BM25 et dense : score = Σ 1 / (k + rang), sans calibrer les scores.',
        'Réécriture et décomposition des requêtes pour les questions multi-sauts ; recherche agentique quand plusieurs recherches sont nécessaires.',
      ],
      question: {
        q: 'Ta recherche rate les questions qui contiennent des codes produits. Que fais-tu ?',
        a: 'Les embeddings denses capturent mal les identifiants exacts. J’ajoute une recherche lexicale (BM25) en hybride avec fusion RRF, je vérifie la normalisation des codes, j’ajoute des filtres de métadonnées, et je mesure le recall@k avant et après sur un jeu de questions annotées.',
      },
    },
  },
  'boucle-agentique': {
    debutant: {
      explain: "L'agent réfléchit à ce qu'il doit faire, utilise un outil, regarde le résultat, puis recommence jusqu'à avoir fini la tâche.",
      question: { q: "Qu'est-ce qui différencie un agent d'un chatbot ?", a: 'Un chatbot répond seulement. Un agent peut agir avec des outils (chercher, exécuter du code, appeler des API) et enchaîner plusieurs étapes seul pour atteindre un objectif.' },
    },
    avance: {
      deeper: [
        'Les 5 patterns de workflow : prompt chaining, routing, parallélisation, orchestrator-workers, evaluator-optimizer.',
        'Évaluer la trajectoire, pas seulement le résultat : outils appelés, étapes inutiles, coût.',
        'Critères d’arrêt explicites : tâche terminée, budget atteint, blocage détecté → escalade humaine.',
      ],
      question: {
        q: 'Quand préférer un pattern evaluator-optimizer ?',
        a: 'Quand les critères d’évaluation sont clairs et qu’une itération améliore vraiment le résultat (traduction, rédaction, code avec tests) : un modèle produit, un autre évalue et donne un retour, en boucle jusqu’à satisfaire les critères ou épuiser un budget.',
      },
    },
  },
  'agent-harness': {
    debutant: {
      explain: 'Le modèle dit ce qu’il veut faire ; le harness le fait vraiment (lire un fichier, lancer une commande), lui renvoie le résultat et vérifie qu’il en a le droit.',
      question: { q: "Qu'est-ce qu'un harness ?", a: 'Le programme autour du modèle qui lui permet d’agir : il exécute ses actions, lui renvoie les résultats, gère la mémoire et les permissions. Claude Code en est un exemple.' },
    },
    avance: {
      deeper: [
        'Tâches longues : une première session crée plan, fichier de progression et tests ; chaque session suivante avance d’une étape et laisse un état propre.',
        'Garder un préfixe stable (system prompt, définitions d’outils) pour profiter du prompt caching.',
        'Comparer des variantes de harness sur le même jeu de tâches : le harness s’évalue comme le modèle.',
      ],
      question: {
        q: 'Comment ferais-tu travailler un agent sur une tâche de plusieurs jours ?',
        a: 'Découper en sessions. La première pose l’environnement : liste des fonctionnalités, fichier de progression, script de démarrage, tests. Chaque session suivante lit la progression, choisit une seule étape, la termine, la teste, la commit et met à jour les notes. Le contexte reste petit grâce à la compaction et aux subagents.',
      },
    },
  },
  'context-engineering': {
    debutant: {
      explain: 'Le modèle ne peut lire qu’une quantité limitée de texte à la fois. Le context engineering, c’est choisir ce qu’on lui donne à lire, pour qu’il ait l’essentiel sans être noyé.',
      question: { q: 'Pourquoi ne pas tout donner au modèle ?', a: 'Sa fenêtre est limitée, et plus on ajoute d’informations inutiles, moins il exploite bien les importantes. C’est aussi plus cher et plus lent.' },
    },
    avance: {
      deeper: [
        'Context rot : la capacité à retrouver et utiliser une information baisse quand le contexte s’allonge.',
        'Résultats d’outils : pagination, troncature et formats concis pour ne pas saturer la fenêtre.',
        'Une mémoire structurée sur fichiers (todo, notes) survit à la compaction et aux redémarrages.',
      ],
      question: {
        q: 'Quelles informations conserver lors d’une compaction ?',
        a: 'Les décisions prises et leurs raisons, l’objectif et les contraintes, les bugs ouverts, les fichiers clés modifiés et la prochaine étape. On peut jeter les résultats d’outils bruts déjà exploités et les pistes abandonnées.',
      },
    },
  },
};

export const CONCEPT_EXTRAS: Record<string, ConceptLevelExtras> = tr(CONCEPT_EXTRAS_FR, CONCEPT_EXTRAS_EN);
