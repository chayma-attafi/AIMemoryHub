import type { Level } from './types';
import { LANG } from '../lib/lang';
import { ESSENTIALS_EN } from './essentials.en';

/**
 * « L'essentiel » d'un chapitre : les formules et les faits à savoir par cœur,
 * chacun avec un schéma, un exemple chiffré et le piège classique.
 * Remplace la chaîne mémo pour les chapitres qui en ont un.
 */
export interface Essential {
  /** Schéma dessiné par le composant (voir Essentials.tsx). */
  viz: string;
  /** L'idée en 6 à 8 mots : ce qu'on voit d'abord. */
  gist: string;
  title: string;
  /** Le nom technique, quand le titre est en mots simples. */
  term?: string;
  /** L'explication en mots simples avec un exemple de la vie courante (niveau Débutant). */
  plain?: string;
  formula: string;
  /** Ce que dit la formule, en une phrase. */
  meaning: string;
  /** Un exemple avec de vrais nombres. */
  example: string;
  /** Le piège ou la question d'entretien. */
  trap: string;
  slug: string;
  level: Level;
}

export interface EssentialSheet {
  /** Le fil qui relie tout : une étape = une formule. */
  pipeline: { label: string; formula: string }[];
  items: Essential[];
}

const ESSENTIALS_FR: Record<string, EssentialSheet> = {
  fondations: {
    pipeline: [
      { label: 'Donnée', formula: 'x ∈ ℝⁿ' },
      { label: 'Modèle', formula: 'z = W·x + b' },
      { label: 'Probabilités', formula: 'p = softmax(z)' },
      { label: 'Perte', formula: 'L = −log p_vrai' },
      { label: 'Gradient', formula: '∂L/∂W (règle de la chaîne)' },
      { label: 'Mise à jour', formula: 'W ← W − η·∂L/∂W' },
    ],
    items: [
      {
        viz: 'dot-simple',
        gist: 'Deux flèches qui pointent pareil = deux choses qui se ressemblent.',
        title: 'Comparer deux choses',
        term: 'produit scalaire',
        plain: 'Pour une IA, chaque mot devient une flèche. « Chat » et « chien » pointent presque dans la même direction ; « chat » et « voiture », pas du tout. Le produit scalaire est le calcul qui mesure à quel point deux flèches vont dans le même sens.',
        formula: 'a·b = Σ aᵢbᵢ = ‖a‖‖b‖ cos θ',
        meaning: 'Mesure si deux vecteurs pointent dans la même direction : c’est la similarité des embeddings et le cœur de l’attention (Q·Kᵀ).',
        example: 'a = (1, 2), b = (3, 1) → a·b = 1×3 + 2×1 = 5\ncos = 1 identiques · 0 sans rapport · −1 opposés',
        trap: 'Le produit scalaire dépend de la longueur des vecteurs ; le cosinus non. On normalise avant de comparer.',
        slug: 'algebre-lineaire',
        level: 'Beginner',
      },
      {
        viz: 'layer',
        gist: 'Des nombres entrent, d’autres nombres sortent.',
        title: 'Une couche de neurones',
        term: 'produit matriciel',
        plain: 'Une couche, c’est une grille de réglages (les poids). Elle reçoit une liste de nombres, par exemple les pixels d’une photo, les mélange avec ses réglages, et ressort une nouvelle liste. Apprendre, c’est trouver les bons réglages.',
        formula: 'y = W·x + b    (m×n)·(n×1) → (m×1)',
        meaning: 'Une couche de réseau transforme un vecteur de taille n en vecteur de taille m. Les poids W sont ce qu’on apprend.',
        example: 'Entrée 784 pixels → 128 neurones :\nW est 128×784 = 100 352 poids (+ 128 biais)',
        trap: 'Les dimensions intérieures doivent être égales : (m×n)·(n×k). 80 % des bugs de shape viennent de là.',
        slug: 'algebre-lineaire',
        level: 'Beginner',
      },
      {
        viz: 'gauss',
        gist: 'La plupart des valeurs sont proches de la moyenne.',
        title: 'La moyenne et l’écart',
        term: 'espérance et variance',
        plain: 'Pense à la taille des adultes : la plupart mesurent autour de 1,70 m, très peu 1,40 m ou 2 m. La moyenne dit où est le centre ; l’écart (la variance) dit à quel point les valeurs s’étalent autour.',
        formula: 'E[X] = Σ x·p(x)     Var(X) = E[X²] − E[X]²',
        meaning: 'L’espérance est la valeur moyenne attendue ; la variance mesure la dispersion autour d’elle (écart-type σ = √Var).',
        example: 'Loi normale : 68 % des valeurs à ±1σ,\n95 % à ±2σ, 99,7 % à ±3σ',
        trap: 'La variance s’exprime au carré de l’unité ; pour parler en unité d’origine, on prend l’écart-type.',
        slug: 'probabilites',
        level: 'Beginner',
      },
      {
        viz: 'bayes',
        gist: 'Un test positif ne veut pas dire malade.',
        title: 'Théorème de Bayes',
        formula: 'P(A|B) = P(B|A) · P(A) / P(B)',
        meaning: 'Mettre à jour une croyance (a priori P(A)) avec une observation B pour obtenir l’a posteriori P(A|B).',
        example: 'Maladie : 1 personne sur 1 000. Test fiable à 99 %.\nTest positif → seulement ≈ 9 % de chances d’être malade\n(1 vrai positif pour ≈ 10 faux positifs)',
        trap: 'Oublier le taux de base P(A) : c’est l’erreur classique, et la raison pour laquelle l’accuracy trompe sur des classes rares.',
        slug: 'probabilites',
        level: 'Intermediate',
      },
      {
        viz: 'logloss',
        gist: 'Se tromper avec assurance coûte très cher.',
        title: 'Entropie croisée (log-loss)',
        formula: 'L = −Σ yᵢ log pᵢ = −log p(bonne classe)',
        meaning: 'La perte de la classification : elle punit fort une probabilité faible donnée à la bonne réponse. Minimiser L = maximiser la vraisemblance.',
        example: 'p(bonne classe) = 0,9 → L = 0,11\np(bonne classe) = 0,1 → L = 2,30   (≈ 22× plus)',
        trap: 'log(0) = −∞ : on calcule toujours à partir des logits (log-softmax stable), jamais log(softmax(z)) à la main.',
        slug: 'probabilites',
        level: 'Intermediate',
      },
      {
        viz: 'slope',
        gist: 'Le gradient indique de quel côté ça monte.',
        title: 'La pente',
        term: 'gradient',
        plain: 'Imagine-toi les yeux bandés sur une colline. Avec tes pieds, tu sens de quel côté ça monte le plus : c’est le gradient. Pour descendre, il suffit d’aller dans l’autre sens.',
        formula: '∇f = (∂f/∂x₁, …, ∂f/∂xₙ)',
        meaning: 'Le vecteur des dérivées partielles : il pointe vers la plus forte hausse de f. Pour descendre, on va dans le sens −∇f.',
        example: 'f(x, y) = x² + 3y² au point (1, 1)\n∇f = (2x, 6y) = (2, 6) → c’est y qui fait le plus monter f',
        trap: 'Le gradient est perpendiculaire aux lignes de niveau : il ne pointe pas vers le minimum, seulement vers la pente locale.',
        slug: 'gradient',
        level: 'Beginner',
      },
      {
        viz: 'chain',
        gist: 'On multiplie les dérivées, maillon par maillon.',
        title: 'Règle de la chaîne',
        formula: 'dL/dw = dL/dy · dy/dz · dz/dw',
        meaning: 'La dérivée d’une composition = le produit des dérivées locales. C’est exactement ce que fait la rétropropagation, couche par couche.',
        example: 'z = 3w, y = z², L = y + 1 à w = 1 :\ndL/dw = 1 · 2z · 3 = 1 · 6 · 3 = 18',
        trap: 'Multiplier beaucoup de dérivées < 1 fait disparaître le gradient (réseaux profonds, RNN) ; > 1, il explose.',
        slug: 'gradient',
        level: 'Intermediate',
      },
      {
        viz: 'descent',
        gist: 'Se tromper, corriger un peu, recommencer.',
        title: 'Apprendre par petits pas',
        term: 'descente de gradient',
        plain: 'Le modèle mesure son erreur, puis corrige ses réglages d’un petit pas dans le sens qui réduit l’erreur. Il répète ça des milliers de fois. La taille du pas compte : trop petit, c’est très lent ; trop grand, on saute par-dessus la solution.',
        formula: 'θ ← θ − η · ∇L(θ)',
        meaning: 'On recule d’un pas η (le learning rate) dans la direction de la pente, et on répète jusqu’à ce que la perte ne baisse plus.',
        example: 'η trop petit → des milliers de pas\nη bien choisi → converge (typique : 1e-3 avec Adam)\nη trop grand → oscille puis diverge (loss = NaN)',
        trap: 'Une loss qui devient NaN ou qui remonte : premier réflexe, baisser le learning rate.',
        slug: 'descente-gradient',
        level: 'Beginner',
      },
      {
        viz: 'fast',
        gist: 'NumPy calcule sur tout un tableau d’un coup.',
        title: 'Calculer vite avec NumPy',
        term: 'vectorisation',
        plain: 'Au lieu de traiter les nombres un par un avec une boucle, NumPy fait l’opération sur tout le tableau en une seule fois, environ 100 fois plus vite. C’est l’outil de base de tout code d’IA en Python.',
        formula: '(3, 1) + (1, 4) → (3, 4)',
        meaning: 'NumPy applique une opération à des tableaux entiers sans boucle Python, et « étire » les dimensions de taille 1 (broadcasting).',
        example: 'Boucle Python sur 1 million de nombres ≈ 100 ms\nNumPy vectorisé ≈ 1 ms (≈ 100× plus rapide)',
        trap: 'Le broadcasting ne prévient pas : (3,) + (3, 1) donne silencieusement une matrice 3×3. Vérifier les shapes.',
        slug: 'python-numpy',
        level: 'Beginner',
      },
      {
        viz: 'kl',
        gist: 'L’écart entre la vérité et le modèle.',
        title: 'Vraisemblance et divergence KL',
        formula: 'KL(P‖Q) = Σ P(x) log P(x)/Q(x) ≥ 0\nH(P, Q) = H(P) + KL(P‖Q)',
        meaning: 'La KL mesure l’écart entre la vraie distribution P et celle du modèle Q. Minimiser l’entropie croisée = minimiser la KL = maximiser la vraisemblance.',
        example: 'P = (0,5 ; 0,5)   Q = (0,9 ; 0,1)\nKL(P‖Q) = 0,5·ln(0,5/0,9) + 0,5·ln(0,5/0,1) ≈ 0,51 nat',
        trap: 'La KL n’est pas symétrique : KL(P‖Q) ≠ KL(Q‖P). Ce n’est pas une distance.',
        slug: 'probabilites',
        level: 'Advanced',
      },
      {
        viz: 'hessian',
        gist: 'Raide d’un côté, plat de l’autre : zigzag.',
        title: 'Hessien et conditionnement',
        formula: 'H = ∂²L/∂θ²     κ = λmax / λmin     stable si η < 2/λmax',
        meaning: 'Le Hessien décrit la courbure. Si une direction est bien plus raide qu’une autre (κ grand), η est limité par la raide et la descente zigzague dans la plate.',
        example: 'f = x² + 100y² → λ = 2 et 200, κ = 100\nη < 0,01 imposé par y → des centaines de pas pour x',
        trap: 'Pourquoi Adam, le momentum, la normalisation et le warmup aident : ils compensent un mauvais conditionnement.',
        slug: 'descente-gradient',
        level: 'Advanced',
      },
      {
        viz: 'svd',
        gist: 'Garder l’essentiel d’une matrice.',
        title: 'SVD et rang faible',
        formula: 'A = U·Σ·Vᵀ     A_k = Σᵢ≤k σᵢ uᵢ vᵢᵀ',
        meaning: 'Toute matrice = rotation × étirement × rotation. Garder les k plus grandes valeurs singulières donne la meilleure approximation de rang k (Eckart–Young).',
        example: 'Matrice 4096×4096 = 16,8 M paramètres\nRang 8 : 2 × 4096 × 8 = 65 536 paramètres (l’idée de LoRA)',
        trap: 'La PCA, c’est la SVD des données centrées : les axes principaux sont les colonnes de V.',
        slug: 'algebre-lineaire',
        level: 'Advanced',
      },
    ],
  },
};

export const ESSENTIALS: Record<string, EssentialSheet> =
  LANG === 'fr'
    ? ESSENTIALS_FR
    : Object.fromEntries(
        Object.entries(ESSENTIALS_FR).map(([id, s]) => {
          const en = ESSENTIALS_EN[id];
          if (!en) return [id, s];
          return [
            id,
            {
              pipeline: s.pipeline.map((p, i) => ({ ...p, label: en.pipeline[i] ?? p.label })),
              items: s.items.map((it, i) => ({ ...it, ...en.items[i] })),
            },
          ];
        }),
      );
