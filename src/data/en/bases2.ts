import type { ConceptText } from './conceptText';

export const BASES_EN_2: Record<string, ConceptText> = {
  'validation-croisee': {
    tldr: 'Split the data into k parts, train k times testing each time on a different part, then average the scores.',
    intuition: 'Rather than judge a student on a single exam, give them five different exams.',
    technical:
      'k-fold (often k = 5 or 10) gives a more reliable estimate and a standard deviation. Stratified: keeps class proportions. Grouped: the same patient or customer must not be in both training and test. Time-based: train on the past, test on the future. To tune hyperparameters without bias: nested cross-validation.',
    pitfalls: [
      'Preprocessing (normalizing, selecting features) before splitting: data leakage. Put preprocessing inside a Pipeline.',
      'Shuffling time-series data.',
      'Tuning hyperparameters and reporting the score on the same folds.',
    ],
    questions: [
      ['Why cross-validation rather than a single split?', 'A single split gives a noisy estimate that depends on chance. Cross-validation uses all the data for testing, gives a more reliable average and an idea of the variance.'],
      ['How do you validate a time-series forecasting model?', 'With a chronological split (sliding or expanding window): train on the past, test on the next period, never using future information, including in the features.'],
    ],
  },
  regularisation: {
    tldr: 'Regularization penalizes model complexity so that it generalizes instead of learning the noise.',
    intuition: 'Like forcing a student to summarize on one page: they have to keep the essentials.',
    technical:
      'L2 (Ridge, weight decay) adds λ‖w‖²: small, spread-out weights. L1 (Lasso) adds λ‖w‖₁: many weights exactly zero, hence feature selection. Elastic Net combines both. In deep learning: weight decay, dropout, early stopping, data augmentation. λ is tuned by cross-validation.',
    formula: 'L_total = L_data + λ · ‖w‖²',
    pitfalls: [
      'λ too large: underfitting.',
      'Not normalizing features before L1/L2: the penalty is unfair across features.',
      'Regularizing the bias (usually not done).',
    ],
    questions: [
      ['Difference between L1 and L2?', 'L2 shrinks all weights without zeroing them; L1 pushes many weights exactly to zero, which selects features. L1 is useful when you think few features matter.'],
      ['Why does L1 produce weights that are exactly zero?', 'The L1 ball has “corners” on the axes: the solution of the constrained problem often lands on a corner, where some weights are 0. On the gradient side, the penalty keeps a constant slope even near zero, unlike L2 whose slope vanishes.'],
    ],
  },
  mlp: {
    tldr: 'A multilayer perceptron (MLP) stacks layers of neurons: each neuron computes a weighted sum of its inputs then applies a non-linear function.',
    intuition: 'Layers of small voters: each gives an opinion based on what it receives, and the next layer combines those opinions.',
    technical:
      'A layer computes h = φ(Wx + b). Stacking layers can approximate very complex functions (universal approximation theorem). Without the non-linearity φ, the whole network would remain a single linear transformation. Training: a loss, backpropagation and an optimizer.',
    pitfalls: ['Forgetting the non-linearity between layers.', 'Too many parameters for little data: overfitting.', 'Not normalizing the inputs.'],
    questions: [
      ['What does an artificial neuron do?', 'It multiplies each input by a weight, adds everything up with a bias, then applies an activation function that determines its output.'],
      ['Why are non-linear activations needed?', 'A composition of linear functions stays linear: without non-linearity, a 100-layer network would be no more expressive than a single layer.'],
    ],
  },
  activations: {
    tldr: 'The activation function adds non-linearity after each layer. ReLU is the default choice, GELU dominates in Transformers.',
    intuition: 'A dimmer switch: it lets the useful signal through and cuts or dampens the rest.',
    technical:
      'Sigmoid (0 to 1) and tanh (−1 to 1) saturate: their derivatives go to 0, hence vanishing gradients. ReLU = max(0, x) does not saturate on the positive side, but neurons can “die” (always 0). Leaky ReLU, GELU and SiLU soften this. At the output: softmax for several classes, sigmoid for a binary probability, nothing for regression.',
    pitfalls: [
      'Sigmoid in the hidden layers of a deep network: vanishing gradients.',
      'Applying a softmax before a loss that already includes it (CrossEntropyLoss in PyTorch).',
    ],
    questions: [
      ['Why is ReLU so widely used?', 'It is very cheap to compute and does not saturate for positive values, which keeps useful gradients and speeds up training.'],
      ['What is a “dying ReLU”?', 'A neuron whose input is always negative always outputs 0 and gets zero gradient: it stops learning. Mitigate with Leaky ReLU or GELU, good initialization and a reasonable learning rate.'],
    ],
  },
  optimiseurs: {
    tldr: 'The optimizer decides how to use the gradient to update the weights. SGD with momentum and AdamW are the standards.',
    intuition: 'Momentum is a ball gaining speed: it rolls through small dips and stops zigzagging in narrow valleys.',
    technical:
      'SGD: θ ← θ − η·g. Momentum: moving average of gradients. Adam: momentum (1st moment) + a step adapted to each parameter from the average of squared gradients (2nd moment), with bias correction. AdamW decouples weight decay. A learning-rate schedule is added: warmup then decay (cosine or linear).',
    pitfalls: [
      'Keeping the same learning rate for SGD and Adam: their good values are very different.',
      'No warmup on large models: instabilities at the start.',
      'Forgetting that the learning rate is often the most important hyperparameter.',
    ],
    questions: [
      ['What does Adam bring over SGD?', 'A per-parameter adaptive step and momentum: it converges fast with little tuning, even when gradients have very different scales. Well-tuned SGD + momentum sometimes generalizes better in vision.'],
      ['Why AdamW rather than Adam with an L2 penalty?', 'With Adam, an L2 penalty added to the gradient is divided by √v: weights with large gradients are less regularized. AdamW applies weight decay directly to the weights, independently of the adaptive step.'],
    ],
  },
  cnn: {
    tldr: 'A convolutional network slides small filters over an image to detect local patterns, from the simplest (edges) to the most complex (objects).',
    intuition: 'A magnifying glass sweeping the image: the same “corner” or “stripe” detector is applied everywhere.',
    technical:
      'A convolution shares the same weights across the whole image: far fewer parameters than a dense layer, and translation invariance. Convolutions, activations and pooling are stacked; the receptive field grows with depth. Key architectures: LeNet, AlexNet, VGG, ResNet. Vision Transformers now compete with CNNs.',
    pitfalls: [
      'Little data: start from a pretrained model (transfer learning) rather than from scratch.',
      'Forgetting data augmentation (crops, flips, colors).',
      'Normalizing images differently from the pretrained model.',
    ],
    questions: [
      ['Why a convolution rather than a dense layer for an image?', 'Weight sharing (far fewer parameters), use of the local structure of pixels and translation invariance: a cat is still a cat wherever it is in the image.'],
      ['How do you do transfer learning in vision?', 'Reuse a pretrained network (ImageNet): replace the last layer, first train the new head with the rest frozen, then gradually unfreeze with a small learning rate.'],
    ],
  },
  rnn: {
    tldr: 'An RNN reads a sequence element by element, keeping a hidden state that summarizes what it has seen. The LSTM adds gates to retain information longer.',
    intuition: 'Reading a sentence word by word while keeping in mind a summary that updates with each word.',
    technical:
      'h_t = φ(W·h_{t−1} + U·x_t + b). Training by backpropagation through time sends gradients through many steps, where they vanish or explode. The LSTM (forget, input, output gates, memory cell) and the GRU mitigate this. Limits: sequential computation that parallelizes poorly and hard long-term memory, hence the move to Transformers.',
    pitfalls: ['Exploding gradients: use gradient clipping.', 'Very long sequences: the RNN forgets the beginning.'],
    questions: [
      ['Why did Transformers replace RNNs?', 'RNNs process the sequence step by step (no parallelism in training) and retain long-range dependencies poorly. Attention connects all positions directly and is computed in parallel on GPU.'],
      ['How does the LSTM limit vanishing gradients?', 'Its memory cell is updated additively, controlled by a forget gate: when that gate is close to 1, the gradient flows through many steps with almost no decay.'],
    ],
  },
  normalisation: {
    tldr: 'BatchNorm and LayerNorm re-center and rescale a layer’s activations, which stabilizes and speeds up training.',
    intuition: 'Before each step, values are put back on a standard scale so none of them runs away.',
    technical:
      'BatchNorm normalizes each channel over the batch, then applies learned γ and β; at inference it uses running averages, and it depends on batch size. LayerNorm normalizes over the features of each example, independently of the batch: the Transformer standard. RMSNorm only divides by the root mean square, without re-centering.',
    pitfalls: ['Forgetting model.eval() at inference with BatchNorm: batch statistics get used.', 'BatchNorm with very small batches: noisy statistics.'],
    questions: [
      ['Difference between BatchNorm and LayerNorm?', 'BatchNorm computes mean and variance over the batch examples (per feature); LayerNorm over the features of a single example. LayerNorm does not depend on the batch, hence its use for sequences and Transformers.'],
      ['Why do recent Transformers use Pre-LN?', 'In Pre-LN, normalization is applied before each sub-block and the residual path stays an identity: gradients stay well conditioned, which makes training deep networks more stable than with Post-LN.'],
    ],
  },
  dropout: {
    tldr: 'Dropout randomly switches off some neurons at each training step, which stops the network from relying too much on a few neurons.',
    intuition: 'A team where members are randomly absent each day: everyone has to be able to do a bit of everything.',
    technical:
      'Each neuron is set to 0 with probability p (often 0.1 to 0.5) and the remaining outputs are multiplied by 1/(1−p) to keep the same expectation. At inference, everything is active. It can be seen as training a large ensemble of sub-networks that share their weights.',
    pitfalls: ['Forgetting to switch to evaluation mode: random predictions.', 'Too much dropout on a small model: underfitting.'],
    questions: [
      ['How does dropout work?', 'During training, a fraction of neurons is randomly disabled at each iteration. The network learns redundant, robust representations; at inference, all neurons are used.'],
      ['Why multiply by 1/(1−p) during training?', 'So that each neuron’s expected output is the same in training and at inference (inverted dropout): nothing needs to change at prediction time.'],
    ],
  },
};
