import { fiche, q } from './fiche';

/** Fiches : Fondations, Machine Learning, Deep Learning. */
export const FICHES_BASES = [
  // ——— 00 · Fondations
  fiche('algebre-lineaire', 'fondations', {
    tldr: 'Les vecteurs représentent les données, les matrices les transforment. Presque tout calcul d’un réseau de neurones est une multiplication de matrices.',
    intuition: 'Un vecteur est une flèche (ou une liste de coordonnées). Une matrice est une machine qui prend une flèche et la tourne, l’étire ou la projette.',
    technical:
      'Produit scalaire u·v = Σ uᵢvᵢ = ‖u‖‖v‖ cos θ : il est grand quand les vecteurs pointent dans la même direction. Une couche dense calcule y = Wx + b. Notions clés : dimension, norme, transposée, produit matriciel ((n×m)·(m×p) → n×p), valeurs propres et décomposition en valeurs singulières (SVD), utilisée par exemple pour la PCA.',
    formula: 'cos θ = (u · v) / (‖u‖ · ‖v‖)',
    pitfalls: [
      'Confondre produit matriciel et produit élément par élément.',
      'Ne pas vérifier les dimensions : (n×m)·(m×p) donne (n×p).',
      'Comparer des embeddings sans normaliser : la norme biaise le produit scalaire.',
    ],
    questions: [
      q('Débutant', 'Que mesure la similarité cosinus ?', "L'angle entre deux vecteurs, indépendamment de leur longueur : 1 = même direction, 0 = orthogonaux, −1 = opposés. On l'utilise pour comparer des embeddings."),
      q('Intermédiaire', 'À quoi sert la SVD en machine learning ?', 'Elle décompose une matrice en U·Σ·Vᵀ. Elle sert à la réduction de dimension (PCA), à la compression par approximation de rang faible (idée proche de LoRA), aux systèmes de recommandation et à l’analyse de matrices mal conditionnées.'),
    ],
    prerequisites: [],
    next: ['gradient', 'embeddings', 'pca'],
    resources: ['3b1b-nn', 'd2l'],
  }),
  fiche('probabilites', 'fondations', {
    tldr: "Les probabilités modélisent l'incertitude. Un classifieur ou un LLM produit une distribution de probabilités, et on l'entraîne en maximisant la probabilité des bonnes réponses.",
    intuition: 'Plutôt que dire « c’est un chat », le modèle dit « 92 % chat, 6 % chien, 2 % autre » : il exprime son degré de confiance.',
    technical:
      "Notions : variable aléatoire, distributions (Bernoulli, gaussienne, catégorielle), espérance, variance, probabilité conditionnelle, indépendance, théorème de Bayes. Le maximum de vraisemblance choisit les paramètres qui rendent les données observées les plus probables ; minimiser l'entropie croisée revient à faire cela pour une classification.",
    formula: 'P(A|B) = P(B|A) · P(A) / P(B)',
    pitfalls: [
      'Confondre P(A|B) et P(B|A) (erreur classique sur les tests médicaux).',
      "Traiter le score d'un modèle comme une probabilité calibrée.",
      "Oublier que corrélation n'est pas causalité.",
    ],
    questions: [
      q('Débutant', 'À quoi sert le théorème de Bayes ?', "À mettre à jour une croyance avec une nouvelle information : la probabilité d'une hypothèse sachant les données dépend de la vraisemblance des données sous cette hypothèse et de sa probabilité a priori."),
      q('Intermédiaire', "Pourquoi l'entropie croisée est-elle la perte standard en classification ?", "La minimiser revient à maximiser la log-vraisemblance des données. Elle pénalise fortement les prédictions confiantes et fausses, et donne des gradients simples et stables avec la softmax."),
    ],
    prerequisites: [],
    next: ['regression', 'metriques'],
    resources: ['statquest', 'd2l'],
  }),
  fiche('gradient', 'fondations', {
    tldr: 'Le gradient est le vecteur des dérivées partielles d’une fonction : il indique la direction dans laquelle elle augmente le plus vite. La règle de la chaîne permet de dériver des fonctions composées.',
    intuition: 'Sur une colline, le gradient est la flèche qui pointe vers la montée la plus raide. Pour descendre, on va dans le sens opposé.',
    technical:
      "Pour une perte L(θ) avec des millions de paramètres, ∇L contient ∂L/∂θᵢ pour chacun. Pour f(g(x)), la règle de la chaîne donne f'(g(x))·g'(x). Un réseau étant une composition de couches, on multiplie les dérivées locales le long du réseau : c'est ce qu'automatise la backpropagation.",
    formula: '∇L(θ) = (∂L/∂θ₁, …, ∂L/∂θₙ)',
    pitfalls: [
      'Le gradient donne une direction locale : il ne garantit pas d’atteindre le minimum global.',
      'Des dérivées locales inférieures à 1, multipliées sur beaucoup de couches, font disparaître le gradient.',
    ],
    questions: [
      q('Débutant', 'Que représente le gradient ?', "La direction et la pente de plus forte augmentation d'une fonction. On se déplace dans le sens opposé pour la faire baisser."),
      q('Intermédiaire', 'Pourquoi la règle de la chaîne est-elle centrale en deep learning ?', "Un réseau est une composition de fonctions. Le gradient de la perte par rapport à un poids d'une couche profonde s'obtient en multipliant les dérivées locales le long du chemin : c'est exactement la backpropagation."),
    ],
    prerequisites: ['algebre-lineaire'],
    next: ['descente-gradient', 'backpropagation'],
    resources: ['3b1b-nn', 'd2l'],
  }),
  fiche('descente-gradient', 'fondations', {
    tldr: 'On minimise la perte en faisant de petits pas dans la direction opposée au gradient. La taille du pas est le learning rate.',
    intuition: 'Descendre une montagne dans le brouillard : on sent la pente sous ses pieds et on fait un pas vers le bas, encore et encore.',
    technical:
      "Batch : gradient calculé sur toutes les données (précis mais lent). Stochastique (SGD) : sur un seul exemple. Mini-batch : sur un petit lot, le compromis utilisé en pratique. Un learning rate trop grand fait diverger, trop petit rend l'entraînement très lent. Les variantes (momentum, Adam) accélèrent et stabilisent la descente.",
    formula: 'θ ← θ − η · ∇L(θ)',
    code: {
      label: 'Python · minimiser (w − 3)²',
      source: `w = 0.0
for step in range(100):
    grad = 2 * (w - 3)      # dérivée de (w - 3)²
    w -= 0.1 * grad         # learning rate = 0.1
print(w)                     # ≈ 3 : le minimum`,
    },
    pitfalls: [
      'Learning rate trop élevé : la perte oscille ou explose.',
      'Ne pas mélanger les données entre les époques : mini-batchs biaisés.',
      'Variables à des échelles très différentes : la descente zigzague (normaliser les entrées).',
    ],
    questions: [
      q('Débutant', "Qu'est-ce que le learning rate ?", "La taille du pas à chaque mise à jour. Trop grand, l'entraînement diverge ; trop petit, il est très lent."),
      q('Intermédiaire', 'Différence entre batch, mini-batch et SGD ?', 'Le gradient est calculé sur toutes les données, sur un petit lot ou sur un seul exemple. Le mini-batch combine efficacité sur GPU et un bruit utile qui aide à généraliser : c’est le standard.'),
    ],
    prerequisites: ['gradient'],
    next: ['optimiseurs', 'backpropagation'],
    resources: ['3b1b-nn', 'google-mlcc'],
  }),
  fiche('python-numpy', 'fondations', {
    tldr: 'Python est le langage de l’IA. NumPy fait des calculs rapides sur des tableaux de nombres, Pandas manipule des tables de données.',
    intuition: 'NumPy, c’est une calculatrice qui traite un tableau entier d’un coup au lieu de faire une boucle nombre par nombre.',
    technical:
      'Vectorisation : écrire a * b sur des tableaux plutôt que des boucles Python (10 à 100 fois plus rapide). Broadcasting : NumPy étend automatiquement les dimensions compatibles. Pandas : DataFrame, sélection (loc, iloc), groupby, merge, valeurs manquantes. PyTorch reprend la même logique avec des tenseurs sur GPU.',
    code: {
      label: 'NumPy et Pandas',
      source: `import numpy as np
import pandas as pd

X = np.random.randn(1000, 3)
X_norm = (X - X.mean(axis=0)) / X.std(axis=0)   # broadcasting

df = pd.DataFrame({"ville": ["Lyon", "Paris", "Lyon"], "prix": [120, 300, 140]})
print(df.groupby("ville")["prix"].mean())`,
    },
    pitfalls: [
      'Boucles Python sur des millions d’éléments au lieu de vectoriser.',
      'Broadcasting silencieux qui donne une forme inattendue (vérifier .shape).',
      'Pandas : modifier une copie au lieu de l’original (SettingWithCopyWarning).',
    ],
    questions: [
      q('Débutant', "Pourquoi NumPy est-il plus rapide qu'une liste Python ?", 'Ses tableaux sont contigus en mémoire et ses opérations sont écrites en C et vectorisées : une seule opération traite tout le tableau, sans boucle Python.'),
      q('Intermédiaire', "Qu'est-ce que le broadcasting ?", "La règle qui permet d'opérer sur des tableaux de formes différentes en étendant virtuellement les dimensions de taille 1, par exemple soustraire un vecteur de moyennes à chaque ligne d'une matrice, sans copier les données."),
    ],
    prerequisites: [],
    next: ['regression'],
    resources: ['kaggle-learn'],
  }),

  // ——— 01 · Machine Learning
  fiche('regression', 'ml', {
    tldr: 'La régression linéaire prédit un nombre comme une somme pondérée des variables. La régression logistique prédit une probabilité de classe en passant cette somme dans une sigmoïde.',
    intuition: 'Linéaire : tracer la droite qui passe au plus près des points. Logistique : tracer une frontière et dire à quel point on est loin d’un côté ou de l’autre.',
    technical:
      "Linéaire : ŷ = wᵀx + b, entraînée en minimisant l'erreur quadratique. Logistique : p = σ(wᵀx + b), entraînée par entropie croisée ; sa frontière de décision est linéaire. Les coefficients sont interprétables, ce qui en fait d'excellents modèles de référence (baselines).",
    formula: 'σ(z) = 1 / (1 + e⁻ᶻ)',
    code: {
      label: 'scikit-learn',
      source: `from sklearn.linear_model import LogisticRegression

clf = LogisticRegression(max_iter=1000).fit(X_train, y_train)
proba = clf.predict_proba(X_test)[:, 1]`,
    },
    pitfalls: [
      'Malgré son nom, la régression logistique est un modèle de classification.',
      'Variables très corrélées : coefficients instables et difficiles à interpréter.',
      'Relation non linéaire : ajouter des features (polynômes, interactions) ou changer de modèle.',
    ],
    questions: [
      q('Débutant', 'Différence entre régression linéaire et logistique ?', 'La linéaire prédit une valeur continue (un prix), la logistique une probabilité d’appartenir à une classe (spam ou non), grâce à la sigmoïde.'),
      q('Intermédiaire', "Pourquoi n'utilise-t-on pas l'erreur quadratique pour la régression logistique ?", "Avec la sigmoïde, l'erreur quadratique donne une fonction non convexe et des gradients faibles quand le modèle se trompe avec confiance. L'entropie croisée est convexe pour ce modèle et correspond au maximum de vraisemblance."),
    ],
    prerequisites: ['probabilites', 'descente-gradient'],
    next: ['regularisation', 'metriques'],
    resources: ['ng-ml', 'statquest'],
  }),
  fiche('arbres', 'ml', {
    tldr: 'Un arbre de décision pose une suite de questions oui/non sur les variables. Une forêt aléatoire combine des centaines d’arbres différents et les fait voter.',
    intuition: 'Le jeu « Qui est-ce ? » : chaque question coupe les possibilités en deux, jusqu’à la réponse.',
    technical:
      "À chaque nœud, on choisit la variable et le seuil qui séparent le mieux les données (impureté de Gini, entropie, ou variance en régression). Un arbre profond sur-apprend. La forêt aléatoire (bagging) entraîne chaque arbre sur un échantillon bootstrap et un sous-ensemble de variables, puis moyenne : la variance baisse fortement.",
    pitfalls: [
      'Un arbre seul et profond sur-apprend : limiter la profondeur ou le nombre minimal d’exemples par feuille.',
      "L'importance des variables par impureté favorise les variables à beaucoup de valeurs : préférer l'importance par permutation.",
    ],
    questions: [
      q('Débutant', "Pourquoi une forêt est-elle meilleure qu'un seul arbre ?", 'Chaque arbre fait des erreurs différentes ; en moyennant beaucoup d’arbres variés, les erreurs se compensent et le modèle est plus stable et plus précis.'),
      q('Intermédiaire', 'Comment un arbre choisit-il la question à chaque nœud ?', 'Il teste les variables et seuils possibles et garde celui qui réduit le plus l’impureté (Gini ou entropie en classification, variance en régression) dans les deux groupes obtenus.'),
    ],
    prerequisites: ['probabilites'],
    next: ['boosting', 'biais-variance'],
    resources: ['kaggle-intro-ml', 'statquest'],
  }),
  fiche('boosting', 'ml', {
    tldr: 'Le gradient boosting construit de petits arbres l’un après l’autre, chacun corrigeant les erreurs des précédents. C’est souvent le meilleur modèle sur des données tabulaires.',
    intuition: 'Une équipe où chaque nouveau membre se concentre uniquement sur ce que les autres ont raté.',
    technical:
      "À chaque étape, on ajuste un arbre au gradient négatif de la perte (les résidus pour l'erreur quadratique), puis on l'ajoute avec un petit poids (learning rate). Hyperparamètres clés : nombre d'arbres, learning rate, profondeur, sous-échantillonnage. XGBoost, LightGBM et CatBoost ajoutent régularisation et gestion des valeurs manquantes et des catégories.",
    pitfalls: [
      "Trop d'arbres sans early stopping : overfitting.",
      'Learning rate élevé : moins d’arbres mais moins bonne généralisation.',
      'Fuite de données dans l’encodage des catégories (target encoding fait sans validation croisée).',
    ],
    questions: [
      q('Intermédiaire', 'Différence entre bagging et boosting ?', 'Le bagging entraîne des modèles indépendants en parallèle et les moyenne (il réduit la variance). Le boosting entraîne des modèles faibles en séquence, chacun corrigeant le précédent (il réduit surtout le biais).'),
      q('Avancé', 'Pourquoi parle-t-on de « gradient » boosting ?', "Chaque nouvel arbre approxime le gradient négatif de la perte par rapport aux prédictions actuelles : c'est une descente de gradient dans l'espace des fonctions, qui marche avec n'importe quelle perte différentiable."),
    ],
    prerequisites: ['arbres'],
    next: ['metriques'],
    resources: ['kaggle-intermediate-ml', 'statquest'],
  }),
  fiche('clustering', 'ml', {
    tldr: 'Le clustering regroupe des données sans étiquettes. K-means place k centres et rattache chaque point au centre le plus proche.',
    intuition: 'Trier des photos en piles qui se ressemblent, sans savoir à l’avance ce que représente chaque pile.',
    technical:
      "K-means alterne deux étapes jusqu'à convergence : rattacher chaque point au centre le plus proche, puis recalculer chaque centre comme la moyenne de ses points. Il faut choisir k (méthode du coude, score de silhouette) et normaliser les variables. Alternatives : DBSCAN (formes quelconques, détecte le bruit), clustering hiérarchique, mélanges gaussiens.",
    pitfalls: [
      'K-means suppose des groupes plutôt ronds et de tailles proches.',
      "Résultat dépendant de l'initialisation : utiliser k-means++ et plusieurs essais.",
      'Sans normalisation, la variable à la plus grande échelle domine.',
    ],
    questions: [
      q('Débutant', "Qu'est-ce que l'apprentissage non supervisé ?", 'Apprendre une structure dans des données sans réponse connue : regrouper des clients similaires, détecter des anomalies, réduire les dimensions.'),
      q('Intermédiaire', 'Comment choisir k dans k-means ?', "Méthode du coude sur l'inertie, score de silhouette, critère BIC pour les mélanges gaussiens, et surtout l'utilité métier des groupes obtenus."),
    ],
    prerequisites: ['algebre-lineaire'],
    next: ['pca'],
    resources: ['statquest', 'google-mlcc'],
  }),
  fiche('pca', 'ml', {
    tldr: 'La PCA trouve les directions où les données varient le plus et projette les données sur les premières : on réduit le nombre de dimensions en gardant l’essentiel de l’information.',
    intuition: 'Photographier un objet 3D sous l’angle qui montre le plus de détails : une seule image 2D en garde l’essentiel.',
    technical:
      'On centre les données, puis on calcule la matrice de covariance ou directement la SVD, et on garde les k directions de plus grande variance. Chaque composante est une combinaison linéaire des variables d’origine ; la variance expliquée indique la part d’information conservée.',
    pitfalls: [
      'Oublier de centrer et de réduire les variables.',
      'La PCA est linéaire : elle rate les structures non linéaires (t-SNE ou UMAP pour visualiser).',
      'Les composantes sont souvent difficiles à interpréter.',
    ],
    questions: [
      q('Intermédiaire', 'À quoi sert la PCA ?', 'Réduire le nombre de variables (compression, accélération, réduction du bruit), visualiser des données en 2D ou 3D, et décorréler les variables.'),
      q('Avancé', 'Quel lien entre PCA et SVD ?', 'Pour une matrice centrée X = UΣVᵀ, les colonnes de V sont les directions principales et Σ²/(n−1) les variances expliquées. On calcule la PCA par SVD, plus stable numériquement que la décomposition de la matrice de covariance.'),
    ],
    prerequisites: ['algebre-lineaire'],
    next: ['embeddings'],
    resources: ['statquest', 'd2l'],
  }),
  fiche('metriques', 'ml', {
    tldr: "Une métrique mesure la qualité d'un modèle. Le bon choix dépend du problème et du coût de chaque type d'erreur.",
    intuition: 'Un détecteur de fraude qui répond toujours « pas de fraude » a 99 % d’accuracy si 1 % des transactions sont frauduleuses… et ne sert à rien.',
    technical:
      'Classification : accuracy ; précision (parmi les positifs prédits, combien sont justes) ; rappel (parmi les vrais positifs, combien sont trouvés) ; F1 ; ROC-AUC et PR-AUC (indépendantes du seuil) ; matrice de confusion. Régression : MAE (robuste aux valeurs extrêmes), RMSE (pénalise les grosses erreurs), R².',
    formula: 'F1 = 2 · précision · rappel / (précision + rappel)',
    pitfalls: [
      "L'accuracy sur des classes déséquilibrées.",
      'Optimiser une métrique qui ne reflète pas le coût métier.',
      'Choisir le seuil de décision sur le jeu de test.',
    ],
    questions: [
      q('Débutant', 'Précision ou rappel : lequel privilégier pour détecter un cancer ?', 'Le rappel : rater un malade (faux négatif) coûte bien plus cher qu’une fausse alerte, qui sera vérifiée par d’autres examens.'),
      q('Intermédiaire', 'Quand préférer la PR-AUC à la ROC-AUC ?', 'Quand les positifs sont rares : la ROC-AUC peut rester élevée grâce aux nombreux vrais négatifs, alors que la PR-AUC montre directement la qualité sur la classe rare.'),
    ],
    prerequisites: ['probabilites'],
    next: ['validation-croisee'],
    resources: ['google-mlcc', 'statquest'],
  }),
  fiche('validation-croisee', 'ml', {
    tldr: 'On découpe les données en k parties, on entraîne k fois en testant à chaque fois sur une partie différente, puis on moyenne les scores.',
    intuition: 'Plutôt que juger un élève sur un seul examen, on lui fait passer cinq examens différents.',
    technical:
      "k-fold (souvent k = 5 ou 10) donne une estimation plus fiable et un écart-type. Stratifiée : garde la proportion des classes. Par groupe : un même patient ou client ne doit pas être à la fois dans l'entraînement et le test. Temporelle : on entraîne sur le passé et on teste sur le futur. Pour régler des hyperparamètres sans biais : validation croisée imbriquée.",
    code: {
      label: 'scikit-learn',
      source: `from sklearn.model_selection import StratifiedKFold, cross_val_score

cv = StratifiedKFold(n_splits=5, shuffle=True, random_state=0)
scores = cross_val_score(model, X, y, cv=cv, scoring="f1")
print(scores.mean(), scores.std())`,
    },
    pitfalls: [
      'Prétraiter (normaliser, sélectionner des variables) avant le découpage : fuite de données. Mettre le prétraitement dans un Pipeline.',
      'Mélanger des données temporelles.',
      'Régler les hyperparamètres et rapporter le score sur les mêmes plis.',
    ],
    questions: [
      q('Intermédiaire', 'Pourquoi la validation croisée plutôt qu’un seul découpage ?', 'Un seul découpage donne une estimation bruitée qui dépend du hasard. La validation croisée utilise toutes les données pour tester, donne une moyenne plus fiable et une idée de la variance.'),
      q('Avancé', 'Comment valider un modèle de prévision temporelle ?', "Avec un découpage chronologique (fenêtre glissante ou extensible) : on entraîne sur le passé, on teste sur la période suivante, sans jamais utiliser d'information future, y compris dans les features."),
    ],
    prerequisites: ['metriques'],
    next: ['regularisation'],
    resources: ['kaggle-intermediate-ml'],
  }),
  fiche('regularisation', 'ml', {
    tldr: 'La régularisation pénalise la complexité du modèle pour qu’il généralise au lieu d’apprendre le bruit.',
    intuition: 'Comme imposer à un élève de résumer en une page : il est obligé de garder l’essentiel.',
    technical:
      "L2 (Ridge, weight decay) ajoute λ‖w‖² : des poids petits et répartis. L1 (Lasso) ajoute λ‖w‖₁ : beaucoup de poids exactement nuls, donc une sélection de variables. Elastic Net combine les deux. En deep learning : weight decay, dropout, early stopping, data augmentation. On règle λ par validation croisée.",
    formula: 'L_total = L_données + λ · ‖w‖²',
    pitfalls: [
      'λ trop grand : underfitting.',
      'Ne pas normaliser les variables avant L1/L2 : la pénalité est injuste entre variables.',
      'Régulariser le biais (en général, on ne le fait pas).',
    ],
    questions: [
      q('Intermédiaire', 'Différence entre L1 et L2 ?', 'L2 réduit tous les poids sans les annuler ; L1 pousse beaucoup de poids exactement à zéro, ce qui sélectionne des variables. L1 est utile quand on pense que peu de variables comptent.'),
      q('Avancé', 'Pourquoi L1 produit-elle des poids exactement nuls ?', 'La boule L1 a des « coins » sur les axes : la solution du problème contraint tombe souvent sur un coin, où certains poids valent 0. Côté gradient, la pénalité garde une pente constante même près de zéro, contrairement à L2 dont la pente s’annule.'),
    ],
    prerequisites: ['biais-variance'],
    next: ['dropout'],
    resources: ['statquest', 'google-mlcc'],
  }),

  // ——— 02 · Deep Learning
  fiche('mlp', 'dl', {
    tldr: 'Un perceptron multicouche (MLP) empile des couches de neurones : chaque neurone fait une somme pondérée de ses entrées puis applique une fonction non linéaire.',
    intuition: 'Des couches de petits votants : chacun donne un avis selon ce qu’il reçoit, et la couche suivante combine ces avis.',
    technical:
      "Une couche calcule h = φ(Wx + b). Empiler des couches permet d'approcher des fonctions très complexes (théorème d'approximation universelle). Sans non-linéarité φ, tout le réseau resterait une seule transformation linéaire. Entraînement : une perte, la backpropagation et un optimiseur.",
    formula: 'h = φ(W·x + b)',
    code: {
      label: 'PyTorch',
      source: `import torch.nn as nn

model = nn.Sequential(
    nn.Linear(784, 256), nn.ReLU(),
    nn.Linear(256, 10),             # 10 classes
)`,
    },
    pitfalls: [
      'Oublier la non-linéarité entre les couches.',
      'Trop de paramètres pour peu de données : overfitting.',
      'Ne pas normaliser les entrées.',
    ],
    questions: [
      q('Débutant', 'Que fait un neurone artificiel ?', 'Il multiplie chaque entrée par un poids, additionne le tout avec un biais, puis applique une fonction d’activation qui détermine sa sortie.'),
      q('Intermédiaire', 'Pourquoi faut-il des activations non linéaires ?', 'Une composition de fonctions linéaires reste linéaire : sans non-linéarité, un réseau de 100 couches ne serait pas plus expressif qu’une seule couche.'),
    ],
    prerequisites: ['algebre-lineaire', 'regression'],
    next: ['backpropagation', 'activations'],
    resources: ['3b1b-nn', 'kaggle-intro-dl'],
  }),
  fiche('activations', 'dl', {
    tldr: "La fonction d'activation ajoute de la non-linéarité après chaque couche. ReLU est le choix par défaut, GELU domine dans les Transformers.",
    intuition: 'Un interrupteur graduel : il laisse passer le signal utile et coupe ou atténue le reste.',
    technical:
      "Sigmoïde (0 à 1) et tanh (−1 à 1) saturent : leurs dérivées tendent vers 0, d'où le vanishing gradient. ReLU = max(0, x) ne sature pas côté positif, mais des neurones peuvent « mourir » (toujours à 0). Leaky ReLU, GELU et SiLU adoucissent ce problème. En sortie : softmax pour plusieurs classes, sigmoïde pour une probabilité binaire, rien en régression.",
    formula: 'ReLU(x) = max(0, x)',
    pitfalls: [
      "Sigmoïde dans les couches cachées d'un réseau profond : gradients qui disparaissent.",
      'Appliquer une softmax avant une perte qui l’inclut déjà (CrossEntropyLoss en PyTorch).',
    ],
    questions: [
      q('Débutant', 'Pourquoi ReLU est-elle si utilisée ?', 'Elle est très simple à calculer et ne sature pas pour les valeurs positives, ce qui garde des gradients utiles et accélère l’entraînement.'),
      q('Intermédiaire', "Qu'est-ce qu'un « dying ReLU » ?", 'Un neurone dont l’entrée est toujours négative sort toujours 0 et reçoit un gradient nul : il n’apprend plus. On limite ça avec Leaky ReLU ou GELU, une bonne initialisation et un learning rate raisonnable.'),
    ],
    prerequisites: ['mlp'],
    next: ['backpropagation'],
    resources: ['d2l', '3b1b-nn'],
  }),
  fiche('optimiseurs', 'dl', {
    tldr: "L'optimiseur décide comment utiliser le gradient pour mettre à jour les poids. SGD avec momentum et AdamW sont les standards.",
    intuition: 'Le momentum, c’est une bille qui prend de l’élan : elle traverse les petits creux et ne zigzague plus dans les vallées étroites.',
    technical:
      'SGD : θ ← θ − η·g. Momentum : moyenne mobile des gradients. Adam : momentum (1er moment) + pas adapté à chaque paramètre selon la moyenne des gradients au carré (2e moment), avec correction de biais. AdamW découple le weight decay. On ajoute un planning du learning rate : warmup puis décroissance (cosinus ou linéaire).',
    formula: 'm ← β₁m + (1−β₁)g ;  v ← β₂v + (1−β₂)g² ;  θ ← θ − η · m̂ / (√v̂ + ε)',
    pitfalls: [
      'Garder le même learning rate pour SGD et Adam : leurs bonnes valeurs sont très différentes.',
      'Pas de warmup sur de grands modèles : instabilités au début.',
      'Oublier que le learning rate est souvent l’hyperparamètre le plus important.',
    ],
    questions: [
      q('Intermédiaire', "Qu'apporte Adam par rapport à SGD ?", 'Un pas adaptatif par paramètre et du momentum : il converge vite avec peu de réglages, même quand les gradients ont des échelles très différentes. SGD + momentum bien réglé généralise parfois mieux en vision.'),
      q('Avancé', 'Pourquoi AdamW plutôt qu’Adam avec une pénalité L2 ?', 'Avec Adam, une pénalité L2 ajoutée au gradient est divisée par √v : les poids à grands gradients sont moins régularisés. AdamW applique le weight decay directement aux poids, indépendamment du pas adaptatif.'),
    ],
    prerequisites: ['descente-gradient'],
    next: ['normalisation'],
    resources: ['d2l', 'karpathy-z2h'],
  }),
  fiche('cnn', 'dl', {
    tldr: 'Un réseau convolutif fait glisser de petits filtres sur une image pour détecter des motifs locaux, du plus simple (bords) au plus complexe (objets).',
    intuition: 'Une loupe qui balaie l’image : le même détecteur de « coin » ou de « rayure » est appliqué partout.',
    technical:
      'Une convolution partage les mêmes poids sur toute l’image : beaucoup moins de paramètres qu’une couche dense, et une invariance à la translation. On empile convolutions, activations et pooling ; le champ récepteur grandit avec la profondeur. Architectures clés : LeNet, AlexNet, VGG, ResNet. Les Vision Transformers concurrencent aujourd’hui les CNN.',
    pitfalls: [
      'Peu de données : partir d’un modèle pré-entraîné (transfer learning) plutôt que de zéro.',
      'Oublier la data augmentation (recadrages, flips, couleurs).',
      'Normaliser les images différemment du modèle pré-entraîné.',
    ],
    questions: [
      q('Intermédiaire', 'Pourquoi une convolution plutôt qu’une couche dense pour une image ?', 'Partage des poids (beaucoup moins de paramètres), exploitation de la structure locale des pixels et invariance à la translation : un chat reste un chat où qu’il soit dans l’image.'),
      q('Avancé', 'Comment faire du transfer learning en vision ?', 'Réutiliser un réseau pré-entraîné (ImageNet) : remplacer la dernière couche, entraîner d’abord la nouvelle tête en gelant le reste, puis dégeler progressivement avec un petit learning rate.'),
    ],
    prerequisites: ['mlp'],
    next: ['normalisation'],
    resources: ['fastai', 'kaggle-intro-dl'],
  }),
  fiche('rnn', 'dl', {
    tldr: 'Un RNN lit une séquence élément par élément en gardant un état caché qui résume ce qu’il a vu. Le LSTM ajoute des portes pour retenir l’information plus longtemps.',
    intuition: 'Lire une phrase mot à mot en gardant en tête un résumé qui se met à jour à chaque mot.',
    technical:
      "h_t = φ(W·h_{t−1} + U·x_t + b). L'entraînement par backpropagation dans le temps fait traverser de nombreux pas aux gradients, qui disparaissent ou explosent. Le LSTM (portes d'oubli, d'entrée, de sortie, cellule mémoire) et le GRU atténuent le problème. Limites : calcul séquentiel peu parallélisable et mémoire longue difficile, d'où le passage aux Transformers.",
    formula: 'h_t = tanh(W·h_{t−1} + U·x_t + b)',
    pitfalls: [
      'Gradients qui explosent : utiliser le gradient clipping.',
      'Séquences très longues : le RNN oublie le début.',
    ],
    questions: [
      q('Intermédiaire', 'Pourquoi les Transformers ont-ils remplacé les RNN ?', 'Les RNN traitent la séquence pas à pas (pas de parallélisme à l’entraînement) et retiennent mal les dépendances lointaines. L’attention relie directement toutes les positions et se calcule en parallèle sur GPU.'),
      q('Avancé', 'Comment le LSTM limite-t-il le vanishing gradient ?', 'Sa cellule mémoire est mise à jour de façon additive, contrôlée par une porte d’oubli : quand cette porte est proche de 1, le gradient traverse de nombreux pas presque sans s’atténuer.'),
    ],
    prerequisites: ['mlp', 'backpropagation'],
    next: ['self-attention'],
    resources: ['d2l', 'cs224n'],
  }),
  fiche('normalisation', 'dl', {
    tldr: 'BatchNorm et LayerNorm recentrent et remettent à l’échelle les activations d’une couche, ce qui stabilise et accélère l’entraînement.',
    intuition: 'Avant chaque étape, on remet les valeurs sur une échelle standard pour qu’aucune ne s’emballe.',
    technical:
      "BatchNorm normalise chaque canal sur le batch, puis applique γ et β appris ; en inférence, il utilise des moyennes mobiles, et il dépend de la taille du batch. LayerNorm normalise sur les features de chaque exemple, indépendamment du batch : standard des Transformers. RMSNorm divise seulement par la racine de la moyenne des carrés, sans recentrer.",
    formula: 'x̂ = (x − μ) / √(σ² + ε) ;  y = γ·x̂ + β',
    pitfalls: [
      'Oublier model.eval() en inférence avec BatchNorm : les statistiques du batch sont utilisées.',
      'BatchNorm avec de très petits batchs : statistiques bruitées.',
    ],
    questions: [
      q('Intermédiaire', 'Différence entre BatchNorm et LayerNorm ?', 'BatchNorm calcule moyenne et variance sur les exemples du batch (pour chaque feature) ; LayerNorm sur les features d’un seul exemple. LayerNorm ne dépend pas du batch, d’où son usage pour les séquences et les Transformers.'),
      q('Avancé', 'Pourquoi les Transformers récents utilisent-ils Pre-LN ?', 'En Pre-LN, la normalisation est appliquée avant chaque sous-bloc et le chemin résiduel reste une identité : les gradients restent bien conditionnés, ce qui rend l’entraînement de réseaux profonds plus stable qu’en Post-LN.'),
    ],
    prerequisites: ['optimiseurs'],
    next: ['self-attention'],
    resources: ['d2l'],
  }),
  fiche('dropout', 'dl', {
    tldr: 'Le dropout éteint au hasard une partie des neurones à chaque étape d’entraînement, ce qui empêche le réseau de trop dépendre de quelques neurones.',
    intuition: 'Une équipe où des membres sont absents au hasard chaque jour : chacun doit savoir faire un peu de tout.',
    technical:
      "Chaque neurone est mis à 0 avec une probabilité p (souvent 0,1 à 0,5) et les sorties restantes sont multipliées par 1/(1−p) pour garder la même espérance. En inférence, tout est actif. On peut le voir comme l'entraînement d'un grand ensemble de sous-réseaux qui partagent leurs poids.",
    pitfalls: [
      'Oublier de passer en mode évaluation : prédictions aléatoires.',
      'Dropout trop fort sur un petit modèle : underfitting.',
    ],
    questions: [
      q('Intermédiaire', 'Comment fonctionne le dropout ?', 'Pendant l’entraînement, on désactive au hasard une fraction des neurones à chaque itération. Le réseau apprend des représentations redondantes et robustes ; en inférence, tous les neurones sont utilisés.'),
      q('Avancé', 'Pourquoi multiplier par 1/(1−p) pendant l’entraînement ?', 'Pour que l’espérance de la sortie de chaque neurone soit la même à l’entraînement et en inférence (inverted dropout) : on n’a rien à changer au moment de prédire.'),
    ],
    prerequisites: ['regularisation'],
    next: ['normalisation'],
    resources: ['kaggle-intro-dl'],
  }),
];
