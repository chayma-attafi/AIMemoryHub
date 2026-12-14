import type { ConceptText } from './conceptText';

export const BASES_EN_1: Record<string, ConceptText> = {
  'algebre-lineaire': {
    tldr: 'Vectors represent data, matrices transform it. Almost every computation in a neural network is a matrix multiplication.',
    intuition: 'A vector is an arrow (or a list of coordinates). A matrix is a machine that takes an arrow and rotates, stretches or projects it.',
    technical:
      'Dot product u·v = Σ uᵢvᵢ = ‖u‖‖v‖ cos θ: it is large when the vectors point in the same direction. A dense layer computes y = Wx + b. Key notions: dimension, norm, transpose, matrix product ((n×m)·(m×p) → n×p), eigenvalues and singular value decomposition (SVD), used for example in PCA.',
    pitfalls: [
      'Confusing the matrix product with the element-wise product.',
      'Not checking dimensions: (n×m)·(m×p) gives (n×p).',
      'Comparing embeddings without normalizing: the norm biases the dot product.',
    ],
    questions: [
      ['What does cosine similarity measure?', 'The angle between two vectors, regardless of their length: 1 = same direction, 0 = orthogonal, −1 = opposite. It is used to compare embeddings.'],
      ['What is SVD used for in machine learning?', 'It decomposes a matrix into U·Σ·Vᵀ. It is used for dimensionality reduction (PCA), compression by low-rank approximation (an idea close to LoRA), recommender systems and analyzing ill-conditioned matrices.'],
    ],
  },
  probabilites: {
    tldr: 'Probability models uncertainty. A classifier or an LLM outputs a probability distribution, and it is trained by maximizing the probability of the right answers.',
    intuition: 'Rather than saying “it is a cat”, the model says “92% cat, 6% dog, 2% other”: it expresses its confidence.',
    technical:
      'Notions: random variable, distributions (Bernoulli, Gaussian, categorical), expectation, variance, conditional probability, independence, Bayes’ theorem. Maximum likelihood picks the parameters that make the observed data most probable; minimizing cross-entropy does exactly that for classification.',
    pitfalls: [
      'Confusing P(A|B) and P(B|A) (the classic medical-test mistake).',
      'Treating a model score as a calibrated probability.',
      'Forgetting that correlation is not causation.',
    ],
    questions: [
      ['What is Bayes’ theorem for?', 'Updating a belief with new information: the probability of a hypothesis given the data depends on the likelihood of the data under that hypothesis and on its prior probability.'],
      ['Why is cross-entropy the standard classification loss?', 'Minimizing it is the same as maximizing the log-likelihood of the data. It strongly penalizes confident wrong predictions and gives simple, stable gradients with softmax.'],
    ],
  },
  gradient: {
    tldr: 'The gradient is the vector of a function’s partial derivatives: it gives the direction in which the function rises fastest. The chain rule lets you differentiate composed functions.',
    intuition: 'On a hill, the gradient is the arrow pointing to the steepest climb. To go down, walk the opposite way.',
    technical:
      'For a loss L(θ) with millions of parameters, ∇L contains ∂L/∂θᵢ for each one. For f(g(x)), the chain rule gives f′(g(x))·g′(x). A network being a composition of layers, local derivatives are multiplied along the network: that is what backpropagation automates.',
    pitfalls: [
      'The gradient gives a local direction: it does not guarantee reaching the global minimum.',
      'Local derivatives below 1, multiplied across many layers, make the gradient vanish.',
    ],
    questions: [
      ['What does the gradient represent?', 'The direction and slope of a function’s steepest increase. We move the opposite way to make it go down.'],
      ['Why is the chain rule central to deep learning?', 'A network is a composition of functions. The gradient of the loss with respect to a weight in a deep layer is obtained by multiplying local derivatives along the path: that is exactly backpropagation.'],
    ],
  },
  'descente-gradient': {
    tldr: 'We minimize the loss by taking small steps opposite to the gradient. The step size is the learning rate.',
    intuition: 'Walking down a mountain in the fog: you feel the slope under your feet and take a step downhill, again and again.',
    technical:
      'Batch: gradient computed on all the data (accurate but slow). Stochastic (SGD): on a single example. Mini-batch: on a small batch, the compromise used in practice. Too large a learning rate diverges, too small makes training very slow. Variants (momentum, Adam) speed up and stabilize descent.',
    codeLabel: 'Python · minimize (w − 3)²',
    pitfalls: [
      'Learning rate too high: the loss oscillates or explodes.',
      'Not shuffling the data between epochs: biased mini-batches.',
      'Features on very different scales: descent zigzags (normalize the inputs).',
    ],
    questions: [
      ['What is the learning rate?', 'The step size at each update. Too big and training diverges; too small and it is very slow.'],
      ['Difference between batch, mini-batch and SGD?', 'The gradient is computed on all the data, on a small batch or on a single example. Mini-batch combines GPU efficiency with useful noise that helps generalization: it is the standard.'],
    ],
  },
  'python-numpy': {
    tldr: 'Python is the language of AI. NumPy does fast math on arrays of numbers, Pandas handles data tables.',
    intuition: 'NumPy is a calculator that processes a whole array at once instead of looping number by number.',
    technical:
      'Vectorization: write a * b on arrays rather than Python loops (10 to 100 times faster). Broadcasting: NumPy automatically extends compatible dimensions. Pandas: DataFrame, selection (loc, iloc), groupby, merge, missing values. PyTorch follows the same logic with tensors on GPU.',
    codeLabel: 'NumPy and Pandas',
    pitfalls: [
      'Python loops over millions of elements instead of vectorizing.',
      'Silent broadcasting that produces an unexpected shape (check .shape).',
      'Pandas: modifying a copy instead of the original (SettingWithCopyWarning).',
    ],
    questions: [
      ['Why is NumPy faster than a Python list?', 'Its arrays are contiguous in memory and its operations are written in C and vectorized: a single operation processes the whole array, with no Python loop.'],
      ['What is broadcasting?', 'The rule that lets you operate on arrays of different shapes by virtually extending size-1 dimensions, for example subtracting a vector of means from each row of a matrix, without copying data.'],
    ],
  },
  regression: {
    tldr: 'Linear regression predicts a number as a weighted sum of the features. Logistic regression predicts a class probability by passing that sum through a sigmoid.',
    intuition: 'Linear: draw the line that passes closest to the points. Logistic: draw a boundary and say how far you are on one side or the other.',
    technical:
      'Linear: ŷ = wᵀx + b, trained by minimizing squared error. Logistic: p = σ(wᵀx + b), trained with cross-entropy; its decision boundary is linear. The coefficients are interpretable, which makes them excellent baselines.',
    pitfalls: [
      'Despite its name, logistic regression is a classification model.',
      'Highly correlated features: unstable coefficients that are hard to interpret.',
      'Non-linear relationship: add features (polynomials, interactions) or change model.',
    ],
    questions: [
      ['Difference between linear and logistic regression?', 'Linear predicts a continuous value (a price), logistic a probability of belonging to a class (spam or not), thanks to the sigmoid.'],
      ['Why not use squared error for logistic regression?', 'With the sigmoid, squared error gives a non-convex function and weak gradients when the model is confidently wrong. Cross-entropy is convex for this model and matches maximum likelihood.'],
    ],
  },
  arbres: {
    tldr: 'A decision tree asks a series of yes/no questions about the features. A random forest combines hundreds of different trees and lets them vote.',
    intuition: 'The game “Guess Who?”: each question cuts the possibilities in two, until the answer.',
    technical:
      'At each node, pick the feature and threshold that best split the data (Gini impurity, entropy, or variance for regression). A deep tree overfits. A random forest (bagging) trains each tree on a bootstrap sample and a subset of features, then averages: variance drops sharply.',
    pitfalls: [
      'A single deep tree overfits: limit the depth or the minimum examples per leaf.',
      'Impurity-based feature importance favors features with many values: prefer permutation importance.',
    ],
    questions: [
      ['Why is a forest better than a single tree?', 'Each tree makes different mistakes; averaging many varied trees makes the errors cancel out, so the model is more stable and more accurate.'],
      ['How does a tree choose the question at each node?', 'It tests possible features and thresholds and keeps the one that most reduces impurity (Gini or entropy for classification, variance for regression) in the two resulting groups.'],
    ],
  },
  boosting: {
    tldr: 'Gradient boosting builds small trees one after another, each correcting the errors of the previous ones. It is often the best model on tabular data.',
    intuition: 'A team where each new member focuses only on what the others missed.',
    technical:
      'At each step, a tree is fitted to the negative gradient of the loss (the residuals for squared error), then added with a small weight (learning rate). Key hyperparameters: number of trees, learning rate, depth, subsampling. XGBoost, LightGBM and CatBoost add regularization and handling of missing values and categories.',
    pitfalls: [
      'Too many trees without early stopping: overfitting.',
      'High learning rate: fewer trees but worse generalization.',
      'Data leakage in category encoding (target encoding done without cross-validation).',
    ],
    questions: [
      ['Difference between bagging and boosting?', 'Bagging trains independent models in parallel and averages them (it reduces variance). Boosting trains weak models in sequence, each correcting the previous one (it mostly reduces bias).'],
      ['Why is it called “gradient” boosting?', 'Each new tree approximates the negative gradient of the loss with respect to the current predictions: it is gradient descent in function space, which works with any differentiable loss.'],
    ],
  },
  clustering: {
    tldr: 'Clustering groups data without labels. K-means places k centers and assigns each point to the nearest center.',
    intuition: 'Sorting photos into piles that look alike, without knowing in advance what each pile represents.',
    technical:
      'K-means alternates two steps until convergence: assign each point to the nearest center, then recompute each center as the mean of its points. You must choose k (elbow method, silhouette score) and normalize the features. Alternatives: DBSCAN (any shape, detects noise), hierarchical clustering, Gaussian mixtures.',
    pitfalls: [
      'K-means assumes fairly round groups of similar sizes.',
      'Result depends on initialization: use k-means++ and several runs.',
      'Without normalization, the feature with the largest scale dominates.',
    ],
    questions: [
      ['What is unsupervised learning?', 'Learning a structure in data without known answers: grouping similar customers, detecting anomalies, reducing dimensions.'],
      ['How do you choose k in k-means?', 'Elbow method on inertia, silhouette score, BIC for Gaussian mixtures, and above all the business usefulness of the resulting groups.'],
    ],
  },
  pca: {
    tldr: 'PCA finds the directions where data varies most and projects the data onto the first ones: it reduces the number of dimensions while keeping most of the information.',
    intuition: 'Photographing a 3D object from the angle that shows the most detail: a single 2D image keeps most of it.',
    technical:
      'Center the data, then compute the covariance matrix or directly the SVD, and keep the k directions of largest variance. Each component is a linear combination of the original features; explained variance tells how much information is kept.',
    pitfalls: [
      'Forgetting to center and scale the features.',
      'PCA is linear: it misses non-linear structure (t-SNE or UMAP for visualization).',
      'Components are often hard to interpret.',
    ],
    questions: [
      ['What is PCA used for?', 'Reducing the number of features (compression, speed-up, noise reduction), visualizing data in 2D or 3D, and decorrelating features.'],
      ['How are PCA and SVD related?', 'For a centered matrix X = UΣVᵀ, the columns of V are the principal directions and Σ²/(n−1) the explained variances. PCA is computed via SVD, which is numerically more stable than decomposing the covariance matrix.'],
    ],
  },
  metriques: {
    tldr: 'A metric measures a model’s quality. The right choice depends on the problem and on the cost of each type of error.',
    intuition: 'A fraud detector that always answers “no fraud” has 99% accuracy if 1% of transactions are fraudulent… and is useless.',
    technical:
      'Classification: accuracy; precision (among predicted positives, how many are right); recall (among true positives, how many are found); F1; ROC-AUC and PR-AUC (threshold-independent); confusion matrix. Regression: MAE (robust to extreme values), RMSE (penalizes big errors), R².',
    formula: 'F1 = 2 · precision · recall / (precision + recall)',
    pitfalls: [
      'Accuracy on imbalanced classes.',
      'Optimizing a metric that does not reflect the business cost.',
      'Choosing the decision threshold on the test set.',
    ],
    questions: [
      ['Precision or recall: which matters more for detecting cancer?', 'Recall: missing a sick patient (false negative) costs far more than a false alarm, which other tests will check.'],
      ['When should you prefer PR-AUC over ROC-AUC?', 'When positives are rare: ROC-AUC can stay high thanks to the many true negatives, while PR-AUC directly shows quality on the rare class.'],
    ],
  },
};
