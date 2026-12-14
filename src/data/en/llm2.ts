import type { ConceptText } from './conceptText';

export const LLM_EN_2: Record<string, ConceptText> = {
  'eval-llm': {
    tldr: 'Evaluating an LLM means measuring whether it does the task you care about well: public benchmarks compare models, but your own test sets are what count.',
    intuition: 'A driving license does not tell you whether someone will be a good bus driver: test them on your route.',
    technical:
      'Methods: automatic checks (exact answer, valid JSON, code tests), LLM-as-judge with a precise rubric, human evaluation. Good practice: a representative test set with edge cases, success criteria defined in advance, comparison between versions (regression), several trials when output varies. Public benchmarks (MMLU, GPQA, SWE-bench…): beware of contamination.',
    pitfalls: [
      'Choosing a model for your task from public benchmarks only.',
      'Uncalibrated LLM judge: check its agreement with human labels.',
      'Evaluating on too few examples.',
    ],
    questions: [
      ['How would you evaluate a customer-support chatbot?', 'I build a set of real questions (including hard and out-of-scope ones) with the expected answers or criteria, then measure accuracy, faithfulness to sources, rule compliance and tone, with automatic tests, a calibrated LLM judge and a human-reviewed sample. Every new version runs the same set.'],
      ['What are the limits of LLM-as-judge?', 'Position bias (preferring the first answer), length bias (preferring long ones), self-preference (its own style), and poor reliability on facts. Reduce them with precise rubrics, swapping the order, reference answers and calibration against human judgments.'],
    ],
  },
  chunking: {
    tldr: 'Chunking splits documents into pieces (chunks) before indexing them. Their size and how they are cut decide what retrieval will be able to find.',
    intuition: 'Cutting a book into index cards: too small and they lose meaning; too big and they mix several topics.',
    technical:
      'Strategies: fixed size in tokens (often a few hundred) with overlap; recursive splitting by structure (headings, paragraphs, sentences); semantic splitting on topic changes; specific rules for code, tables and PDFs. Metadata is added (title, section, date, source) and possibly a short document context for each chunk.',
    pitfalls: [
      'Cutting in the middle of a sentence or a table.',
      'Picking the size at random instead of measuring it on a question set.',
      'Losing context (“it”, “this product”) by isolating a chunk.',
    ],
    questions: [
      ['Why split documents into chunks?', 'Because you cannot give whole documents to the model, and precise retrieval needs small passages focused on one topic.'],
      ['How do you choose the chunk size?', 'Based on the documents and questions: small chunks for precise facts, bigger ones for explanations. Test several sizes and overlaps and measure recall@k and answer quality on a question set.'],
    ],
  },
  'recherche-semantique': {
    tldr: 'Semantic search compares the meaning of a question and of passages through their embeddings, rather than the exact words.',
    intuition: 'Searching “cheap car” also finds “affordable automobile”, even with no word in common.',
    technical:
      'An embedding model (often a bi-encoder) turns the question and each chunk into vectors; the closest chunks by cosine similarity are returned. Document vectors are computed only once, at indexing time. Choose the model on your own data (and leaderboards like MTEB).',
    pitfalls: [
      'Poor results on codes, proper names and rare terms: add BM25.',
      'Changing embedding model without reindexing.',
      'Very specific domain: evaluate, or even fine-tune, the embedding model.',
    ],
    questions: [
      ['Advantage and limit of semantic search?', 'It understands synonyms and rephrasings, but often misses exact matches (codes, identifiers, rare names) and can return passages that are close but not relevant.'],
      ['What is a bi-encoder and why use it for retrieval?', 'A model that encodes the query and the document separately into vectors. Document vectors are precomputed, so searching millions of passages is very fast; in return, it is less accurate than a cross-encoder that reads the pair together.'],
    ],
  },
  'vector-db': {
    tldr: 'A vector database stores embeddings and very quickly finds the ones closest to a query, even among millions.',
    intuition: 'A library shelf sorted by topic, to go straight to the right place instead of browsing every book.',
    technical:
      'Comparing the query to every vector becomes too slow at scale. ANN (approximate nearest neighbors) indexes like HNSW (navigable graph) or IVF (partitioning), possibly with quantization, trade a little accuracy for a lot of speed. Useful features: metadata filters, hybrid search, updates. Examples: pgvector, FAISS, Qdrant, Weaviate, Pinecone, Milvus.',
    pitfalls: [
      'Adding a dedicated database for a few thousand documents: exact search or pgvector is often enough.',
      'Forgetting access-rights filters.',
      'Not measuring the recall of the approximate index.',
    ],
    questions: [
      ['Why use a vector database?', 'To quickly find the closest vectors among a very large number, with filters and updates, which an exhaustive computation can no longer do at scale.'],
      ['How does HNSW work?', 'It builds a multi-level graph where each vector is linked to its close neighbors. Search starts at the top level (few nodes, big jumps) and goes down, getting closer to the query. The M and ef parameters set the trade-off between speed, memory and recall.'],
    ],
  },
  'hybrid-search': {
    tldr: 'Hybrid search combines keyword search (BM25) and semantic search (embeddings), then merges the results.',
    intuition: 'Asking two librarians: one looks for the exact words, the other for the meaning; you combine their lists.',
    technical:
      'BM25 scores documents by the frequency of the query terms, weighted by their rarity (IDF) and normalized by length. Both searches run, then results are merged, often with Reciprocal Rank Fusion, which uses only ranks and avoids calibrating scores of different kinds.',
    formula: 'RRF(d) = Σᵢ 1 / (k + rankᵢ(d)),  k ≈ 60',
    pitfalls: ['Directly adding BM25 and cosine scores that are not on the same scale.', 'Ignoring language for BM25 (accents, word stems).'],
    questions: [
      ['Why combine BM25 and vector search?', 'BM25 excels at exact words (codes, names, technical terms), vector search at meaning and rephrasings. Their errors differ: combining them clearly improves recall.'],
      ['How does Reciprocal Rank Fusion work?', 'Each document gets the sum, over all lists, of 1/(k + its rank), then everything is sorted by that score. Only ranks matter, so systems with incomparable scores can be merged, and documents ranked well by several systems are favored.'],
    ],
  },
  reranking: {
    tldr: 'Reranking takes the best candidates from a first search and reorders them with a more accurate model, before giving them to the LLM.',
    intuition: 'A quick CV screening, then a real interview with the top 20 candidates.',
    technical:
      'A cross-encoder reads the question and the passage together and outputs a relevance score: far more accurate than a bi-encoder, but too slow for the whole corpus. Typical pipeline: hybrid search → a few dozen to a hundred candidates → reranking → the top 5 to 20 in the prompt. An LLM can also act as a reranker, at higher cost.',
    pitfalls: ['Reranking too many candidates: high latency.', 'Reranking too few: the right passage is not in the starting list.'],
    questions: [
      ['What is a reranker for?', 'Improving the precision of the passages sent to the LLM: a finer model reorders the first search’s candidates and keeps only the most relevant.'],
      ['Why not use a cross-encoder for the whole search directly?', 'It must read each question-document pair at query time: impossible over millions of documents. So it is used as a second stage, on a short list found by a fast search.'],
    ],
  },
  'eval-rag': {
    tldr: 'A RAG is evaluated in two parts: does retrieval find the right passages? Is the answer correct and faithful to those passages?',
    intuition: 'For an open-book exam: did the student open the right pages, then use them well?',
    technical:
      'Retrieval: a set of questions labeled with the relevant passages, recall@k, precision@k, MRR, nDCG. Generation: accuracy against a reference answer, faithfulness (is every claim supported by the sources?), relevance, citation quality, abstention when information is missing. Tools: labeled sets, calibrated LLM judges, frameworks like Ragas.',
    pitfalls: ['Evaluating only the final answer: you cannot tell whether the problem comes from retrieval.', 'Test questions that are too easy or generated without checking.'],
    questions: [
      ['How do you know whether a problem comes from retrieval or generation?', 'I check whether the right passages were in the context. If not, it is retrieval (recall@k). If they were but the answer is wrong or unfaithful, it is generation or the prompt.'],
      ['What is faithfulness and how is it measured?', 'The share of the answer’s claims that are supported by the provided passages. The answer is split into claims and each is checked against the sources, often with an LLM judge calibrated on a human-labeled sample.'],
    ],
  },
};
