import type { ConceptLevelExtras } from './conceptLevels';

/** English Beginner and Advanced extras of the full concept sheets. */
export const CONCEPT_EXTRAS_EN: Record<string, ConceptLevelExtras> = {
  'biais-variance': {
    debutant: {
      explain:
        'A model that is too simple misses the point (like drawing a straight line through a curve). A model that is too complicated sticks to every detail, even the noise, and gets new cases wrong. We look for the middle ground.',
      question: { q: 'What is overfitting?', a: 'The model memorizes its training examples, noise included: it is excellent on them and poor on new data.' },
    },
    avance: {
      deeper: [
        'The exact bias² + variance + noise decomposition holds for squared loss; for 0-1 loss, decompositions are less clean.',
        'Double descent: past the interpolation threshold, test error can go down again as capacity keeps growing.',
        'An ensemble reduces variance more when its models’ errors are weakly correlated.',
      ],
      question: {
        q: 'How does double descent challenge the U-shaped curve?',
        a: 'When the number of parameters exceeds what is needed to interpolate the data, test error, after a peak at the interpolation threshold, can go down again. The implicit bias of optimization (minimum-norm solutions) favors solutions that generalize: effective complexity is not the parameter count.',
      },
    },
  },
  backpropagation: {
    debutant: {
      explain: 'When the network is wrong, we go back from the end to the start to find which settings caused the error, and by how much to fix them. Then we adjust them a little.',
      question: { q: 'What is backpropagation for?', a: 'To compute, for each weight of the network, in which direction and by how much to change it to reduce the error.' },
    },
    avance: {
      deeper: [
        'It is reverse-mode autodiff: the gradient of a scalar costs about one forward pass, whatever the number of parameters.',
        'Activations must be stored; gradient checkpointing recomputes some of them to save memory.',
        'The primitives of autodiff libraries: vector-Jacobian product (reverse mode) and Jacobian-vector product (forward mode).',
      ],
      question: {
        q: 'Why reverse mode rather than forward mode in deep learning?',
        a: 'Forward mode costs one pass per input (parameter), reverse mode one pass per output. With millions of parameters and a single scalar loss, reverse mode gives the whole gradient in one backward pass.',
      },
    },
  },
  'self-attention': {
    debutant: {
      explain: 'Each word looks at all the other words of the sentence and decides which ones help it make sense. It then receives a mix of information, mostly from the words that matter to it.',
      question: { q: 'What is attention, simply put?', a: 'A mechanism that lets each word take the other words of the sentence into account, giving more weight to the relevant ones.' },
    },
    avance: {
      deeper: [
        'GQA / MQA share K and V across heads to shrink the KV cache.',
        'FlashAttention computes exact attention in tiles with an incremental softmax, without materializing the n×n matrix.',
        'RoPE applies a position-dependent rotation to Q and K: the score depends only on relative position.',
      ],
      question: {
        q: 'How does FlashAttention work and why is it faster?',
        a: 'Attention is bound by memory bandwidth, not compute. FlashAttention splits Q, K, V into tiles that fit in SRAM, computes the softmax incrementally (online softmax) and never writes the n×n matrix to HBM. The result is exact, with far fewer memory accesses and memory linear in n.',
      },
    },
  },
  lora: {
    debutant: {
      explain: 'Instead of retraining a whole huge model, we add small pieces to it and train only those. It is much cheaper, and you can keep several “adapters” for different tasks.',
      question: { q: 'Why is LoRA cheaper than classic fine-tuning?', a: 'The model is frozen and only small added matrices are trained: far fewer parameters to learn, so less memory and compute.' },
    },
    avance: {
      deeper: [
        'The α/r factor makes the learning rate less sensitive to the choice of rank.',
        'Targeting all linear layers (attention + MLP) often works better than q/v only.',
        'Variants: DoRA (separates magnitude and direction), LoRA+ (different learning rates for A and B), multi-adapter serving.',
      ],
      question: {
        q: 'Why initialize B to zero and A randomly?',
        a: 'So that BA = 0 at the start: the adapted model is exactly the base model at first, which stabilizes training. A random A keeps both matrices from staying stuck at zero, since B’s gradient depends on A.',
      },
    },
  },
  rag: {
    debutant: {
      explain: 'Before answering, we search your documents for passages about the question, then give them to the model so it answers from them.',
      question: { q: 'Why use RAG?', a: 'So the model answers with information it does not know (private or recent documents), citing its sources.' },
    },
    avance: {
      deeper: [
        'Contextual retrieval: add a short context about its document to each chunk before indexing.',
        'RRF to merge BM25 and dense: score = Σ 1 / (k + rank), without calibrating the scores.',
        'Query rewriting and decomposition for multi-hop questions; agentic search when several searches are needed.',
      ],
      question: {
        q: 'Your retrieval misses questions that contain product codes. What do you do?',
        a: 'Dense embeddings capture exact identifiers poorly. I add lexical search (BM25) in a hybrid with RRF fusion, check code normalization, add metadata filters, and measure recall@k before and after on a labeled question set.',
      },
    },
  },
  'boucle-agentique': {
    debutant: {
      explain: 'The agent thinks about what to do, uses a tool, looks at the result, then starts again until the task is done.',
      question: { q: 'What sets an agent apart from a chatbot?', a: 'A chatbot only answers. An agent can act with tools (search, run code, call APIs) and chain several steps on its own to reach a goal.' },
    },
    avance: {
      deeper: [
        'The 5 workflow patterns: prompt chaining, routing, parallelization, orchestrator-workers, evaluator-optimizer.',
        'Evaluate the trajectory, not just the result: tools called, useless steps, cost.',
        'Explicit stop criteria: task done, budget reached, deadlock detected → human escalation.',
      ],
      question: {
        q: 'When should you prefer an evaluator-optimizer pattern?',
        a: 'When evaluation criteria are clear and iterating really improves the result (translation, writing, code with tests): one model produces, another evaluates and gives feedback, in a loop until the criteria are met or a budget runs out.',
      },
    },
  },
  'agent-harness': {
    debutant: {
      explain: 'The model says what it wants to do; the harness really does it (read a file, run a command), sends back the result and checks that it is allowed.',
      question: { q: 'What is a harness?', a: 'The program around the model that lets it act: it runs its actions, returns the results, manages memory and permissions. Claude Code is an example.' },
    },
    avance: {
      deeper: [
        'Long tasks: a first session creates a plan, a progress file and tests; each later session moves one step and leaves a clean state.',
        'Keep a stable prefix (system prompt, tool definitions) to benefit from prompt caching.',
        'Compare harness variants on the same task set: the harness is evaluated like the model.',
      ],
      question: {
        q: 'How would you make an agent work on a multi-day task?',
        a: 'Split it into sessions. The first sets up the environment: feature list, progress file, startup script, tests. Each later session reads the progress, picks a single step, finishes it, tests it, commits it and updates the notes. Context stays small thanks to compaction and subagents.',
      },
    },
  },
  'context-engineering': {
    debutant: {
      explain: 'The model can only read a limited amount of text at once. Context engineering means choosing what it reads, so it gets the essentials without drowning.',
      question: { q: 'Why not give the model everything?', a: 'Its window is limited, and the more useless information you add, the worse it uses the important parts. It is also more expensive and slower.' },
    },
    avance: {
      deeper: [
        'Context rot: the ability to find and use a piece of information drops as the context gets longer.',
        'Tool results: pagination, truncation and concise formats so the window does not fill up.',
        'Structured file-based memory (todo, notes) survives compaction and restarts.',
      ],
      question: {
        q: 'What information should be kept during compaction?',
        a: 'Decisions taken and their reasons, the goal and constraints, open bugs, key modified files and the next step. Raw tool results already used and abandoned leads can be dropped.',
      },
    },
  },
};
