import type { ConceptText } from './conceptText';

export const LLM_EN_1: Record<string, ConceptText> = {
  tokenisation: {
    tldr: 'Tokenization splits text into tokens (often pieces of words) and replaces them with numbers. The model never sees letters, only those numbers.',
    intuition: 'Like Lego bricks: with a vocabulary of a few tens of thousands of pieces, you can rebuild any text, even unknown words.',
    technical:
      'BPE (Byte-Pair Encoding) starts from characters or bytes and merges the most frequent pairs until reaching the target vocabulary size. Variants: WordPiece, Unigram (SentencePiece). A common word = 1 token; a rare word = several. Languages other than English, and code, often use more tokens per word, so they cost more.',
    pitfalls: [
      'Estimating costs in words rather than tokens.',
      'LLMs’ trouble counting letters comes partly from tokenization.',
      'Changing tokenizer without retraining the model: the ids no longer match.',
    ],
    questions: [
      ['What is a token?', 'The unit of text the model sees: a word, a piece of a word or a symbol, converted to a number in a fixed vocabulary.'],
      ['Why subwords rather than words or characters?', 'Words give a huge vocabulary and cannot handle unknown words; characters give very long sequences. Subwords (BPE) are the compromise: reasonable vocabulary, no unknown words, fairly short sequences.'],
    ],
  },
  embeddings: {
    tldr: 'An embedding turns a token, a sentence or a document into a vector of numbers. Close meanings give close vectors.',
    intuition: 'Placing every word on a map: “king” and “queen” are neighbors, “banana” is far away.',
    technical:
      'The embedding table is a learned matrix of size vocabulary × dimension: the token with id i takes row i. In a Transformer, these vectors become contextual layer after layer. For retrieval (RAG), embedding models produce one vector per sentence or passage, compared with cosine similarity.',
    pitfalls: [
      'Comparing vectors from two different embedding models.',
      'Forgetting that static embeddings (word2vec) do not distinguish the senses of a word.',
    ],
    questions: [
      ['What is an embedding for?', 'Representing text with numbers so that close meanings are close vectors: you can then compare, search or classify texts.'],
      ['Difference between static and contextual embeddings?', 'Static (word2vec, GloVe): a single vector per word, whatever the context. Contextual (Transformers): the vector depends on the sentence, so “bank” (river) and “bank” (money) are represented differently.'],
    ],
  },
  'multi-head': {
    tldr: 'Multi-head attention computes several attentions in parallel with different projections, then combines their results.',
    intuition: 'Several readers go over the same sentence: one follows grammar, another who does what, another the references.',
    technical:
      'With h heads, Q, K, V are projected into h subspaces of dimension d/h, attention is computed in each, the results are concatenated and an output projection W_O is applied. The total cost is close to a single attention of dimension d. The MQA and GQA variants share K and V across heads to cut inference memory.',
    pitfalls: [
      'Believing each head has a clear, interpretable role: sometimes yes, often no.',
      'The model dimension must be divisible by the number of heads.',
    ],
    questions: [
      ['Why several heads rather than one big attention?', 'A single softmax produces only one weight distribution per token. Several heads let the model look at several positions for different reasons at the same time, for a similar cost.'],
      ['What is grouped-query attention?', 'Query heads are split into groups that share the same keys and values. This shrinks the KV cache, so memory and generation latency, with little quality loss. MQA is the extreme case of a single group.'],
    ],
  },
  'positional-encoding': {
    tldr: 'Attention does not know the order of tokens. Positional encoding injects that information, through added vectors or by rotating queries and keys (RoPE).',
    intuition: 'Numbering the pages of a cut-up book: without numbers, you have all the words but not their order.',
    technical:
      'Original Transformer: sines and cosines of different frequencies added to the embeddings. Learned positions (BERT, GPT-2). Relative encodings: RoPE rotates Q and K by an angle proportional to the position, so the score depends only on the distance; ALiBi adds a linear penalty by distance. RoPE is today’s standard, and context is extended by interpolating its frequencies.',
    pitfalls: [
      'Learned positions: impossible to go beyond the length seen in training.',
      'Extending context without adapting RoPE or fine-tuning: quality collapses.',
    ],
    questions: [
      ['Why does a Transformer need positional encoding?', 'Attention does not depend on token order: without positions, “the dog bites the man” and “the man bites the dog” would give the same representations.'],
      ['How does RoPE work?', 'Each pair of dimensions of Q and K is rotated by an angle proportional to the position. The dot product between a query at position m and a key at position n then depends only on m − n: a relative encoding, with no learned parameter.'],
    ],
  },
  'encodeur-decodeur': {
    tldr: 'The encoder reads the whole text at once to understand it (BERT). The decoder generates one token at a time, seeing only the past (GPT, Claude). The encoder-decoder combines both (T5, translation).',
    intuition: 'The encoder is a reader who reads everything before analyzing; the decoder is a writer who writes word after word without seeing what comes next.',
    technical:
      'Encoder: bidirectional attention, pretrained by recovering masked words; ideal for classifying, extracting, producing embeddings. Decoder: causal attention, pretrained to predict the next token; ideal for generating. Encoder-decoder: the decoder reads the encoder output through cross-attention; useful for translation or summarization.',
    pitfalls: [
      'Using an encoder model to generate text.',
      'Believing decoders do not “understand”: at scale, they also excel at understanding.',
    ],
    questions: [
      ['Difference between BERT and GPT?', 'BERT is a bidirectional encoder trained to recover masked words: good for understanding and classifying. GPT is a causal decoder trained to predict the next token: good for generating.'],
      ['Why are almost all current LLMs decoder-only?', 'Next-token prediction uses all the text as signal, scales very well, and a single architecture covers every task as generation. The KV cache also makes generation efficient.'],
    ],
  },
  pretraining: {
    tldr: 'Pre-training teaches the model to predict the next token over trillions of tokens. That is where it acquires language, knowledge and reasoning ability.',
    intuition: 'Reading a huge library while trying, at each sentence, to guess the next word: to guess well, you end up having to understand.',
    technical:
      'Data: filtered and deduplicated web, books, code, papers, and more and more synthetic data. Objective: cross-entropy on the next token (self-supervised, no human labels). Distributed training on thousands of GPUs for weeks. The result is a base model: it completes text but does not yet follow instructions well.',
    pitfalls: [
      'A base model does not answer like an assistant: it continues the text.',
      'The data cutoff date limits its knowledge.',
      'Data quality and diversity matter as much as quantity.',
    ],
    questions: [
      ['How does an LLM learn during pre-training?', 'By predicting the next token over a huge amount of text and adjusting its weights at each error. No human label is needed: the text itself provides the answer.'],
      ['Difference between a base model and an instruct model?', 'The base model comes out of pre-training and continues text. The instruct model was then fine-tuned (SFT) and aligned (RLHF or DPO) to follow instructions, hold a dialogue and refuse dangerous requests.'],
    ],
  },
  'scaling-laws': {
    tldr: 'An LLM’s loss drops predictably as parameters, data and compute grow. So a training run can be planned before launching it.',
    intuition: 'A very regular learning curve: you predict a big model’s performance by training small ones.',
    technical:
      'Kaplan et al. (2020): loss follows a power law in N (parameters), D (tokens) and C (compute, about 6·N·D operations). Chinchilla (2022): at fixed compute, N and D should grow together, about 20 tokens per parameter. In practice, models are often trained well beyond that to get a smaller model that is cheaper to serve.',
    pitfalls: ['Loss poorly predicts some specific capabilities, which seem to appear suddenly.', 'The Chinchilla optimum ignores inference cost.'],
    questions: [
      ['What do scaling laws say?', 'That loss decreases smoothly and predictably as model size, data and compute grow, which allows extrapolating from small models.'],
      ['What did Chinchilla show?', 'That many large models were under-trained: at a fixed budget, a smaller model trained on more tokens (about 20 per parameter) reaches a lower loss. Chinchilla (70 billion parameters) beat Gopher (280 billion) with the same compute.'],
    ],
  },
  sft: {
    tldr: 'Supervised fine-tuning (SFT) trains a base model on instruction → good answer examples, so it becomes an assistant or specializes.',
    intuition: 'After reading the whole library, the model does an internship where it is shown how to answer well.',
    technical:
      'Same computations as pre-training, but on a much smaller, curated set, in conversation format with a chat template. The loss is often computed only on the answer tokens. You can fine-tune everything or use LoRA. Example quality and diversity matter more than their number.',
    pitfalls: [
      'Catastrophic forgetting: the model loses general abilities if over-trained.',
      'Different chat template between training and inference.',
      'Fine-tuning to add facts: RAG is often more reliable.',
    ],
    questions: [
      ['What is SFT and what is it for?', 'Training a pretrained model on quality instruction-answer pairs to teach it a format, a style or a task: it is the step that turns a base model into an assistant.'],
      ['Why mask the loss on prompt tokens?', 'So the model learns to produce the answers, not to predict the user’s instructions: the signal is focused on what we want it to generate.'],
    ],
  },
  'rlhf-dpo': {
    tldr: 'RLHF and DPO align the model with human preferences: between two answers, which is better? The model learns to produce the preferred ones.',
    intuition: 'Rather than showing the perfect answer, you say “this one is better than that one”, like a coach comparing two attempts.',
    technical:
      'RLHF: (1) collect pairs of answers ranked by humans, (2) train a reward model, (3) optimize the LLM with reinforcement learning (often PPO) with a KL penalty that keeps it close to the SFT model. DPO: a classification loss directly on preference pairs, with no reward model or RL. Variant: AI-given preferences (RLAIF, Constitutional AI).',
    pitfalls: [
      'Reward hacking: the model exploits the reward model’s flaws.',
      'Sycophancy: it learns to please rather than to be right.',
      'Without the KL penalty, language quality degrades.',
    ],
    questions: [
      ['Why align a model after SFT?', 'SFT imitates examples, but writing the perfect answer for everything is hard. Comparing answers is easier for a human, and that signal makes the model more helpful, honest and safe.'],
      ['Advantages of DPO over RLHF with PPO?', 'DPO needs neither a separate reward model nor an RL loop: it is a supervised loss on preference pairs, simpler, cheaper and more stable. PPO keeps the advantage of exploring by generating new answers during training.'],
    ],
  },
  sampling: {
    tldr: 'At each step, the model gives a probability to every possible token. Sampling picks which one to keep: temperature and top-p set the balance between reliability and creativity.',
    intuition: 'Low temperature is always ordering your favorite dish; high temperature is being willing to try something else.',
    technical:
      'Greedy: always the most likely (deterministic, sometimes repetitive). Temperature T: logits are divided by T before the softmax; T < 1 sharpens the distribution, T > 1 flattens it. Top-k: keep the k most likely tokens. Top-p: keep the smallest set whose cumulative probability exceeds p.',
    pitfalls: [
      'High temperature for factual tasks or extraction.',
      'Believing temperature 0 guarantees strictly identical answers on every call.',
    ],
    questions: [
      ['What is temperature for?', 'Setting the randomness in word choice: low for precise, stable answers, higher for varied, creative answers.'],
      ['Difference between top-k and top-p?', 'Top-k always keeps k candidates; top-p keeps a variable number of candidates depending on the distribution: few when the model is confident, many when it hesitates. So top-p adapts better.'],
    ],
  },
  'kv-cache': {
    tldr: 'During generation, the KV cache keeps the keys and values already computed for previous tokens, so only the new token is computed at each step.',
    intuition: 'Keeping your reading notes instead of rereading the whole book at each new sentence.',
    technical:
      'Without a cache, each new token recomputes the keys and values of all previous tokens. With the cache, Q, K, V are computed only for the new token and the stored K and V are reused. The cache grows with length and batch. It is reduced with GQA/MQA, its quantization, PagedAttention (paged management, vLLM) and sharing common prefixes.',
    formula: 'size ≈ 2 × layers × KV heads × head dim × tokens × bytes',
    pitfalls: [
      'Underestimating cache memory for long contexts and big batches.',
      'Confusing the KV cache (within a request) with prompt caching (reuse across requests).',
    ],
    questions: [
      ['Why does the KV cache speed up generation?', 'The keys and values of previous tokens do not change: by keeping them in memory, each new token needs only a small computation instead of recomputing everything.'],
      ['Estimate the KV cache size of a model.', '2 (K and V) × layers × KV heads × head dimension × tokens × bytes. Example: 32 layers, 8 KV heads, dimension 128, 8,192 tokens in bf16 (2 bytes) → 2 × 32 × 8 × 128 × 8,192 × 2 ≈ 1 GB per sequence.'],
    ],
  },
  quantization: {
    tldr: 'Quantization stores the weights (and sometimes the activations) with fewer bits, for example 8 or 4 instead of 16. The model takes less memory and runs faster, with a small quality loss.',
    intuition: 'Rounding prices to the cent, then to the dollar: you lose a little precision, but everything takes far less space.',
    technical:
      'Values are converted to a shorter format (int8, int4, fp8) with a scale per tensor, per channel or per group. Post-training quantization (GPTQ, AWQ): no retraining, with a few calibration examples. Quantization-aware training: rounding is simulated during training. QLoRA trains adapters on top of a 4-bit model. Outlier values are the main difficulty.',
    pitfalls: ['Measuring quality only by perplexity: test on your own tasks.', 'Small models handle aggressive quantization less well.'],
    questions: [
      ['Why quantize a model?', 'To reduce memory (a 7-billion-parameter model goes from about 14 GB in 16 bits to about 4 GB in 4 bits), fit on a smaller GPU and speed up inference.'],
      ['Why are outlier values a problem?', 'A single large value forces a large scale on its whole group: the other values lose precision. Methods like LLM.int8, SmoothQuant or AWQ isolate or redistribute these values, or protect the most important channels.'],
    ],
  },
  prompting: {
    tldr: 'Prompt engineering means writing clear, structured instructions to get the desired behavior from an LLM, without training it.',
    intuition: 'Briefing a brilliant colleague who knows nothing about your project: context, goal, expected format, examples.',
    technical:
      'Techniques: role and context in the system prompt; explicit instructions and success criteria; examples (few-shot); tags or sections to separate instructions from data; letting the model reason before answering; enforced output format (JSON, schema); splitting a complex task into several calls. A prompt is evaluated on a set of representative cases, not on a single example.',
    kinds: {
      title: 'Prompt engineering techniques',
      items: [
        { name: 'Clear instructions', icon: '🎯', what: 'Say exactly what to do, for whom, with which constraints and which success criterion. The basis of everything else.', example: 'Summarize this report in 3 bullets for a non-technical manager, 15 words max per bullet.' },
        { name: 'Zero-shot', icon: '0️⃣', what: 'Ask for the task directly, with no example. Enough for simple, common tasks.', example: 'Classify this message: positive, negative or neutral.' },
        { name: 'Few-shot (examples)', icon: '📋', what: 'Show 2 to 5 input → output examples. Ideal when the format or style is hard to describe.', example: 'Review: “Fast delivery” → positive\nReview: “Damaged parcel” → negative\nReview: “{text}” →' },
        { name: 'Role (system prompt)', icon: '🎭', what: 'Give the model a role and context in the system prompt: it adapts its vocabulary, level and priorities.', example: 'You are an employment lawyer. You answer employees with no legal training.' },
        { name: 'Enforced output format', icon: '🧾', what: 'Require a precise structure (JSON, table, sections) so the answer can be read by a program.', example: 'Answer only in JSON: {"sentiment": ..., "reason": ...}' },
        { name: 'Chain-of-thought', icon: '🧠', what: 'Let the model reason step by step before concluding. Improves math, logic and analysis.', example: 'Think step by step in <thinking>, then give your final answer in <answer>.', level: 'Intermediate' },
        { name: 'Tags and delimiters', icon: '🏷️', what: 'Separate instructions, documents and examples with (XML) tags: the model no longer mixes data with instructions.', example: '<document>{contract}</document>\nList the termination clauses in the document.', level: 'Intermediate' },
        { name: 'Prompt chaining', icon: '🔗', what: 'Split a complex task into several simple calls, the output of one feeding the next. More reliable and easier to debug.', example: '1) Extract the key figures → 2) Analyze them → 3) Write the summary.', level: 'Intermediate' },
        { name: 'Long documents', icon: '📚', what: 'Put the documents at the top and the question at the end; ask to quote the useful passages first, then answer from them.', example: 'Quote the relevant excerpts in <quotes>, then answer using only them.', level: 'Intermediate' },
        { name: 'Prefill the answer', icon: '✏️', what: 'Write the start of the assistant’s answer (for example “{”) to force a format. Available depending on the API and model used.', example: 'assistant: {', level: 'Intermediate' },
        { name: 'Self-consistency', icon: '🗳️', what: 'Generate several independent reasonings and keep the majority answer. More reliable, but more expensive.', level: 'Advanced' },
        { name: 'ReAct', icon: '🔄', what: 'Alternate reasoning and tool calls (search, code): the basis of agents.', example: 'Thought → Action (tool) → Observation → Thought → …', level: 'Advanced' },
        { name: 'Self-critique', icon: '🔍', what: 'Have a first answer critiqued then revised, by the same model or a second call (evaluator-optimizer pattern).', level: 'Advanced' },
        { name: 'Optimizing a prompt', icon: '📈', what: 'Build a test set, change one thing at a time, measure. An LLM can propose variants (meta-prompting), but evaluation decides.', level: 'Advanced' },
      ],
    },
    pitfalls: [
      'Vague instructions (“be precise”) instead of checkable criteria.',
      'Mixing instructions with untrusted data: prompt-injection risk.',
      'Judging a prompt on a single try.',
      'Few-shot examples that all look alike: the model copies their quirks.',
    ],
    questions: [
      ['What is a good prompt?', 'One that gives the context, goal, constraints, expected format and, if needed, examples, with clear and precise instructions.'],
      ['Difference between zero-shot and few-shot?', 'Zero-shot: describe the task with no example. Few-shot: add a few input → output examples to show the expected format or style.'],
      ['What is few-shot prompting and when to use it?', 'Giving a few input → output examples in the prompt. Useful when the format or style is hard to describe, or for edge cases. Examples must be varied and representative, because the model imitates them strongly.'],
      ['What is chain-of-thought and when to use it?', 'Asking the model to reason step by step before answering. Useful for multi-step problems (math, logic, analysis). Cost: more tokens and latency. With models that have a built-in thinking mode, turning it on is often enough.'],
      ['How do you improve a prompt reliably?', 'Define success criteria, build a representative test set with edge cases, change one thing at a time, measure automatically (tests or a calibrated LLM judge) and keep versions. Never judge on a single example.'],
    ],
  },
  hallucinations: {
    tldr: 'A hallucination is a false answer stated with confidence. It happens because the model generates plausible text, not verified text.',
    intuition: 'A student who does not know but answers boldly rather than saying “I don’t know”.',
    technical:
      'Causes: missing or outdated knowledge, information rare in the training data, ambiguous questions, pressure to always answer. Remedies: provide sources (RAG) and ask for citations, explicitly allow “I don’t know”, have claims checked against the sources, use tools (search, calculation, code), measure faithfulness to sources.',
    pitfalls: ['Believing a detailed, confident answer must be right.', 'Asking for references without checking them: the model can make them up.'],
    questions: [
      ['What is a hallucination?', 'Made-up or false information that the model presents as true, for example a quote or a reference that does not exist.'],
      ['How do you reduce hallucinations in an application?', 'Ground answers in sources (RAG) with citations, allow abstention, check with tools, use a low temperature for factual tasks, and measure faithfulness on a test set.'],
    ],
  },
};
