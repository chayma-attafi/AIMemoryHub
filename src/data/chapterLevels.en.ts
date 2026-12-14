import type { LevelContent } from './chapterLevels';

/** English Beginner and Advanced versions of each chapter. */
export const BY_LEVEL_EN: Record<string, { Beginner: LevelContent; Advanced: LevelContent }> = {
  fondations: {
    Beginner: {
      summary:
        'An AI only sees numbers. A text, an image or a sound is first turned into a list of numbers (a vector). Then the AI learns by making mistakes: it measures its error, then adjusts its settings a little to be less wrong next time. This is repeated thousands of times.',
      keyIdeas: [
        { t: 'Everything becomes numbers', d: 'A photo = pixels, a word = a list of numbers. That is what the AI works with.' },
        { t: 'Similar = close', d: 'Two similar things have close lists of numbers.' },
        { t: 'The error guides', d: 'We measure how wrong the answer is: that is the “loss”.' },
        { t: 'Small steps', d: 'At each try, the settings are nudged in the direction that reduces the error.' },
      ],
      interview: [
        'A vector is a list of numbers that represents a piece of data.',
        'Learning means reducing an error step by step (gradient descent).',
        'The learning rate is the size of each step.',
      ],
    },
    Advanced: {
      summary:
        'Learning is a non-convex optimization problem in very high dimension: we minimize an empirical loss with mini-batch SGD, using a gradient computed by reverse-mode automatic differentiation. Losses follow from maximum likelihood (MSE ↔ Gaussian noise, cross-entropy ↔ categorical distribution), and regularizers can be read as priors (L2 ↔ Gaussian, L1 ↔ Laplace).',
      keyIdeas: [
        { t: 'Likelihood and losses', d: 'Minimizing cross-entropy = maximizing log-likelihood = minimizing KL to the data distribution.' },
        { t: 'Optimization geometry', d: 'In high dimension, saddle points are more common than local minima; SGD noise helps escape them.' },
        { t: 'Conditioning', d: 'An ill-conditioned Hessian slows descent: hence momentum, Adam, normalization and warmup.' },
        { t: 'Autodiff', d: 'Reverse mode gives the gradient of a scalar for a cost close to one forward pass.' },
      ],
      interview: [
        'L2 corresponds to a Gaussian prior on the weights (MAP), L1 to a Laplace prior that pushes toward sparsity.',
        'Cross-entropy comes from the maximum likelihood of a categorical distribution.',
        'A larger batch gives a less noisy gradient; the learning rate is then often raised, with a warmup.',
      ],
    },
  },
  ml: {
    Beginner: {
      summary:
        'Instead of writing rules by hand, we show the computer many examples with the right answer (for example emails marked “spam” or “not spam”). It finds on its own a rule that separates the cases. Then we check that it works on examples it has never seen.',
      keyIdeas: [
        { t: 'Examples, not rules', d: 'We give examples with the right answer; the model infers the rule.' },
        { t: 'Two big families', d: 'Predict a number (a price) or a category (spam or not).' },
        { t: 'Test on something new', d: 'Some examples are kept aside to check the model did not just memorize.' },
        { t: 'Memorizing is failing', d: 'A model perfect on its examples but bad on new ones is “overfitting”.' },
      ],
      interview: [
        'Supervised = with the right answer; unsupervised = without.',
        'Data is split into training and test sets to measure generalization.',
        'Overfitting means memorizing instead of understanding.',
      ],
    },
    Advanced: {
      summary:
        'ML is empirical risk minimization under a capacity constraint. Generalization is controlled by regularization, and model selection by cross-validation (nested when tuning hyperparameters). In practice, data leakage, distribution shift, class imbalance and calibration do more damage than the choice of algorithm.',
      keyIdeas: [
        { t: 'Protocol before algorithm', d: 'Time-based or group split when examples are not independent; no preprocessing fitted on the test set.' },
        { t: 'Boosting in depth', d: 'Each tree fits the negative gradient of the loss; shrinkage and subsampling regularize.' },
        { t: 'Imbalance and thresholds', d: 'Pick the threshold from the business cost; PR-AUC is more informative than ROC-AUC when positives are rare.' },
        { t: 'Calibration', d: 'A score is not a probability: calibrate (Platt, isotonic) if decisions depend on it.' },
      ],
      interview: [
        'On imbalanced data: PR metrics, class weighting or resampling, then a threshold chosen from costs.',
        'Nested cross-validation avoids an optimistic score when tuning hyperparameters.',
        'Covariate shift changes P(x) but not P(y|x); detect it by comparing feature distributions.',
      ],
    },
  },
  dl: {
    Beginner: {
      summary:
        'A neural network is a big calculating machine made of layers. Each layer transforms the information a little: the first spots simple details (edges in an image), the next ones shapes, then objects. When the answer is wrong, the network automatically adjusts its millions of settings to do better.',
      keyIdeas: [
        { t: 'Stacked layers', d: 'Each layer takes the previous result and transforms it.' },
        { t: 'From simple to complex', d: 'Edges → shapes → objects: the network builds its own representations.' },
        { t: 'It corrects itself', d: 'The error flows back through the network and each setting is adjusted (backpropagation).' },
        { t: 'It needs many examples', d: 'The bigger the network, the more data and compute it needs.' },
      ],
      interview: [
        'A neuron computes a weighted sum then applies an activation function.',
        'Backpropagation computes how to correct each weight.',
        'CNNs are made for images, RNNs for sequences.',
      ],
    },
    Advanced: {
      summary:
        'Deep networks train thanks to choices that keep gradients well conditioned: activation-aware initialization, residual connections, normalization, adaptive optimizers with warmup and learning-rate decay. Their generalization despite over-parameterization is partly explained by the implicit biases of SGD (double descent, flat minima).',
      keyIdeas: [
        { t: 'Residuals', d: 'y = x + F(x) creates a direct path for the gradient and makes 100+ layer networks trainable.' },
        { t: 'Normalization', d: 'BatchNorm depends on the batch; LayerNorm / RMSNorm is the standard for Transformers.' },
        { t: 'AdamW and schedule', d: 'Decoupled weight decay, warmup then cosine decay: the default recipe for large models.' },
        { t: 'Mixed precision', d: 'bf16 for speed and memory; gradient checkpointing trades memory for compute.' },
      ],
      interview: [
        'Adam + L2 ≠ AdamW: with Adam, the L2 term is scaled by the adaptive step; AdamW decouples weight decay.',
        'Warmup avoids large unstable updates at the start, when Adam’s statistics are not yet reliable.',
        'Pre-LN (normalization before the sub-block) is more stable than Post-LN for deep Transformers.',
      ],
    },
  },
  transformers: {
    Beginner: {
      summary:
        'A Transformer reads a whole sentence at once. To understand each word, it looks at all the other words and decides which ones matter to it: that is “attention”. In “the cat sleeps because it is tired”, it understands that “it” means the cat. It is the architecture of every LLM, including Claude.',
      keyIdeas: [
        { t: 'Text is split up', d: 'Into small pieces called tokens (often parts of words).' },
        { t: 'Each token becomes a vector', d: 'A list of numbers that represents its meaning.' },
        { t: 'Attention', d: 'Each word looks at the others and focuses on the ones that matter to it.' },
        { t: 'All in parallel', d: 'It reads the whole sentence at once, which makes it fast to train.' },
      ],
      interview: [
        'Attention lets each word take the other words of the sentence into account.',
        'A token is a piece of text, often part of a word.',
        'A model like GPT or Claude generates text one token after another.',
      ],
    },
    Advanced: {
      summary:
        'A modern decoder block chains RMSNorm, causal multi-head attention with RoPE, then a SwiGLU MLP, each inside a residual connection. Attention variants (multi-query, grouped-query) shrink the KV cache, FlashAttention makes exact attention memory-efficient, and context extension relies on RoPE interpolation and sliding-window attention.',
      keyIdeas: [
        { t: 'GQA / MQA', d: 'Sharing keys and values across heads divides the KV cache size, with little quality loss.' },
        { t: 'RoPE', d: 'Encodes relative position by rotating Q and K; extendable to long contexts by interpolation.' },
        { t: 'FlashAttention', d: 'Tiled computation in SRAM: same result, far fewer reads from HBM memory.' },
        { t: 'Cost', d: '≈ 2N FLOPs per token at inference (N parameters) + O(n²) attention.' },
      ],
      interview: [
        'The KV cache takes 2 × layers × KV heads × head dim × length × bytes: GQA reduces the “KV heads” factor.',
        'Input and output embeddings are often shared (weight tying).',
        'The causal mask makes training parallel while keeping generation autoregressive.',
      ],
    },
  },
  llm: {
    Beginner: {
      summary:
        'An LLM has read a huge amount of text and learned a single game: guess the next word. Along the way, it learned the language, a lot of knowledge and a form of reasoning. Then it was taught to follow instructions and answer helpfully. Careful: it can confidently make up false things.',
      keyIdeas: [
        { t: 'Guess what comes next', d: 'It produces text one piece at a time, picking among likely continuations.' },
        { t: 'Learned by reading', d: 'Its knowledge comes from the texts seen in training, up to a certain date.' },
        { t: 'Trained to help', d: 'A second stage teaches it to follow instructions and behave well.' },
        { t: 'It can be wrong', d: 'It says what is plausible, not necessarily what is true: that is a hallucination.' },
      ],
      interview: [
        'An LLM predicts the next token.',
        'The prompt is the instruction given to the model.',
        'A hallucination is a made-up answer presented as true.',
      ],
    },
    Advanced: {
      summary:
        'Capabilities follow scaling laws (Chinchilla: ≈ 20 tokens per parameter at compute-optimal), but inference cost pushes toward over-training smaller models. Alignment combines SFT, preference optimization (RLHF with PPO, DPO and variants) and RL on verifiable rewards for reasoning. On the serving side: quantization, paged KV cache, continuous batching and speculative decoding.',
      keyIdeas: [
        { t: 'Chinchilla', d: 'At fixed compute, parameters and tokens grow together; over-training a small model cuts inference cost.' },
        { t: 'DPO', d: 'Optimizes preferences directly with a classification loss, without a reward model or PPO.' },
        { t: 'Reasoning', d: 'RL on verifiable tasks (math, code) and more compute at inference time.' },
        { t: 'Serving', d: 'PagedAttention, continuous batching, speculative decoding (a small model drafts, the big one verifies).' },
      ],
      interview: [
        'The KL penalty in RLHF keeps the policy from drifting too far from the SFT model and gaming the reward model.',
        'Speculative decoding keeps exactly the big model’s distribution thanks to accept / reject.',
        'Post-training quantization (GPTQ, AWQ) suffers mostly from outlier weights and activations.',
      ],
    },
  },
  rag: {
    Beginner: {
      summary:
        'An LLM does not know your documents (your company’s, your course notes…). RAG fixes that: when you ask a question, we first search your documents for useful passages, then give them to the model with your question. It answers from those passages and can say where the information comes from.',
      keyIdeas: [
        { t: 'Search first', d: 'Find the pieces of documents that talk about the question.' },
        { t: 'Then answer', d: 'The model reads those pieces and answers from them.' },
        { t: 'Always up to date', d: 'Just change the documents; no need to retrain the model.' },
        { t: 'Sources', d: 'The passages used can be cited, so the answer can be checked.' },
      ],
      interview: [
        'RAG = retrieval + generation.',
        'It is used to answer with information the model does not know.',
        'It reduces hallucinations, because the model relies on sources.',
      ],
    },
    Advanced: {
      summary:
        'A production RAG is designed like a search system: structure-aware chunking, context added to each chunk, hybrid search (BM25 + dense) with RRF fusion, cross-encoder reranking, query rewriting or decomposition, metadata and access-rights filtering. It is evaluated component by component, with labeled sets and calibrated LLM judges.',
      keyIdeas: [
        { t: 'Chunk context', d: 'Prefixing each chunk with a short context about its document sharply cuts retrieval failures.' },
        { t: 'Queries', d: 'Rewriting, HyDE, multi-hop decomposition, routing by question type.' },
        { t: 'Beyond top-k', d: 'Graph RAG for global questions, agentic search when several searches are needed.' },
        { t: 'Security', d: 'Filter by access rights before generation; documents may contain prompt injections.' },
      ],
      interview: [
        'Bi-encoder = precomputed vectors, fast; cross-encoder = reads question and passage together, more accurate but slow, so kept for reranking.',
        'RRF merges rankings without calibrating scores: sum of 1 / (k + rank).',
        'Even with very long contexts, RAG stays useful for cost, latency, freshness and traceability.',
      ],
    },
  },
  agentic: {
    Beginner: {
      summary:
        'An agent is an LLM that can act, not just talk. You give it a goal and tools (search the web, run code, read files). It decides what to do, looks at the result, then decides what comes next, until it is done. Like an assistant you hand a mission to.',
      keyIdeas: [
        { t: 'A goal', d: 'You tell it what to achieve, not every step.' },
        { t: 'Tools', d: 'Search, code, APIs: it uses them when it needs to.' },
        { t: 'A loop', d: 'Think, act, look at the result, start again.' },
        { t: 'Limits', d: 'You set what it is allowed to do and when it must stop.' },
      ],
      interview: [
        'An agent is an LLM that uses tools in a loop to reach a goal.',
        'Tool use is when the model asks to use a tool.',
        'A workflow follows fixed steps; an agent picks its own steps.',
      ],
    },
    Advanced: {
      summary:
        'Designing an agentic system means trading off autonomy, reliability and cost: first workflow patterns (chaining, routing, parallelization, orchestrator-workers, evaluator-optimizer), then autonomous agents when the path is unpredictable. The hard parts: tool design, error handling, error propagation in multi-agent setups, trajectory evaluation and action safety.',
      keyIdeas: [
        { t: 'Agent-tool interface', d: 'Clear names, unambiguous parameters, actionable errors, concise responses: the tool is a prompt.' },
        { t: 'Multi-agent', d: 'Parallelism and clean contexts, but more tokens and errors that spread: strict output contracts.' },
        { t: 'Evaluation', d: 'Evaluate the result and the trajectory (tools, useless steps), on realistic tasks, with several trials.' },
        { t: 'Safety', d: 'Least privilege, human confirmation of irreversible actions, isolation of untrusted data.' },
      ],
      interview: [
        'Orchestrator-workers: the orchestrator decomposes dynamically; in parallelization, subtasks are fixed in advance.',
        'A structured tool error (cause + possible fix) lets the model correct itself.',
        'MCP separates clients from tool servers: one server serves any compatible client.',
      ],
    },
  },
  harness: {
    Beginner: {
      summary:
        'An LLM on its own can only produce text. The harness is the program around it that lets it act: it sends it the task, really performs the requested actions (read a file, run a command), sends back the results, and makes sure it cannot do just anything. Claude Code is an example.',
      keyIdeas: [
        { t: 'The model proposes', d: 'It says “I want to read this file”.' },
        { t: 'The harness executes', d: 'The program really reads the file and returns its content.' },
        { t: 'It protects', d: 'It asks for permission before risky actions.' },
        { t: 'It remembers', d: 'It keeps the history and notes so the work can continue.' },
      ],
      interview: [
        'The harness is the code around the model that makes it act.',
        'Claude Code is a harness for coding with Claude.',
        'Permissions keep an agent from taking dangerous actions.',
      ],
    },
    Advanced: {
      summary:
        'The harness drives much of an agent’s performance: context strategy (compaction, file-based memory, just-in-time retrieval, progressive disclosure via skills), tool choice, permission and sandbox policy, deterministic hooks, subagent orchestration, session persistence and resumption, and an evaluation loop to compare harness variants.',
      keyIdeas: [
        { t: 'Long tasks', d: 'A first session sets up the environment (plan, progress, tests); each later session moves one step and leaves a clean state.' },
        { t: 'Progressive disclosure', d: 'Load a short description first (skill, tool), the details only when needed.' },
        { t: 'Determinism', d: 'What must always happen (lint, tests, blocking commands) goes in hooks, not in the prompt.' },
        { t: 'Prompt caching', d: 'A stable prefix (system prompt, tools) maximizes cache hits and cuts cost and latency.' },
      ],
      interview: [
        'Compaction trades fidelity for space: keep decisions, open bugs and key files.',
        'A subagent does not see the main conversation: it needs a complete brief.',
        'Changing the system prompt or tool order every turn breaks the prompt cache.',
      ],
    },
  },
  mlops: {
    Beginner: {
      summary:
        'Building a model is not enough: it has to be usable by an application (“deployed”) and keep working well. Over time, data changes and the model can get worse. You also need to watch its cost and speed.',
      keyIdeas: [
        { t: 'Deploy', d: 'Make the model reachable by an application, often through an API.' },
        { t: 'Monitor', d: 'Check that it answers well, fast and not too expensively.' },
        { t: 'Update', d: 'The world changes; the model must keep up.' },
        { t: 'Secure', d: 'Stop it from being hijacked with hidden instructions.' },
      ],
      interview: [
        'Deploying means making the model available to an application.',
        'Drift is when real data changes and the model gets worse.',
        'An API lets an application call the model.',
      ],
    },
    Advanced: {
      summary:
        'LLM production is a systems problem: latency targets (time-to-first-token, tokens/s), routing between models by difficulty, prompt caching, token budgets, trace-based observability (every model and tool call), continuous evaluation (offline on regression sets, online by sampling and judges), and defense in depth against prompt injection and exfiltration.',
      keyIdeas: [
        { t: 'Latency', d: 'TTFT depends mostly on prefill (prompt length), throughput on decoding; streaming improves perceived latency.' },
        { t: 'Routing', d: 'Small model for simple cases, large model for hard ones, with escalation by task.' },
        { t: 'Continuous eval', d: 'Every prompt, model or tool change passes a regression set before shipping.' },
        { t: 'Defense in depth', d: 'Separate instructions from data, limit rights, filter outputs, log actions.' },
      ],
      interview: [
        'Batch processing and prompt caching sharply cut cost when latency is not critical.',
        'TTFT depends mostly on prompt length; total time on the number of generated tokens.',
        'No filter blocks every injection: reduce the impact with least privilege.',
      ],
    },
  },
};
