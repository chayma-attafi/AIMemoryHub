import type { Chapter } from './chapters';

type ChapterText = Pick<Chapter, 'short' | 'oneLiner' | 'summary' | 'analogy' | 'keyIdeas' | 'interview'>;

/** English text of each chapter. Positions and colours stay in chapters.ts. */
export const CHAPTERS_EN: Record<string, ChapterText> = {
  fondations: {
    short: 'Foundations',
    oneLiner: 'The maths behind all of AI: vectors to represent, derivatives to learn.',
    summary:
      'Every AI model handles vectors and matrices, measures uncertainty with probabilities, and learns by lowering an error with the gradient. If you understand the dot product, the chain rule and gradient descent, you understand the engine of everything else in this path.',
    analogy: 'The gradient is the slope under your feet in the fog: to reach the bottom of the valley, you step where it goes down the most.',
    keyIdeas: [
      { t: 'Everything is a vector', d: 'A word, an image, a user: everything becomes a list of numbers. Two close vectors = two similar things.' },
      { t: 'The dot product', d: 'The key operation of AI: it measures similarity and hides in every layer and in attention.' },
      { t: 'Learning = minimising', d: 'We define a loss (the error) and adjust the parameters to bring it down.' },
      { t: 'The chain rule', d: 'It differentiates a function made of thousands of steps: the basis of backpropagation.' },
    ],
    interview: [
      'Gradient descent updates θ ← θ − η·∇L; the learning rate η sets the step size.',
      'Cosine similarity (normalised dot product) is used to compare embeddings.',
      'Bayes: P(A|B) = P(B|A)·P(A) / P(B).',
    ],
  },
  ml: {
    short: 'Machine Learning',
    oneLiner: 'Learn a rule from examples instead of programming it by hand.',
    summary:
      'In supervised learning, the model sees examples with the right answer and learns a function that works on new data. In unsupervised learning, it looks for structure without labels (groups, main axes). The whole point is to generalise: a model that recites its training data is useless.',
    analogy: 'Like a student: memorising the solved exercises (overfitting) is not enough, you must understand the method to solve new ones.',
    keyIdeas: [
      { t: 'Supervised or not', d: 'With labels: regression (a number) or classification (a class). Without: clustering, dimensionality reduction.' },
      { t: 'Train / validation / test', d: 'Learn on train, tune on validation, measure once on test.' },
      { t: 'Bias-variance', d: 'Too simple = underfitting. Too complex = overfitting. Look for the middle ground.' },
      { t: 'The right metrics', d: 'Accuracy misleads on imbalanced data: look at precision, recall, F1, AUC.' },
    ],
    interview: [
      'Precision = of my positive predictions, how many are right. Recall = of the real positives, how many I find.',
      'On tabular data, gradient boosting (XGBoost, LightGBM) is often the best starting point.',
      'Data leakage gives excellent test scores… and a useless model in production.',
    ],
  },
  dl: {
    short: 'Deep Learning',
    oneLiner: 'Stack layers of neurons to learn good representations automatically.',
    summary:
      'A neural network chains layers: a weighted sum, then a non-linearity. Early layers detect simple patterns, later ones more and more abstract concepts. It is trained with backpropagation, which computes the gradient of the error for every weight, and an optimiser such as Adam.',
    analogy: 'A factory line: each station changes the part a little. When the final product is wrong, each station gets feedback on its share of the blame and adjusts.',
    keyIdeas: [
      { t: 'Forward', d: 'Data flows through the layers to produce a prediction, then a loss.' },
      { t: 'Backward', d: 'Backprop sends the error from the output back to the input and gives each weight its gradient.' },
      { t: 'Non-linearity', d: 'Without activations (ReLU, GELU), stacking layers would collapse into one linear layer.' },
      { t: 'Architectures', d: 'CNNs for images, RNNs/LSTMs for sequences, then Transformers.' },
    ],
    interview: [
      'Residual connections and normalisation make very deep networks trainable.',
      'Dropout and early stopping are simple regularisers against overfitting.',
      'Adam combines momentum and a per-parameter adaptive step: it is the default optimiser.',
    ],
  },
  transformers: {
    short: 'Transformers',
    oneLiner: 'The architecture where every word looks at all the others: the base of every LLM.',
    summary:
      'Text is split into tokens, each turned into a vector (embedding) plus its position. Then blocks repeat two steps: attention, where each token fetches useful information from the others, and a small network applied to each token. Everything runs in parallel, which makes training on huge amounts of text possible.',
    analogy: 'A meeting where, before speaking, everyone listens to everyone, but pays most attention to people talking about their topic.',
    keyIdeas: [
      { t: 'Tokens and embeddings', d: 'Text becomes a sequence of ids, then of vectors that encode meaning.' },
      { t: 'Attention', d: 'Query, Key, Value: each token weighs the others by relevance.' },
      { t: 'Multi-head', d: 'Several attentions in parallel capture different kinds of links.' },
      { t: 'Encoder or decoder', d: 'BERT reads everything to understand; GPT generates one token after another with a causal mask.' },
    ],
    interview: [
      'We divide by √d so the softmax does not saturate when the dimension is large.',
      'Attention costs O(n²) in sequence length: the limit for very long contexts.',
      'Unlike RNNs, the Transformer processes the whole sequence in parallel during training.',
    ],
  },
  llm: {
    short: 'LLM',
    oneLiner: 'A giant Transformer trained to predict the next token, then aligned to become an assistant.',
    summary:
      'An LLM gains its knowledge by predicting the next token over a huge amount of text (pre-training). It is then fine-tuned on instruction examples (SFT) and aligned with human preferences (RLHF or DPO). At inference, it generates token by token by sampling from a probability distribution.',
    analogy: 'Pre-training is reading a whole library. SFT is learning the assistant job. Alignment is learning what people find helpful and safe.',
    keyIdeas: [
      { t: 'Pre-training', d: 'Predict the next token: this is where the model learns language, facts and reasoning.' },
      { t: 'Fine-tuning and LoRA', d: 'Specialise the model; LoRA trains only a tiny fraction of the parameters.' },
      { t: 'Alignment', d: 'RLHF or DPO make answers helpful, honest and safe.' },
      { t: 'Inference', d: 'Temperature, top-p, KV cache and quantization tune quality, speed and cost.' },
    ],
    interview: [
      'Low temperature = more deterministic answers; high = more varied.',
      'Fine-tuning changes behaviour; to add up-to-date knowledge, prefer RAG.',
      'Hallucinations come from the model optimising for plausible, not true.',
    ],
  },
  rag: {
    short: 'RAG',
    oneLiner: 'Find the right documents, then ask the model to answer from them.',
    summary:
      'An LLM only knows its training data. RAG gives it access to your documents: they are split into chunks, turned into embeddings and indexed. For each question, the closest passages are retrieved and placed in the prompt, and the model answers while citing its sources.',
    analogy: 'An open-book exam: the quality of the answer depends mostly on how well you find the right page.',
    keyIdeas: [
      { t: 'Indexing', d: 'Split, embed and store the documents with their metadata.' },
      { t: 'Retrieval', d: 'Vector similarity + exact words (BM25), then reranking of the best candidates.' },
      { t: 'Grounded generation', d: 'The model answers only from the given passages and cites its sources.' },
      { t: 'Evaluation', d: 'Measure retrieval (recall@k) and the answer (faithfulness, relevance) separately.' },
    ],
    interview: [
      'RAG for knowledge that changes; fine-tuning for a behaviour or a format.',
      'Chunk size is a trade-off: too big = noise, too small = lost context.',
      'If the answer is wrong, first check whether the right passage was retrieved.',
    ],
  },
  agentic: {
    short: 'Agentic AI',
    oneLiner: 'An LLM that acts in a loop: it thinks, uses tools, observes and starts again.',
    summary:
      'An agent receives a goal and a list of tools (search, code, APIs…). At each turn it picks an action, your code runs it, and the result goes back into its context. It stops when the task is done. When the steps are known in advance, a fixed workflow is often simpler and more reliable than an agent.',
    analogy: 'An autonomous intern: you give a goal and access, they try, look at the result and adjust, instead of following a fixed recipe.',
    keyIdeas: [
      { t: 'The loop', d: 'Think → act → observe, until the final answer (ReAct pattern).' },
      { t: 'Tool use', d: 'The model outputs a structured tool call (JSON); the code runs it.' },
      { t: 'Workflow or agent?', d: 'Path set by the code = workflow. The model picks its steps = agent.' },
      { t: 'MCP', d: 'A standard to plug tools and data into any LLM client.' },
    ],
    interview: [
      'Start simple; only add autonomy if it really improves results.',
      'A few well-named, well-described tools often matter more than the prompt.',
      'In production: step limits, logs of every action, human approval for sensitive actions.',
    ],
  },
  harness: {
    short: 'Harness',
    oneLiner: 'All the code around the model that turns an LLM into a reliable agent.',
    summary:
      'The model only proposes the next action. The harness does the rest: it runs the loop, executes the tools, enforces permissions, manages the filling context, saves state and fires hooks. Claude Code and the Claude Agent SDK are harnesses: with the same model, a better harness gives a better agent.',
    analogy: 'The model is the engine, the harness is the car: steering wheel, brakes, dashboard and fuel tank.',
    keyIdeas: [
      { t: 'Loop and tools', d: 'Call the model, run its tool calls, send the results back.' },
      { t: 'Context', d: 'Load the minimum that helps, compact when the window fills up, take notes.' },
      { t: 'Control', d: 'Permissions, sandboxing and hooks make behaviour safe and predictable.' },
      { t: 'Delegation', d: 'Subagents explore in their own context and only send back a summary.' },
    ],
    interview: [
      'The harness often makes the difference between two agents using the same model.',
      'Hooks make some rules deterministic instead of relying on the model.',
      'For a long task: compaction, progress files and subagents.',
    ],
  },
  mlops: {
    short: 'MLOps',
    oneLiner: 'Put a model in production and keep it reliable over time.',
    summary:
      'A useful model must be deployed behind an API, monitored and improved continuously. Real data changes (drift), cost and latency matter, and every new version must be evaluated before release. For LLMs, you also track answer quality and defend against prompt injection.',
    analogy: 'Opening a restaurant is not just the recipe: you must serve fast, check quality every day and adapt to customers.',
    keyIdeas: [
      { t: 'Deploy', d: 'API, batching, GPUs, scaling, model versions.' },
      { t: 'Monitor', d: 'Logs, traces, quality, cost and latency, data drift.' },
      { t: 'Evaluate continuously', d: 'Regression sets, A/B tests and user feedback before every update.' },
      { t: 'Secure', d: 'Prompt injection, data leaks, least privilege for agents.' },
    ],
    interview: [
      'Data drift lowers performance without a single line of code changing.',
      'To cut cost and latency: smaller model, caching, batching, streaming.',
      'Prompt injection hides instructions in data: isolate and limit permissions.',
    ],
  },
};
