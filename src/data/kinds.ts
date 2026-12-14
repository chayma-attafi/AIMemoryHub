import type { Concept, Kind, Level } from './types';
import { LANG } from '../lib/lang';
import { KINDS_EN_1, type KindsText } from './en/kinds1';
import { KINDS_EN_2 } from './en/kinds2';

type Kinds = NonNullable<Concept['kinds']>;

const L: Record<'D' | 'I' | 'A', Level> = { D: 'Beginner', I: 'Intermediate', A: 'Advanced' };

/** Un type : niveau, icône, nom, une phrase, un exemple court facultatif. */
const k = (lv: 'D' | 'I' | 'A', icon: string, name: string, what: string, example?: string): Kind => ({ level: L[lv], icon, name, what, ...(example ? { example } : {}) });

/**
 * Les « types » de chaque concept, affichés en graphe (KindsMap), dans le popup et dans le quiz.
 * Une phrase par type : c’est fait pour être retenu, pas pour être lu.
 */
const KINDS_FR: Record<string, Kinds> = {
  // ───────────── 01 Fondations ─────────────
  'algebre-lineaire': {
    title: 'Les opérations à connaître',
    items: [
      k('D', '➡️', 'Vecteur', 'Une liste de nombres : un point ou une direction dans l’espace.', '[0.2, -1.3, 0.7]'),
      k('D', '✖️', 'Produit scalaire', 'Mesure à quel point deux vecteurs pointent dans la même direction. Cœur de l’attention.', 'a·b = Σ aᵢbᵢ'),
      k('D', '🔲', 'Produit matriciel', 'Applique une transformation linéaire à des vecteurs. Une couche de réseau = un produit matriciel.', 'y = W·x + b'),
      k('I', '↔️', 'Transposée', 'Échange lignes et colonnes. Indispensable pour aligner les dimensions.', 'Q·Kᵀ'),
      k('I', '📏', 'Norme', 'La longueur d’un vecteur (L1, L2). Sert à normaliser et à régulariser.', '‖x‖₂ = √Σxᵢ²'),
      k('A', '🌀', 'Valeurs propres', 'Les directions qu’une matrice ne fait qu’étirer. Base de la PCA.', 'A·v = λ·v'),
      k('A', '🧩', 'SVD', 'Décompose toute matrice en rotation × étirement × rotation. Utilisée pour compresser (et l’idée derrière LoRA).', 'A = U·Σ·Vᵀ'),
    ],
  },
  probabilites: {
    title: 'Les distributions à connaître',
    items: [
      k('D', '🪙', 'Bernoulli', 'Un seul essai, deux issues : oui/non avec probabilité p.', 'Le client clique ? p = 0,03'),
      k('D', '🔔', 'Gaussienne (normale)', 'La courbe en cloche, définie par moyenne et écart-type. Partout grâce au théorème central limite.'),
      k('D', '🎲', 'Uniforme', 'Toutes les valeurs ont la même chance.'),
      k('I', '📊', 'Catégorielle', 'Un tirage parmi K classes. C’est ce que produit un softmax.', 'p(chat)=0,7 · p(chien)=0,2 · p(oiseau)=0,1'),
      k('I', '🔢', 'Binomiale', 'Nombre de succès sur n essais de Bernoulli.'),
      k('A', '⏱️', 'Poisson', 'Nombre d’événements rares sur une période.', 'Requêtes par seconde sur une API'),
      k('A', '🔄', 'Bayes', 'Mettre à jour une croyance avec une preuve : postérieur ∝ vraisemblance × prior.', 'P(A|B) = P(B|A)·P(A) / P(B)'),
    ],
  },
  'descente-gradient': {
    title: 'Les variantes de la descente',
    items: [
      k('D', '🐢', 'Batch', 'Le gradient sur tout le dataset à chaque pas : stable mais lent.'),
      k('D', '🐇', 'Stochastique (SGD)', 'Un seul exemple par pas : rapide mais bruité.'),
      k('D', '📦', 'Mini-batch', 'Un petit lot (32 à 4096 exemples) : le compromis utilisé partout.'),
      k('I', '📉', 'Learning rate decay', 'Réduire le pas au fil de l’entraînement pour se poser au fond.', 'cosine : lr baisse en demi-vague'),
      k('I', '🔥', 'Warmup', 'Commencer avec un petit pas puis monter : évite d’exploser au début.'),
      k('A', '✂️', 'Gradient clipping', 'Plafonner la norme du gradient pour éviter les explosions (RNN, LLM).', 'clip_grad_norm_(params, 1.0)'),
      k('A', '➕', 'Accumulation de gradient', 'Additionner plusieurs mini-batchs avant un pas : simule un gros batch sans la mémoire.'),
    ],
  },

  // ───────────── 02 Machine learning ─────────────
  regression: {
    title: 'Les types de régression',
    items: [
      k('D', '📈', 'Linéaire', 'Prédire un nombre avec une droite (ou un hyperplan).', 'prix = 3 000 × m² + 20 000'),
      k('D', '🚦', 'Logistique', 'Prédire une probabilité de classe avec une sigmoïde. Classification, malgré son nom.'),
      k('I', '〰️', 'Polynomiale', 'Ajouter x², x³… pour suivre une courbe. Attention au sur-apprentissage.'),
      k('I', '🧲', 'Ridge (L2)', 'Linéaire + pénalité sur la taille des poids : plus stable.'),
      k('I', '✂️', 'Lasso (L1)', 'Linéaire + pénalité qui met des poids à zéro : sélectionne les variables.'),
      k('A', '🎯', 'Softmax (multinomiale)', 'Logistique généralisée à K classes.'),
      k('A', '📐', 'Quantile', 'Prédire une médiane ou un percentile plutôt que la moyenne. Robuste aux valeurs extrêmes.'),
    ],
  },
  boosting: {
    title: 'Les méthodes d’ensemble',
    items: [
      k('D', '🛍️', 'Bagging', 'Entraîner plusieurs modèles sur des échantillons tirés au hasard, puis voter. Réduit la variance.'),
      k('D', '🌲', 'Random Forest', 'Bagging d’arbres + sous-ensemble aléatoire de variables à chaque nœud.'),
      k('D', '🚀', 'Boosting', 'Des modèles faibles en série, chacun corrige les erreurs du précédent. Réduit le biais.'),
      k('I', '⚖️', 'AdaBoost', 'Repondère les exemples mal classés pour que le suivant s’y concentre.'),
      k('I', '📉', 'Gradient Boosting', 'Chaque arbre apprend le résidu (le gradient de la perte) du précédent.'),
      k('A', '⚡', 'XGBoost / LightGBM', 'Gradient boosting optimisé : régularisation, histogrammes, très rapide. Roi des données tabulaires.'),
      k('A', '🐈', 'CatBoost', 'Gradient boosting qui gère nativement les variables catégorielles.'),
      k('A', '🥞', 'Stacking', 'Un méta-modèle apprend à combiner les prédictions de plusieurs modèles différents.'),
    ],
  },
  clustering: {
    title: 'Les algorithmes de clustering',
    items: [
      k('D', '🎯', 'K-means', 'K centres, chaque point va au plus proche, on recalcule les centres. Il faut choisir K.'),
      k('I', '🌳', 'Hiérarchique', 'Fusionne les groupes pas à pas : on coupe l’arbre (dendrogramme) où on veut.'),
      k('I', '🫧', 'DBSCAN', 'Groupes = zones denses. Trouve des formes quelconques et isole le bruit.'),
      k('A', '🔔', 'GMM', 'Mélange de gaussiennes : chaque point a une probabilité d’appartenir à chaque groupe.'),
      k('A', '🧭', 'HDBSCAN', 'DBSCAN sans régler la densité à la main. Très utilisé sur des embeddings.'),
    ],
  },
  pca: {
    title: 'Les méthodes de réduction de dimension',
    items: [
      k('D', '📐', 'PCA', 'Projette sur les directions de plus grande variance. Linéaire et rapide.'),
      k('I', '🧩', 'SVD tronquée', 'Comme la PCA, sans centrer : marche sur des matrices creuses (texte).'),
      k('I', '🗺️', 't-SNE', 'Garde les voisins proches ensemble : idéal pour visualiser en 2D, pas pour mesurer des distances.'),
      k('A', '🌐', 'UMAP', 'Comme t-SNE, plus rapide et garde mieux la structure globale.'),
      k('A', '🗜️', 'Autoencodeur', 'Un réseau qui compresse puis reconstruit : réduction non linéaire.'),
    ],
  },
  metriques: {
    title: 'Les métriques à connaître',
    items: [
      k('D', '✅', 'Accuracy', '% de bonnes prédictions. Trompeuse si les classes sont déséquilibrées.'),
      k('D', '🎯', 'Précision', 'Parmi ce que j’ai prédit positif, combien l’étaient vraiment ? Coûteux : les faux positifs.', 'Filtre anti-spam'),
      k('D', '🕸️', 'Rappel', 'Parmi les vrais positifs, combien j’en ai trouvés ? Coûteux : les faux négatifs.', 'Dépistage de cancer'),
      k('I', '⚖️', 'F1-score', 'Moyenne harmonique de précision et rappel : un seul chiffre quand les deux comptent.'),
      k('I', '📈', 'AUC-ROC', 'Capacité à classer un positif au-dessus d’un négatif, tous seuils confondus.'),
      k('I', '📏', 'MAE / RMSE', 'Erreur moyenne en régression. RMSE punit plus fort les grosses erreurs.'),
      k('A', '📉', 'Log-loss', 'Punit les probabilités confiantes et fausses. Mesure la calibration.'),
      k('A', '🧮', 'R²', 'Part de la variance expliquée par le modèle (1 = parfait, 0 = la moyenne).'),
    ],
  },
  'validation-croisee': {
    title: 'Les stratégies de validation',
    items: [
      k('D', '✂️', 'Hold-out', 'Un seul découpage train / validation / test. Simple mais dépend du hasard.'),
      k('D', '🔁', 'K-fold', 'K découpages, chaque pli sert une fois de validation. On moyenne les K scores.'),
      k('I', '⚖️', 'Stratifié', 'K-fold qui garde la même proportion de classes dans chaque pli.'),
      k('I', '👥', 'Group K-fold', 'Un même groupe (patient, client) jamais à la fois en train et en validation.'),
      k('I', '⏳', 'Séries temporelles', 'Toujours entraîner sur le passé, valider sur le futur. Jamais de mélange.'),
      k('A', '1️⃣', 'Leave-one-out', 'K = nombre d’exemples. Pour les tout petits datasets.'),
      k('A', '🪆', 'Nested CV', 'Une boucle pour régler les hyperparamètres, une autre pour estimer la performance sans biais.'),
    ],
  },
  regularisation: {
    title: 'Les techniques de régularisation',
    items: [
      k('D', '🧲', 'L2 (Ridge, weight decay)', 'Pénalise les gros poids : le modèle reste lisse.'),
      k('D', '✂️', 'L1 (Lasso)', 'Pénalise la valeur absolue : met des poids à zéro.'),
      k('D', '⏹️', 'Early stopping', 'Arrêter quand la perte de validation remonte.'),
      k('I', '🎲', 'Dropout', 'Éteindre des neurones au hasard pendant l’entraînement.'),
      k('I', '🖼️', 'Data augmentation', 'Plus de données en transformant les existantes (rotation, recadrage, paraphrase).'),
      k('A', '🔗', 'Elastic Net', 'L1 + L2 : sélectionne des variables en restant stable.'),
      k('A', '🏷️', 'Label smoothing', 'Viser 0,9 au lieu de 1 pour la bonne classe : le modèle est moins sûr de lui.'),
    ],
  },

  // ───────────── 03 Deep learning ─────────────
  activations: {
    title: 'Les fonctions d’activation',
    items: [
      k('D', '📐', 'ReLU', 'max(0, x). Simple, rapide, le défaut des couches cachées.'),
      k('D', '〰️', 'Sigmoïde', 'Écrase entre 0 et 1 : une probabilité. Pour la sortie binaire.'),
      k('D', '🥧', 'Softmax', 'Transforme K scores en K probabilités qui somment à 1. Sortie multi-classe.'),
      k('I', '↕️', 'Tanh', 'Écrase entre -1 et 1, centrée sur 0. Classique dans les RNN.'),
      k('I', '💧', 'Leaky ReLU', 'ReLU avec une petite pente négative : évite les neurones morts.'),
      k('A', '🌊', 'GELU', 'ReLU adoucie et probabiliste. Le standard de BERT et GPT.'),
      k('A', '🚪', 'SwiGLU', 'Une porte qui multiplie deux projections. Utilisée dans Llama et la plupart des LLM récents.'),
    ],
  },
  optimiseurs: {
    title: 'Les optimiseurs',
    items: [
      k('D', '🐇', 'SGD', 'Un pas dans la direction opposée au gradient, toujours de la même taille.'),
      k('I', '🎳', 'Momentum', 'Garde l’élan des pas précédents : traverse les plateaux, amortit les zigzags.'),
      k('I', '📏', 'RMSProp', 'Un pas adapté à chaque poids selon l’amplitude récente de son gradient.'),
      k('I', '⭐', 'Adam', 'Momentum + RMSProp. L’optimiseur par défaut.'),
      k('A', '🧲', 'AdamW', 'Adam avec un weight decay séparé et correct. Le standard des transformers.'),
      k('A', '🦁', 'Lion / Adafactor', 'Variantes économes en mémoire pour les très gros modèles.'),
    ],
  },
  cnn: {
    title: 'Les briques d’un CNN',
    items: [
      k('D', '🔍', 'Convolution', 'Un petit filtre glisse sur l’image et détecte un motif local (bord, texture).'),
      k('D', '🗜️', 'Pooling', 'Résume une zone (max ou moyenne) : réduit la taille, tolère les petits décalages.'),
      k('I', '👣', 'Stride et padding', 'Le pas du filtre et les bords ajoutés : contrôlent la taille de sortie.'),
      k('I', '🧱', 'Feature maps', 'Une carte par filtre : bords → formes → objets au fil des couches.'),
      k('A', '⤴️', 'Connexion résiduelle (ResNet)', 'Ajouter l’entrée à la sortie d’un bloc : permet d’empiler 100+ couches.'),
      k('A', '🪶', 'Convolution 1×1 / depthwise', 'Mélanger les canaux à moindre coût (MobileNet, EfficientNet).'),
    ],
  },
  rnn: {
    title: 'Les réseaux récurrents',
    items: [
      k('D', '🔁', 'RNN simple', 'Un état caché mis à jour à chaque pas. Oublie vite (gradient qui disparaît).'),
      k('I', '🗄️', 'LSTM', 'Trois portes (oubli, entrée, sortie) et une mémoire longue : retient sur des centaines de pas.'),
      k('I', '🚪', 'GRU', 'LSTM simplifié à deux portes : moins de paramètres, souvent aussi bon.'),
      k('A', '↔️', 'Bidirectionnel', 'Lit la séquence dans les deux sens : chaque mot voit son passé et son futur.'),
      k('A', '🎯', 'Seq2seq + attention', 'Encodeur RNN → décodeur RNN qui regarde l’entrée. L’ancêtre direct du transformer.'),
    ],
  },
  normalisation: {
    title: 'Les types de normalisation',
    items: [
      k('D', '📦', 'BatchNorm', 'Normalise chaque variable sur le batch. Standard des CNN.'),
      k('I', '📏', 'LayerNorm', 'Normalise chaque exemple sur ses variables. Ne dépend pas du batch : standard des transformers.'),
      k('I', '⚡', 'RMSNorm', 'LayerNorm sans soustraire la moyenne : plus simple, plus rapide (Llama).'),
      k('A', '👥', 'GroupNorm', 'Normalise par groupes de canaux : pour les petits batchs en vision.'),
      k('A', '🔝', 'Pre-norm vs post-norm', 'Normaliser avant le bloc (pre-norm) rend l’entraînement des réseaux profonds bien plus stable.'),
    ],
  },

  // ───────────── 04 Transformers ─────────────
  tokenisation: {
    title: 'Les types de tokeniseurs',
    items: [
      k('D', '🔤', 'Par mot', 'Un token = un mot. Vocabulaire énorme et mots inconnus.'),
      k('D', '🔡', 'Par caractère', 'Un token = une lettre. Aucun mot inconnu, mais des séquences très longues.'),
      k('I', '🧩', 'BPE', 'Fusionne les paires fréquentes jusqu’à la taille de vocabulaire voulue. GPT.', 'token·isation → « token » + « isation »'),
      k('I', '🧱', 'WordPiece', 'Proche de BPE, fusionne selon la vraisemblance. BERT.', 'jouer → « jou » + « ##er »'),
      k('A', '🌍', 'SentencePiece / Unigram', 'Travaille sur le texte brut, espaces compris : marche pour toutes les langues.'),
      k('A', '💾', 'BPE sur octets', 'BPE sur les octets UTF-8 : n’importe quel texte, emoji compris, est encodable.'),
    ],
  },
  'self-attention': {
    title: 'Les variantes de l’attention',
    items: [
      k('D', '👀', 'Self-attention', 'Chaque token regarde tous les tokens de la même séquence.'),
      k('I', '🙈', 'Causale (masquée)', 'Chaque token ne voit que le passé. Indispensable pour générer.'),
      k('I', '🌉', 'Cross-attention', 'Les requêtes viennent d’une séquence, clés et valeurs d’une autre (traduction, image → texte).'),
      k('A', '👥', 'MQA / GQA', 'Plusieurs têtes partagent les mêmes clés et valeurs : KV cache bien plus petit.'),
      k('A', '⚡', 'FlashAttention', 'Même calcul, découpé pour rester dans la mémoire rapide du GPU : bien plus rapide.'),
      k('A', '🪟', 'Sliding window / sparse', 'Chaque token ne regarde qu’une fenêtre : coût linéaire pour les longs contextes.'),
    ],
  },
  'positional-encoding': {
    title: 'Les encodages de position',
    items: [
      k('D', '🌊', 'Sinusoïdal', 'Des sinus et cosinus de fréquences différentes, ajoutés aux embeddings. Le transformer d’origine.'),
      k('I', '📚', 'Appris', 'Un vecteur appris par position. Simple, mais limité à la longueur vue à l’entraînement (BERT, GPT-2).'),
      k('I', '↔️', 'Relatif', 'Encode la distance entre deux tokens plutôt que leur position absolue (T5).'),
      k('A', '🔄', 'RoPE', 'Fait tourner requêtes et clés d’un angle qui dépend de la position. Le standard actuel (Llama).'),
      k('A', '📉', 'ALiBi', 'Pénalise l’attention selon la distance, sans vecteur de position. Généralise aux longs textes.'),
    ],
  },
  'encodeur-decodeur': {
    title: 'Les trois architectures',
    items: [
      k('D', '📖', 'Encodeur seul', 'Lit tout le texte dans les deux sens. Pour comprendre : classer, extraire, embeddings (BERT).'),
      k('D', '✍️', 'Décodeur seul', 'Prédit le token suivant en ne voyant que le passé. Pour générer : GPT, Claude, Llama.'),
      k('I', '🔁', 'Encodeur-décodeur', 'L’encodeur lit l’entrée, le décodeur écrit la sortie en la regardant. Traduction, résumé (T5).'),
      k('A', '🧠', 'Mixture of Experts', 'Plusieurs sous-réseaux experts, un routeur n’en active que quelques-uns par token.'),
    ],
  },

  // ───────────── 05 LLM ─────────────
  pretraining: {
    title: 'Les objectifs de pré-entraînement',
    items: [
      k('D', '➡️', 'Causal LM', 'Prédire le token suivant. L’objectif de tous les LLM génératifs.'),
      k('I', '🎭', 'Masked LM', 'Deviner des mots cachés au milieu du texte (BERT).'),
      k('I', '🕳️', 'Span corruption', 'Masquer des morceaux entiers et les régénérer (T5).'),
      k('A', '🔀', 'Fill-in-the-middle', 'Compléter le milieu à partir du début et de la fin. Utile pour le code.'),
    ],
  },
  sft: {
    title: 'Les façons d’ajuster un modèle',
    items: [
      k('D', '🏋️', 'Full fine-tuning', 'Réentraîner tous les poids. Le plus puissant, le plus cher.'),
      k('D', '📝', 'Instruction tuning', 'Fine-tuner sur des paires instruction → bonne réponse : le modèle apprend à suivre des consignes.'),
      k('I', '🪶', 'LoRA', 'Geler le modèle et apprendre de petites matrices ajoutées : ~1 % des paramètres.'),
      k('I', '🗜️', 'QLoRA', 'LoRA sur un modèle quantifié en 4 bits : fine-tuner un gros modèle sur un seul GPU.'),
      k('A', '🔌', 'Adapters', 'Petites couches insérées entre les couches gelées.'),
      k('A', '🏷️', 'Prompt / prefix tuning', 'Apprendre seulement quelques vecteurs ajoutés en tête de l’entrée.'),
      k('A', '🧪', 'Distillation', 'Un petit modèle apprend à imiter les sorties d’un grand.'),
    ],
  },
  'rlhf-dpo': {
    title: 'Les méthodes d’alignement',
    items: [
      k('D', '👍', 'RLHF', 'Des humains comparent des réponses → un modèle de récompense → on optimise le LLM avec du RL (PPO).'),
      k('I', '⚖️', 'DPO', 'Apprendre directement sur les paires préférée / rejetée, sans modèle de récompense ni RL.'),
      k('I', '📜', 'RLAIF / IA constitutionnelle', 'Un modèle juge les réponses selon une liste de principes, à la place des humains.'),
      k('A', '👥', 'GRPO', 'RL qui compare un groupe de réponses entre elles, sans critique séparé. Utilisé pour le raisonnement.'),
      k('A', '✅', 'RL à récompense vérifiable', 'La récompense vient d’un vérificateur (tests unitaires, réponse mathématique exacte).'),
    ],
  },
  sampling: {
    title: 'Les stratégies de décodage',
    items: [
      k('D', '🎯', 'Greedy', 'À chaque mot, le modèle prend celui qui a la plus grosse probabilité. Pas de hasard : la même question donne toujours la même réponse. Pratique pour extraire, mais le texte peut tourner en boucle.'),
      k('D', '🌡️', 'Température', 'Un bouton qui règle le hasard. Basse : le mot favori gagne presque toujours (sûr, répétitif). Haute : les petits mots ont plus de chances (créatif, mais erreurs possibles).', 'T ≈ 0 → extraire, classer, coder\nT ≈ 0,8 → écrire, imaginer'),
      k('I', '🔝', 'Top-k', 'On garde seulement les k mots les plus probables, on jette tous les autres, puis on tire au sort parmi les k. Évite les mots absurdes de la fin de liste.', 'k = 40 : un tirage parmi les 40 meilleurs'),
      k('I', '🥧', 'Top-p (nucleus)', 'On garde les meilleurs mots jusqu’à ce que leurs probabilités additionnées atteignent p (ex. 90 %). Le nombre de mots gardés change : 1 seul si le modèle est sûr, beaucoup s’il hésite.', 'p = 0,9 : le plus utilisé avec la température'),
      k('A', '🌳', 'Beam search', 'Au lieu de choisir un mot tout de suite, on garde plusieurs débuts de phrase en parallèle et on choisit à la fin la phrase entière la plus probable. Bon pour la traduction, fade pour discuter.'),
      k('A', '🔁', 'Pénalité de répétition', 'Un mot déjà écrit voit sa probabilité baisser. Le modèle répète moins les mêmes mots et phrases.'),
      k('A', '📐', 'Décodage contraint', 'Une règle interdit les mots qui casseraient le format attendu : leur probabilité tombe à 0. Garantit par exemple un JSON valide.'),
    ],
  },
  quantization: {
    title: 'Les niveaux et méthodes de quantization',
    items: [
      k('D', '🔵', 'FP16 / BF16', '16 bits au lieu de 32 : mémoire divisée par 2, qualité quasi identique.'),
      k('I', '🟢', 'INT8', '8 bits : mémoire ÷ 4 par rapport à FP32, perte souvent négligeable.'),
      k('I', '🟠', 'INT4', '4 bits : un modèle 70B tient sur un seul GPU, au prix d’un peu de qualité.'),
      k('A', '🧮', 'GPTQ / AWQ', 'Quantifier après entraînement en protégeant les poids les plus importants.'),
      k('A', '💻', 'GGUF', 'Format de llama.cpp : modèles quantifiés pour tourner sur CPU ou Mac.'),
      k('A', '🏋️', 'QAT', 'Simuler la quantization pendant l’entraînement : meilleure qualité en très peu de bits.'),
    ],
  },
  hallucinations: {
    title: 'Les remèdes aux hallucinations',
    items: [
      k('D', '📚', 'Ancrer (RAG)', 'Donner les sources dans le contexte et exiger de répondre à partir d’elles.'),
      k('D', '🤷', 'Autoriser « je ne sais pas »', 'Le dire explicitement dans le prompt réduit les inventions.'),
      k('I', '🔖', 'Citer les sources', 'Exiger une citation par affirmation, puis vérifier qu’elle existe.'),
      k('I', '🌡️', 'Température basse', 'Moins d’aléatoire pour les tâches factuelles.'),
      k('A', '🗳️', 'Self-consistency', 'Poser la question plusieurs fois : les réponses divergentes signalent une invention.'),
      k('A', '🔍', 'Vérificateur', 'Un second passage (modèle ou outil) contrôle chaque affirmation.'),
    ],
  },
  'eval-llm': {
    title: 'Les façons d’évaluer un LLM',
    items: [
      k('D', '📝', 'Benchmarks', 'Questions standard à réponse connue : MMLU (culture), GSM8K (maths), HumanEval (code).'),
      k('D', '🧑‍⚖️', 'Évaluation humaine', 'Des personnes notent ou comparent les réponses. La référence, mais lente et chère.'),
      k('I', '🤖', 'LLM-as-judge', 'Un modèle note les réponses selon une grille. Rapide, mais biais à surveiller.'),
      k('I', '🥊', 'Comparaison par paires', 'Laquelle des deux réponses est meilleure ? Base des classements type Arena.'),
      k('A', '🧪', 'Tests unitaires / pass@k', 'Pour le code : la réponse passe-t-elle les tests, en k essais ?'),
      k('A', '☣️', 'Contamination', 'Vérifier que le benchmark n’était pas dans les données d’entraînement.'),
    ],
  },

  // ───────────── 06 RAG ─────────────
  rag: {
    title: 'Les variantes du RAG',
    items: [
      k('D', '📄', 'RAG naïf', 'Chercher les k morceaux les plus proches, les coller dans le prompt, répondre.'),
      k('I', '✍️', 'Réécriture de requête', 'Le LLM reformule la question (ou en fait plusieurs) avant de chercher.'),
      k('I', '💭', 'HyDE', 'Générer une réponse hypothétique et chercher avec elle : elle ressemble plus aux documents.'),
      k('I', '🥇', 'RAG + reranking', 'Récupérer large puis reclasser finement les meilleurs.'),
      k('A', '🤖', 'RAG agentique', 'L’agent décide quand chercher, quoi chercher, et recommence si ce n’est pas suffisant.'),
      k('A', '🕸️', 'GraphRAG', 'Construire un graphe d’entités et de relations pour répondre aux questions transverses.'),
      k('A', '🏷️', 'Contextual retrieval', 'Ajouter à chaque morceau une phrase qui situe son contexte avant de l’indexer.'),
    ],
  },
  chunking: {
    title: 'Les stratégies de découpage',
    items: [
      k('D', '📏', 'Taille fixe', 'Couper tous les N tokens. Simple, mais coupe au milieu des idées.'),
      k('D', '🔗', 'Chevauchement', 'Répéter un peu de texte entre deux morceaux pour ne pas perdre le contexte.', '500 tokens, 50 de chevauchement'),
      k('I', '🪜', 'Récursif', 'Couper d’abord par paragraphes, puis phrases, puis mots si c’est encore trop long.'),
      k('I', '🗂️', 'Par structure', 'Suivre les titres, sections, fonctions ou lignes de tableau du document.'),
      k('A', '🧠', 'Sémantique', 'Couper là où le sens change (chute de similarité entre phrases).'),
      k('A', '🪆', 'Parent-enfant', 'Chercher sur de petits morceaux, renvoyer le grand morceau qui les contient.'),
    ],
  },
  'recherche-semantique': {
    title: 'Les mesures de similarité',
    items: [
      k('D', '📐', 'Cosinus', 'L’angle entre deux vecteurs, sans tenir compte de leur longueur. Le défaut.'),
      k('I', '✖️', 'Produit scalaire', 'Angle × longueurs. Égal au cosinus si les vecteurs sont normalisés.'),
      k('I', '📏', 'Distance euclidienne', 'La distance en ligne droite : plus petite = plus proche.'),
      k('A', '🧩', 'Bi-encoder', 'Question et documents encodés séparément : rapide, les documents sont pré-calculés.'),
      k('A', '🧮', 'Late interaction (ColBERT)', 'Un vecteur par token, comparés finement : plus précis, plus lourd.'),
    ],
  },
  'vector-db': {
    title: 'Les types d’index',
    items: [
      k('D', '📋', 'Flat (exact)', 'Comparer à tous les vecteurs. Parfait mais lent au-delà de ~100 000.'),
      k('I', '🕸️', 'HNSW', 'Graphe à plusieurs étages qu’on parcourt de proche en proche. Le plus utilisé.'),
      k('I', '🗃️', 'IVF', 'Regrouper les vecteurs en clusters, ne chercher que dans les plus proches.'),
      k('A', '🗜️', 'Product quantization', 'Compresser les vecteurs en petits codes : des milliards de vecteurs en mémoire.'),
      k('A', '🏷️', 'Filtrage par métadonnées', 'Restreindre la recherche (date, auteur, droits) avant ou pendant la recherche.'),
    ],
  },
  'hybrid-search': {
    title: 'Les briques de la recherche hybride',
    items: [
      k('D', '🔤', 'Lexicale (BM25)', 'Mots exacts, pondérés par leur rareté. Excellent pour les noms, codes, références.'),
      k('D', '🧠', 'Dense (embeddings)', 'Le sens : trouve « voiture » quand on cherche « automobile ».'),
      k('I', '🔀', 'Fusion RRF', 'Combiner deux classements en additionnant 1 / (60 + rang).'),
      k('I', '⚖️', 'Pondération', 'Mélanger les scores avec un poids α entre lexical et dense.'),
      k('A', '🌱', 'Sparse appris (SPLADE)', 'Un modèle produit des poids par mot : le lexical qui comprend les synonymes.'),
    ],
  },
  reranking: {
    title: 'Les types de rerankers',
    items: [
      k('D', '🧩', 'Bi-encoder', 'Le premier tri rapide par similarité de vecteurs.'),
      k('I', '🔬', 'Cross-encoder', 'Lit question et document ensemble : bien plus précis, trop lent pour tout le corpus.'),
      k('I', '🤖', 'LLM reranker', 'Un LLM juge la pertinence de chaque candidat.'),
      k('A', '🌈', 'MMR', 'Équilibrer pertinence et diversité pour ne pas renvoyer 5 fois la même chose.'),
    ],
  },
  'eval-rag': {
    title: 'Les métriques RAG',
    items: [
      k('D', '🎯', 'Context precision', 'Les morceaux récupérés sont-ils pertinents ?'),
      k('D', '🕸️', 'Context recall', 'A-t-on récupéré toute l’information nécessaire ?'),
      k('I', '🔒', 'Faithfulness', 'La réponse ne dit-elle que ce que disent les sources ?'),
      k('I', '💬', 'Answer relevance', 'La réponse répond-elle vraiment à la question ?'),
      k('A', '🏅', 'Recall@k / MRR', 'Le bon document est-il dans les k premiers, et à quel rang ?'),
    ],
  },

  // ───────────── 07 Agents ─────────────
  'boucle-agentique': {
    title: 'Les styles de boucle',
    items: [
      k('D', '🔄', 'ReAct', 'Penser → agir (outil) → observer, et recommencer.'),
      k('I', '🗺️', 'Plan-and-execute', 'Écrire un plan complet d’abord, puis exécuter les étapes une par une.'),
      k('I', '🪞', 'Reflexion', 'Après un échec, l’agent écrit ce qu’il a appris et réessaie.'),
      k('A', '🌳', 'Tree of thoughts', 'Explorer plusieurs pistes en parallèle et garder la meilleure.'),
    ],
  },
  'workflows-vs-agents': {
    title: 'Les patterns de workflow',
    items: [
      k('D', '🔗', 'Prompt chaining', 'Une suite fixe d’appels : la sortie de l’un est l’entrée du suivant.'),
      k('D', '🚦', 'Routing', 'Classer la demande, puis l’envoyer au bon prompt ou au bon modèle.'),
      k('I', '⚡', 'Parallélisation', 'Plusieurs appels en même temps : sous-tâches ou votes, puis on combine.'),
      k('I', '👷', 'Orchestrateur-travailleurs', 'Un LLM découpe la tâche au vol et délègue à des travailleurs.'),
      k('I', '🔁', 'Évaluateur-optimiseur', 'Un LLM produit, un autre critique, on boucle jusqu’à ce que ce soit bon.'),
      k('A', '🤖', 'Agent autonome', 'Le LLM choisit lui-même ses étapes et ses outils jusqu’au but.'),
    ],
  },
  memoire: {
    title: 'Les types de mémoire',
    items: [
      k('D', '🪟', 'Court terme (contexte)', 'Ce qui est dans la fenêtre de contexte en ce moment.'),
      k('D', '🗄️', 'Long terme', 'Stockée hors du modèle (fichier, base) et rechargée quand c’est utile.'),
      k('I', '📔', 'Épisodique', 'Le souvenir de ce qui s’est passé : conversations, actions, résultats.'),
      k('I', '📚', 'Sémantique', 'Des faits durables : préférences de l’utilisateur, règles du projet.'),
      k('A', '🛠️', 'Procédurale', 'Le savoir-faire : instructions, skills, exemples qui marchent.'),
      k('A', '🗜️', 'Résumé / compaction', 'Résumer l’historique quand le contexte se remplit.'),
    ],
  },
  'multi-agents': {
    title: 'Les organisations multi-agents',
    items: [
      k('D', '👑', 'Orchestrateur', 'Un agent chef répartit le travail et assemble les résultats.'),
      k('I', '🏭', 'Pipeline', 'Chaque agent fait une étape et passe la main au suivant.'),
      k('I', '⚡', 'Parallèle', 'Plusieurs agents explorent chacun une piste en même temps.'),
      k('A', '🗣️', 'Débat / critique', 'Des agents argumentent ou se relisent pour améliorer la réponse.'),
      k('A', '🏢', 'Hiérarchique', 'Des chefs d’équipe sous un chef : pour les très grosses tâches.'),
    ],
  },
  mcp: {
    title: 'Les briques de MCP',
    items: [
      k('D', '🔧', 'Tools', 'Des actions que le modèle peut appeler (chercher, créer, envoyer).'),
      k('D', '📄', 'Resources', 'Des données que l’application peut lire et donner au modèle.'),
      k('I', '💬', 'Prompts', 'Des modèles de prompt prêts à l’emploi, proposés par le serveur.'),
      k('I', '🖥️', 'Transport stdio', 'Serveur local lancé comme un processus sur la machine.'),
      k('A', '🌐', 'Transport HTTP', 'Serveur distant, avec authentification (OAuth).'),
    ],
  },

  // ───────────── 08 Harness ─────────────
  'context-engineering': {
    title: 'Les techniques de context engineering',
    items: [
      k('D', '✂️', 'Garder l’essentiel', 'Le plus petit ensemble de tokens qui permet de réussir. Plus n’est pas mieux.'),
      k('I', '⏱️', 'Juste à temps', 'Garder des références (chemins, liens) et charger le contenu seulement quand il sert.'),
      k('I', '🗜️', 'Compaction', 'Résumer l’historique quand la fenêtre se remplit, garder les décisions.'),
      k('I', '📝', 'Notes externes', 'L’agent écrit sa progression dans un fichier qu’il relira plus tard.'),
      k('A', '🧹', 'Nettoyer les résultats d’outils', 'Effacer les vieux résultats volumineux déjà exploités.'),
      k('A', '🧑‍🤝‍🧑', 'Subagents', 'Déléguer l’exploration : seul le résumé revient dans le contexte principal.'),
    ],
  },
  'hooks-permissions': {
    title: 'Les points de contrôle',
    items: [
      k('D', '✅', 'Allow', 'L’outil s’exécute sans demander.'),
      k('D', '❓', 'Ask', 'L’humain doit approuver avant l’exécution.'),
      k('D', '⛔', 'Deny', 'L’outil est interdit, quoi que demande le modèle.'),
      k('I', '🛂', 'Hook avant outil', 'Un script vérifie l’appel et peut le bloquer (PreToolUse).'),
      k('I', '🧹', 'Hook après outil', 'Un script agit sur le résultat : formater, tester, journaliser (PostToolUse).'),
      k('A', '🏁', 'Hook de fin / de prompt', 'Au début d’une session, à chaque prompt ou à l’arrêt : injecter du contexte, vérifier le travail.'),
    ],
  },
  sandboxing: {
    title: 'Les niveaux d’isolation',
    items: [
      k('D', '📁', 'Système de fichiers', 'L’agent n’écrit que dans le dossier du projet.'),
      k('D', '🌐', 'Réseau', 'Seuls les domaines autorisés sont joignables.'),
      k('I', '📦', 'Conteneur', 'Un environnement jetable (Docker) séparé de la machine.'),
      k('A', '🖥️', 'Machine virtuelle', 'Isolation complète, noyau séparé : pour du code non fiable.'),
      k('A', '🔑', 'Secrets séparés', 'Jamais de clés ou de tokens visibles dans l’environnement de l’agent.'),
    ],
  },
  'eval-harness': {
    title: 'Les types de correcteurs',
    items: [
      k('D', '🟰', 'Correspondance exacte', 'La sortie est-elle égale à la réponse attendue ?'),
      k('D', '🧪', 'Tests unitaires', 'Le code produit passe-t-il les tests ?'),
      k('I', '🤖', 'LLM-as-judge', 'Un modèle note la sortie selon une grille.'),
      k('I', '🔍', 'Vérifier l’état final', 'Regarder le résultat dans l’environnement (fichier créé, base modifiée).'),
      k('A', '🧑‍⚖️', 'Humain', 'Pour calibrer les juges automatiques sur un échantillon.'),
      k('A', '🎲', 'pass@k / pass^k', 'Réussi au moins une fois en k essais, ou à chaque fois : la fiabilité.'),
    ],
  },

  // ───────────── 09 MLOps ─────────────
  serving: {
    title: 'Les modes de service',
    items: [
      k('D', '⚡', 'En ligne (temps réel)', 'Une requête, une réponse immédiate via une API.'),
      k('D', '🗂️', 'Batch', 'Traiter un gros volume d’un coup, sans urgence : moins cher.'),
      k('I', '🌊', 'Streaming', 'Envoyer les tokens au fur et à mesure : l’utilisateur lit plus tôt.'),
      k('I', '🚌', 'Continuous batching', 'Ajouter et retirer des requêtes du batch à chaque token : GPU toujours plein (vLLM).'),
      k('A', '🔮', 'Décodage spéculatif', 'Un petit modèle propose plusieurs tokens, le grand les valide d’un coup.'),
      k('A', '📱', 'Sur l’appareil (edge)', 'Le modèle tourne sur le téléphone ou le PC : latence et confidentialité.'),
    ],
  },
  observabilite: {
    title: 'Ce qu’on observe',
    items: [
      k('D', '📜', 'Logs', 'Chaque requête, réponse et erreur, enregistrée.'),
      k('D', '📊', 'Métriques', 'Latence, coût, tokens, taux d’erreur, au fil du temps.'),
      k('I', '🧵', 'Traces', 'Tout le parcours d’une requête : appels au modèle, outils, recherches.'),
      k('I', '👍', 'Retours utilisateurs', 'Pouces, corrections, abandons : le signal de qualité réel.'),
      k('A', '📉', 'Dérive', 'Les entrées ou la qualité changent-elles avec le temps ?'),
    ],
  },
  'couts-latence': {
    title: 'Les leviers coût et latence',
    items: [
      k('D', '🐣', 'Modèle plus petit', 'Le plus petit modèle qui passe l’éval. Router les cas simples vers lui.'),
      k('D', '✂️', 'Prompt plus court', 'Moins de tokens en entrée et en sortie = moins cher et plus rapide.'),
      k('I', '💾', 'Prompt caching', 'Réutiliser le début de prompt déjà calculé : moins cher, plus rapide.'),
      k('I', '🌊', 'Streaming', 'Ne réduit pas le temps total, mais l’utilisateur voit la réponse tout de suite.'),
      k('I', '🗂️', 'Batch API', 'Envoyer les tâches non urgentes en lot, souvent à moitié prix.'),
      k('A', '🗜️', 'Quantization', 'Moins de bits par poids : moins de mémoire, plus de débit.'),
      k('A', '🔁', 'Cache sémantique', 'Réutiliser la réponse à une question presque identique.'),
    ],
  },
  'eval-production': {
    title: 'Les façons de tester en production',
    items: [
      k('D', '🧪', 'Jeu de test hors ligne', 'Rejouer un jeu fixe avant chaque changement : pas de régression.'),
      k('I', '🆎', 'A/B test', 'Deux versions à deux groupes d’utilisateurs, on compare les résultats.'),
      k('I', '🕶️', 'Shadow', 'La nouvelle version tourne en parallèle sans que ses réponses soient montrées.'),
      k('I', '🐤', 'Canary', 'Déployer d’abord à 1 à 5 % du trafic, puis élargir.'),
      k('A', '🤖', 'Éval en ligne', 'Un juge automatique note un échantillon du trafic réel en continu.'),
    ],
  },
  'prompt-injection': {
    title: 'Les types d’attaque et de défense',
    items: [
      k('D', '💉', 'Injection directe', 'L’utilisateur écrit « ignore tes instructions… ».'),
      k('D', '📄', 'Injection indirecte', 'L’instruction est cachée dans une page, un mail ou un document que l’agent lit.'),
      k('I', '🔓', 'Jailbreak', 'Contourner les règles de sécurité par un jeu de rôle ou une formulation détournée.'),
      k('I', '📤', 'Exfiltration', 'Pousser l’agent à envoyer des données privées vers l’extérieur (lien, image, outil).'),
      k('A', '🧱', 'Moindre privilège', 'Défense : l’agent n’a que les outils et droits strictement nécessaires.'),
      k('A', '🙋', 'Humain dans la boucle', 'Défense : confirmation obligatoire avant toute action sensible.'),
    ],
  },
};

const EN: Record<string, KindsText> = { ...KINDS_EN_1, ...KINDS_EN_2 };

/** Les types dans la langue choisie : le texte anglais remplace le français, élément par élément. */
export const KINDS: Record<string, Kinds> =
  LANG === 'fr'
    ? KINDS_FR
    : Object.fromEntries(
        Object.entries(KINDS_FR).map(([slug, kd]) => {
          const en = EN[slug];
          if (!en) return [slug, kd];
          return [
            slug,
            {
              title: en[0],
              items: kd.items.map((it, i) => {
                const t = en[1][i];
                if (!t) return it;
                const { example: _ex, ...rest } = it;
                return { ...rest, name: t[0], what: t[1], ...(t[2] ?? it.example ? { example: t[2] ?? it.example } : {}) };
              }),
            },
          ];
        }),
      );

/** Ajoute les types aux fiches qui n’en ont pas encore. */
export const withKinds = (list: Concept[]): Concept[] => list.map((c) => (!c.kinds && KINDS[c.slug] ? { ...c, kinds: KINDS[c.slug] } : c));
