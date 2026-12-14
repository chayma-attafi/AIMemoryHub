import type { ConceptText } from './conceptText';

export const ORIGINALS_EN: Record<string, ConceptText> = {
  'biais-variance': {
    title: 'Bias-variance trade-off',
    tldr: 'A model’s error on new data comes from three sources: bias (model too simple, it misses the real trend), variance (model too sensitive to the training data) and irreducible noise. Reducing one often raises the other.',
    intuition: 'Picture shots at a target. High bias: all shots grouped, but far from the center. High variance: centered on average, but widely scattered. A good model is both grouped and centered.',
    technical:
      'For squared loss, expected error decomposes exactly. A model that is too simple underfits: high error in training AND test. A model that is too complex overfits: low training error, high test error. Diagnose with learning curves and act on model complexity, regularization, more data or model ensembles (bagging reduces variance, boosting reduces bias).',
    formula: 'E[(y − ŷ)²] = Bias² + Variance + σ² (noise)',
    codeLabel: 'scikit-learn · compare complexity',
    pitfalls: [
      'Evaluating on the training data: you never see overfitting.',
      'Believing more data fixes everything: it reduces variance, not bias.',
      'Large deep networks can show “double descent”: the classic U curve is not a universal law.',
    ],
    questions: [
      ['Explain the bias-variance trade-off with an example.', 'A linear regression on parabola-shaped data has high bias: it cannot capture the curvature, whatever the data. A degree-15 polynomial has high variance: it passes through every training point and changes completely if a few points change. The right model minimizes the sum of both, chosen with cross-validation.'],
      ['Your model scores 99% in training and 70% in test. What do you do?', 'That is overfitting (high variance). Options: more data or data augmentation, regularization (L1/L2, dropout), a simpler model, early stopping, fewer features, bagging. Also check there is no data leakage or distribution difference between train and test.'],
      ['Bagging or boosting: which reduces bias, which reduces variance?', 'Bagging (e.g. random forest) averages models trained on bootstrap samples: it mostly reduces variance. Boosting trains weak models in sequence, each correcting the previous one’s errors: it mostly reduces bias (but can overfit if not regularized).'],
    ],
  },
  backpropagation: {
    tldr: 'Backpropagation efficiently computes the gradient of the loss with respect to every weight in the network, applying the chain rule from the output back to the input. Those gradients are then used to update the weights by gradient descent.',
    intuition: 'When the final result is wrong, each layer receives “its share of the blame” for the error, passed from the last layer to the first. Each weight is then corrected in proportion to its contribution to the error.',
    technical:
      'Forward pass: compute outputs layer by layer and keep the intermediate activations. Backward pass: start from ∂L/∂output and go back with the chain rule; each operation needs only its local derivative. The cost is of the same order as the forward pass (about 2 times). It is a special case of reverse-mode automatic differentiation, implemented by PyTorch (autograd) or JAX.',
    formula: '∂L/∂w = ∂L/∂y · ∂y/∂z · ∂z/∂w   (chain rule)',
    codeLabel: 'PyTorch · one training step',
    pitfalls: [
      'Forgetting zero_grad(): PyTorch adds gradients from one iteration to the next.',
      'Vanishing (sigmoid, deep nets) or exploding (RNN) gradients: ReLU, good initialization, normalization, residual connections, gradient clipping.',
      'Confusing backprop (computing the gradient) with gradient descent (using the gradient).',
    ],
    questions: [
      ['What is the vanishing gradient and how do you limit it?', 'Multiplying many derivatives below 1 (e.g. sigmoid, whose derivative is at most 0.25) makes the gradient tiny in the first layers, which stop learning. Fixes: ReLU/GELU activations, He/Xavier initialization, BatchNorm/LayerNorm, residual connections (ResNet, Transformers), and LSTM/GRU for RNNs.'],
      ['Why are activations kept during the forward pass?', 'Local derivatives need them during the backward pass (e.g. the gradient of a multiplication by w depends on the input). That is why training uses much more memory than inference. Gradient checkpointing trades that memory for recomputation.'],
    ],
  },
  'self-attention': {
    tldr: 'Each token “looks at” every other token in the sequence and builds its new representation as a weighted average of their values. The weights come from the similarity between its query and the other tokens’ keys.',
    intuition: 'In “The cat did not eat because it was sick”, the word “it” must know it refers to “cat”. Attention lets it give a high weight to “cat” and a low one to the other words, in a single step, whatever the distance.',
    technical:
      'Q, K and V are three linear projections of the input embeddings. The scores QKᵀ measure the compatibility between each pair of tokens. They are divided by √dₖ so the softmax does not saturate, the softmax is applied row by row, then V is weighted. In a decoder (GPT), a causal mask stops each token from seeing future tokens.',
    pitfalls: [
      'O(n²) cost in sequence length: that is the limit of long contexts.',
      'Self-attention (Q, K, V come from the same sequence) ≠ cross-attention (Q comes from the decoder, K and V from the encoder).',
      'Without a causal mask, a decoder “sees” future tokens during training.',
      'Attention alone ignores word order: positional encoding is needed.',
    ],
    questions: [
      ['Why divide by √dₖ?', 'When dₖ is large, the dot products QKᵀ have a large variance. The softmax then saturates (one weight close to 1, the others close to 0) and gradients become tiny. Dividing by √dₖ brings the score variance back to about 1.'],
      ['What is the point of multi-head attention?', 'Each head learns its own Q, K, V projections and can capture a different type of relation (syntax, coreference, position…). The heads’ outputs are concatenated then projected.'],
      ['What is the complexity of attention and how can it be reduced?', 'O(n²·d) in time and O(n²) in memory for a sequence of n tokens. Options: FlashAttention (exact computation but memory-optimized), sparse or sliding-window attention, and the KV cache to speed up generation.'],
    ],
  },
  lora: {
    title: 'LoRA and QLoRA',
    tldr: 'LoRA adapts a large model by freezing its weights and training only two small low-rank matrices added to some layers. Often less than 1% of the parameters are trained, with quality close to full fine-tuning.',
    intuition: 'Rather than rewriting a whole book to adapt it, you add sticky notes in the margins. The book (the base model) does not change, and you can swap the set of notes (the adapter) depending on the task.',
    technical:
      'For a weight matrix W (d×k), learn ΔW = B·A with B (d×r) and A (r×k), where r ≪ min(d, k) (often 8 to 64). B is initialized to zero, so the model starts exactly from the base model. The update is scaled by α/r. After training, W + BA can be merged: no inference overhead. QLoRA loads the base model quantized to 4 bits and trains LoRA adapters on top, which allows fine-tuning large models on a single GPU.',
    pitfalls: [
      'LoRA mostly learns a style, a format or a task: it is not the right method to add lots of factual knowledge (prefer RAG).',
      'Too low a rank or too few targeted layers can limit quality.',
      'Too high a learning rate quickly causes forgetting or instability.',
    ],
    questions: [
      ['Why does LoRA work with such a low rank?', 'The hypothesis (checked empirically in the paper) is that the update needed to adapt a pretrained model has a low “intrinsic rank”: the adaptation lives in a small subspace. So a full ΔW matrix is not needed.'],
      ['What is the difference between LoRA and QLoRA?', 'QLoRA quantizes the frozen base model to 4 bits (NF4 format), with double quantization and paged optimizers, then trains LoRA adapters in higher precision. Memory needs drop sharply, for very similar quality.'],
      ['Full fine-tuning, LoRA or prompt engineering: how to choose?', 'First prompt engineering (and RAG for knowledge): fast and training-free. LoRA when you need a consistent behavior, format or style the prompt cannot get, with few resources and swappable adapters. Full fine-tuning when you have lots of data, compute, and a deep change to learn.'],
    ],
  },
  rag: {
    title: 'RAG pipeline',
    tldr: 'RAG (Retrieval-Augmented Generation) searches a document base for relevant passages and adds them to the prompt, so the model answers from up-to-date, citable sources rather than from memory alone.',
    intuition: 'It is an open-book exam: instead of memorizing everything, the model checks the right pages before answering. Answer quality depends mostly on the quality of the pages found.',
    technical:
      'Indexing (offline): split documents into chunks, compute an embedding per chunk, store them in a vector database with their metadata. Query (online): compute the question’s embedding, retrieve the top-k closest chunks (often with hybrid search using BM25), rerank them, then insert them into the prompt with the instruction to answer only from these sources and cite them.',
    codeLabel: 'Python · the core of retrieval',
    pitfalls: [
      'Chunks too big drown the information, too small lose context: evaluate, do not guess.',
      'Not evaluating retrieval and generation separately: you cannot tell where the problem is.',
      'Vector search only: proper names, codes and exact identifiers work better with BM25 (hybrid search).',
      'Too many chunks: the model can ignore information in the middle of a long context (“lost in the middle”).',
    ],
    questions: [
      ['RAG or fine-tuning: how to choose?', 'RAG brings knowledge: up to date, citable, editable without retraining, and it reduces hallucinations. Fine-tuning changes behavior: style, format, specialized task, domain vocabulary. For a changing document base, RAG; for a constant output format, fine-tuning. Both can be combined. RAG adds latency and depends on retrieval quality.'],
      ['How do you evaluate a RAG system?', 'Separately: (1) retrieval with a labeled question set, using recall@k, precision and MRR; (2) generation with faithfulness to sources (groundedness), answer relevance and accuracy. Tools: a hand-built test set, LLM-as-judges calibrated on human labels, frameworks like Ragas.'],
      ['What are hybrid search and reranking?', 'Hybrid search combines lexical search (BM25, good at exact words) and vector search (good at meaning), then merges the results (e.g. Reciprocal Rank Fusion). Reranking takes the ~50 best candidates with a more accurate but slower model (cross-encoder) that reads the question and the chunk together, and keeps the best.'],
    ],
  },
  'boucle-agentique': {
    title: 'Agentic loop and ReAct',
    tldr: 'An agent is an LLM that, in a loop, decides on an action (calling a tool), observes the result, then decides what comes next, until the task is done. ReAct is the pattern that alternates reasoning (Thought) and action (Action → Observation).',
    intuition: 'Like a person looking for information: they think, type a search, read the result, adjust the search, and stop when they have the answer. The model does not know the path in advance: it discovers it through observations.',
    technical:
      'The LLM receives the task and the list of tools (name, description, JSON schema of parameters). At each turn, it answers either with final text or with a tool call. The code (the harness) runs the tool and returns the result into the conversation. Anthropic distinguishes workflows (paths predefined by code: prompt chaining, routing, parallelization, orchestrator-workers, evaluator-optimizer) from agents (the model directs its own process). Rule: start with the simplest solution, add autonomy only if it brings a measurable gain.',
    codeLabel: 'Pseudo-code · ReAct',
    pitfalls: [
      'No step limit: infinite loops and exploding costs.',
      'Poorly described or overlapping tools: the model chooses badly.',
      'Tool errors hidden from the model: it cannot correct its strategy.',
      'Using an agent where a fixed workflow is enough: more expensive, less predictable.',
    ],
    questions: [
      ['What is the difference between a workflow and an agent?', 'In a workflow, the code defines the sequence of LLM and tool calls: predictable and easy to test. In an agent, the LLM dynamically decides which tools to use and when to stop: flexible for open tasks, but more expensive and harder to control. Choose an agent when the number of steps cannot be predicted.'],
      ['How do you make an agent reliable in production?', 'Few tools, well named and documented, with explicit errors; step, time and cost limits; human approval of sensitive actions; logs and traces of each step; evaluation sets on real tasks; checkpoints and resumption; least privilege on permissions.'],
    ],
  },
  'agent-harness': {
    title: 'What is a harness?',
    tldr: 'The harness is all the code around the model that turns it into an agent: the call loop, tool execution, context management, permissions, state and hooks. The model decides; the harness executes, controls and remembers. Claude Code and the Claude Agent SDK are harnesses.',
    intuition: 'The model is the engine, the harness is the car: steering, brakes, dashboard, tank. The same engine gives very different results depending on the car it is put in.',
    technical:
      'Building blocks of a harness: (1) the agentic loop (model call → tool_use → execution → tool_result); (2) the tool catalog and its schemas; (3) context management: system prompt, instruction files (CLAUDE.md), compaction when the window fills, progressive loading (skills); (4) permissions and sandboxing; (5) hooks, code run before or after certain events (e.g. block a command, run the tests); (6) subagents with their own context; (7) state and session resumption. Not to be confused with an evaluation harness (e.g. lm-evaluation-harness), which runs benchmarks.',
    codeLabel: 'Python · Anthropic SDK, the minimal loop',
    pitfalls: [
      'Letting the context grow without limit: cost, slowness and lower quality.',
      'Giving too many tools or overly broad permissions (“capability bloat”).',
      'Not returning tool errors to the model in a usable form.',
      'No iteration limit or guardrails on irreversible actions.',
    ],
    questions: [
      ['What is the difference between the model and the harness?', 'The model predicts the next response: text or a tool call. The harness is the program that calls it in a loop, really runs the tools, applies permissions, manages context and state. Two different harnesses with the same model can perform very differently on the same task.'],
      ['How do you handle a long task that exceeds the context window?', 'Compaction (summarize the history and restart from that summary), structured note-taking outside the context (progress file, todo list), subagents that explore in their own context and return only a summary, on-demand loading of tools and instructions (skills), and “just-in-time” retrieval rather than loading everything up front.'],
      ['What are hooks for?', 'They are scripts the harness runs at precise moments (before a tool call, after a file edit, at the end of a task…). They make certain rules deterministic instead of depending on the model: block a dangerous command, format the code, run the tests, log.'],
    ],
  },
  'context-engineering': {
    title: 'Context engineering and compaction',
    tldr: 'Context engineering means choosing, at each step, the smallest set of high-signal information to put in the model’s window. Context is a limited resource: the longer and noisier it is, the worse the model uses it.',
    intuition: 'A cluttered desk slows everyone down. Better to put on the desk only the files needed for the current task, and keep the rest in drawers you open when needed.',
    technical:
      'Levers: a clear system prompt at the right level of abstraction; few, non-overlapping tools; a few well-chosen examples rather than a list of rules; “just-in-time” retrieval (the model reads a file when it needs it, rather than loading everything); compaction (summarize the history while keeping decisions, open bugs and important details); external memory (notes, progress files); subagents that work in a clean context and return only a summary.',
    pitfalls: [
      'Loading everything “just in case”: diluted attention (context rot).',
      'Overly aggressive compaction that loses details needed later.',
      'Very long tool results returned in full (use pagination, truncation, filters).',
    ],
    questions: [
      ['Prompt engineering vs context engineering: what is the difference?', 'Prompt engineering optimizes the text of the instructions. Context engineering manages everything that enters the window over a multi-step task: instructions, tools, history, tool results, retrieved documents, memory. It is the central question for agents, which accumulate context at every turn.'],
      ['When should you use subagents rather than a single agent?', 'When a subtask needs a lot of exploration (reading many files, running several searches) but the main agent needs only the conclusion, or when independent subtasks can run in parallel. The subagent keeps the main context clean. Cost: more tokens overall and coordination to manage.'],
    ],
  },
};
