import type { Resource } from './types';
import { LANG } from '../lib/lang';
import { RESOURCES_EN } from './resources.en';

/**
 * Bibliothèque de ressources sélectionnées.
 * Pour en ajouter une : copier une entrée, lui donner un id unique et la rattacher à un ou plusieurs modules.
 */
const RESOURCES_FR: Resource[] = [
  // ——— Fondations
  { id: '3b1b-nn', title: 'Neural Networks (série vidéo)', source: 'YouTube', type: 'Vidéo', url: 'https://www.3blue1brown.com/topics/neural-networks', modules: ['fondations', 'dl'], level: 'Beginner', description: '3Blue1Brown : la meilleure intuition visuelle des réseaux de neurones, du gradient et de la backprop.' },
  { id: 'd2l', title: 'Dive into Deep Learning', source: 'Autre', type: 'Livre', url: 'https://d2l.ai', modules: ['fondations', 'ml', 'dl', 'transformers'], level: 'Intermediate', description: 'Livre interactif gratuit avec code exécutable, des maths jusqu’aux Transformers.' },
  { id: 'statquest', title: 'StatQuest', source: 'YouTube', type: 'Vidéo', url: 'https://www.youtube.com/@statquest', modules: ['fondations', 'ml'], level: 'Beginner', description: 'Statistiques et ML expliqués simplement, idéal pour réviser avant un entretien.' },

  // ——— Machine Learning
  { id: 'kaggle-intro-ml', title: 'Intro to Machine Learning', source: 'Kaggle', type: 'Cours', url: 'https://www.kaggle.com/learn/intro-to-machine-learning', modules: ['ml'], level: 'Beginner', description: 'Cours court avec notebooks : arbres de décision, validation, forêts aléatoires.' },
  { id: 'kaggle-intermediate-ml', title: 'Intermediate Machine Learning', source: 'Kaggle', type: 'Cours', url: 'https://www.kaggle.com/learn/intermediate-machine-learning', modules: ['ml'], level: 'Intermediate', description: 'Valeurs manquantes, variables catégorielles, pipelines, validation croisée, XGBoost.' },
  { id: 'kaggle-learn', title: 'Kaggle Learn (tous les cours)', source: 'Kaggle', type: 'Cours', url: 'https://www.kaggle.com/learn', modules: ['fondations', 'ml', 'dl'], level: 'Beginner', description: 'Catalogue de micro-cours pratiques : Python, Pandas, ML, deep learning, feature engineering.' },
  { id: 'ng-ml', title: 'Machine Learning Specialization (Andrew Ng)', source: 'DeepLearning.AI', type: 'Cours', url: 'https://www.coursera.org/specializations/machine-learning-introduction', modules: ['ml'], level: 'Beginner', description: 'Le classique pour les bases du ML supervisé et non supervisé.' },
  { id: 'google-mlcc', title: 'Machine Learning Crash Course', source: 'Google', type: 'Cours', url: 'https://developers.google.com/machine-learning/crash-course', modules: ['ml', 'dl'], level: 'Beginner', description: 'Cours gratuit de Google avec visualisations interactives.' },
  { id: 'cs229', title: 'CS229 : Machine Learning (Stanford)', source: 'Université', type: 'Cours', url: 'https://cs229.stanford.edu', modules: ['ml'], level: 'Advanced', description: 'Le cours de référence côté maths du ML.' },

  // ——— Deep Learning
  { id: 'kaggle-intro-dl', title: 'Intro to Deep Learning', source: 'Kaggle', type: 'Cours', url: 'https://www.kaggle.com/learn/intro-to-deep-learning', modules: ['dl'], level: 'Beginner', description: 'Premiers réseaux avec Keras : neurones, SGD, overfitting, dropout, batchnorm.' },
  { id: 'karpathy-z2h', title: 'Neural Networks: Zero to Hero', source: 'YouTube', type: 'Vidéo', url: 'https://karpathy.ai/zero-to-hero.html', modules: ['dl', 'transformers', 'llm'], level: 'Intermediate', description: 'Karpathy reconstruit tout depuis zéro : micrograd, backprop, makemore, GPT.' },
  { id: 'fastai', title: 'Practical Deep Learning for Coders', source: 'Autre', type: 'Cours', url: 'https://course.fast.ai', modules: ['dl'], level: 'Beginner', description: 'fast.ai : approche top-down, on construit d’abord puis on comprend.' },

  // ——— Transformers
  { id: 'illustrated-transformer', title: 'The Illustrated Transformer', source: 'Blog', type: 'Article', url: 'https://jalammar.github.io/illustrated-transformer/', modules: ['transformers'], level: 'Beginner', description: 'Jay Alammar : l’explication visuelle de référence de l’attention.' },
  { id: 'attention-paper', title: 'Attention Is All You Need', source: 'Paper', type: 'Paper', url: 'https://arxiv.org/abs/1706.03762', modules: ['transformers'], level: 'Advanced', description: 'Vaswani et al., 2017 : le paper fondateur des Transformers.' },
  { id: 'karpathy-gpt', title: "Let's build GPT: from scratch, in code", source: 'YouTube', type: 'Vidéo', url: 'https://www.youtube.com/watch?v=kCc8FmEb1nY', modules: ['transformers', 'llm'], level: 'Intermediate', description: 'Coder un mini-GPT pas à pas, attention comprise.' },
  { id: 'llm-viz', title: 'LLM Visualization', source: 'Autre', type: 'Outil', url: 'https://bbycroft.net/llm', modules: ['transformers', 'llm'], level: 'Intermediate', description: 'Visualisation 3D interactive de chaque calcul dans un GPT.' },
  { id: 'cs224n', title: 'CS224N : NLP with Deep Learning (Stanford)', source: 'Université', type: 'Cours', url: 'https://web.stanford.edu/class/cs224n/', modules: ['transformers', 'llm'], level: 'Advanced', description: 'Embeddings, RNN, attention, Transformers, LLM.' },

  // ——— LLM
  { id: 'hf-llm-course', title: 'LLM Course', source: 'Hugging Face', type: 'Cours', url: 'https://huggingface.co/learn/llm-course', modules: ['transformers', 'llm'], level: 'Beginner', description: 'Transformers, tokenizers, datasets, fine-tuning : la pratique avec l’écosystème HF.' },
  { id: 'mlabonne-llm-course', title: 'LLM Course (mlabonne)', source: 'GitHub', type: 'Repo', url: 'https://github.com/mlabonne/llm-course', modules: ['llm'], level: 'Intermediate', description: 'Roadmap très complète avec notebooks : fine-tuning, quantization, merging.' },
  { id: 'smol-course', title: 'smol course', source: 'Hugging Face', type: 'Repo', url: 'https://github.com/huggingface/smol-course', modules: ['llm'], level: 'Intermediate', description: 'Aligner un petit modèle : SFT, LoRA, DPO, évaluation.' },
  { id: 'cs336', title: 'CS336 : Language Modeling from Scratch (Stanford)', source: 'Université', type: 'Cours', url: 'https://stanford-cs336.github.io/', modules: ['llm'], level: 'Advanced', description: 'Construire un LLM de bout en bout : tokenizer, entraînement, scaling, alignement.' },
  { id: 'lora-paper', title: 'LoRA: Low-Rank Adaptation of LLMs', source: 'Paper', type: 'Paper', url: 'https://arxiv.org/abs/2106.09685', modules: ['llm'], level: 'Advanced', description: 'Hu et al., 2021 : le paper LoRA.' },
  { id: 'instructgpt-paper', title: 'Training language models to follow instructions (InstructGPT)', source: 'Paper', type: 'Paper', url: 'https://arxiv.org/abs/2203.02155', modules: ['llm'], level: 'Advanced', description: 'Ouyang et al., 2022 : SFT puis RLHF.' },
  { id: 'dpo-paper', title: 'Direct Preference Optimization', source: 'Paper', type: 'Paper', url: 'https://arxiv.org/abs/2305.18290', modules: ['llm'], level: 'Advanced', description: 'Rafailov et al., 2023 : aligner sans modèle de récompense explicite.' },
  { id: 'dlai-short', title: 'Short Courses', source: 'DeepLearning.AI', type: 'Cours', url: 'https://www.deeplearning.ai/short-courses/', modules: ['llm', 'rag', 'agentic'], level: 'Beginner', description: 'Cours d’une heure sur des sujets précis : RAG, agents, fine-tuning, évaluation.' },

  // ——— RAG
  { id: 'rag-paper', title: 'Retrieval-Augmented Generation for Knowledge-Intensive NLP', source: 'Paper', type: 'Paper', url: 'https://arxiv.org/abs/2005.11401', modules: ['rag'], level: 'Advanced', description: 'Lewis et al., 2020 : le paper qui a nommé le RAG.' },
  { id: 'contextual-retrieval', title: 'Contextual Retrieval', source: 'Anthropic', type: 'Article', url: 'https://www.anthropic.com/news/contextual-retrieval', modules: ['rag'], level: 'Intermediate', description: 'Ajouter du contexte à chaque chunk et combiner BM25 + embeddings + reranking.' },

  // ——— Agentic
  { id: 'building-effective-agents', title: 'Building effective agents', source: 'Anthropic', type: 'Article', url: 'https://www.anthropic.com/engineering/building-effective-agents', modules: ['agentic'], level: 'Intermediate', description: 'Workflows vs agents, et les patterns : chaining, routing, orchestrator-workers…' },
  { id: 'writing-tools', title: 'Writing effective tools for agents', source: 'Anthropic', type: 'Article', url: 'https://www.anthropic.com/engineering/writing-tools-for-agents', modules: ['agentic', 'harness'], level: 'Intermediate', description: 'Concevoir et évaluer des outils que le modèle utilise bien.' },
  { id: 'hf-agents-course', title: 'AI Agents Course', source: 'Hugging Face', type: 'Cours', url: 'https://huggingface.co/learn/agents-course', modules: ['agentic'], level: 'Beginner', description: 'Cours gratuit et certifiant : agents, outils, frameworks, projet final.' },
  { id: 'hf-mcp-course', title: 'MCP Course', source: 'Hugging Face', type: 'Cours', url: 'https://huggingface.co/learn/mcp-course', modules: ['agentic'], level: 'Intermediate', description: 'Comprendre et construire des serveurs et clients MCP.' },
  { id: 'mcp-docs', title: 'Model Context Protocol (documentation)', source: 'Autre', type: 'Docs', url: 'https://modelcontextprotocol.io', modules: ['agentic', 'harness'], level: 'Intermediate', description: 'La spécification officielle et les guides MCP.' },
  { id: 'react-paper', title: 'ReAct: Synergizing Reasoning and Acting', source: 'Paper', type: 'Paper', url: 'https://arxiv.org/abs/2210.03629', modules: ['agentic'], level: 'Advanced', description: 'Yao et al., 2022 : alterner raisonnement et actions.' },
  { id: 'weng-agents', title: 'LLM Powered Autonomous Agents', source: 'Blog', type: 'Article', url: 'https://lilianweng.github.io/posts/2023-06-23-agent/', modules: ['agentic'], level: 'Intermediate', description: 'Lilian Weng : planification, mémoire et outils, une vue d’ensemble.' },

  // ——— Harness
  { id: 'context-engineering', title: 'Effective context engineering for AI agents', source: 'Anthropic', type: 'Article', url: 'https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents', modules: ['harness'], level: 'Intermediate', description: 'Le contexte comme ressource limitée : compaction, notes, subagents.' },
  { id: 'long-running-harness', title: 'Effective harnesses for long-running agents', source: 'Anthropic', type: 'Article', url: 'https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents', modules: ['harness'], level: 'Advanced', description: 'Faire avancer un agent sur plusieurs fenêtres de contexte.' },
  { id: 'claude-code-best-practices', title: 'Claude Code: best practices for agentic coding', source: 'Anthropic', type: 'Article', url: 'https://www.anthropic.com/engineering/claude-code-best-practices', modules: ['harness'], level: 'Intermediate', description: 'CLAUDE.md, permissions, workflows : un harness réel vu de l’intérieur.' },
  { id: 'agent-sdk-docs', title: 'Claude Agent SDK (documentation)', source: 'Anthropic', type: 'Docs', url: 'https://docs.claude.com/en/docs/agent-sdk/overview', modules: ['harness', 'agentic'], level: 'Intermediate', description: 'Le harness de Claude Code en bibliothèque : outils, hooks, subagents, sessions.' },
  { id: 'lm-eval-harness', title: 'lm-evaluation-harness', source: 'GitHub', type: 'Repo', url: 'https://github.com/EleutherAI/lm-evaluation-harness', modules: ['harness', 'llm'], level: 'Advanced', description: 'Le harness d’évaluation open source utilisé pour la plupart des benchmarks LLM.' },

  // ——— Anthropic / certifications
  { id: 'anthropic-courses', title: 'anthropics/courses', source: 'GitHub', type: 'Repo', url: 'https://github.com/anthropics/courses', modules: ['llm', 'agentic'], level: 'Beginner', description: 'Notebooks officiels : API, prompt engineering, évaluations, tool use.' },
  { id: 'claude-cookbooks', title: 'Claude Cookbooks', source: 'GitHub', type: 'Repo', url: 'https://github.com/anthropics/claude-cookbooks', modules: ['rag', 'agentic'], level: 'Intermediate', description: 'Recettes de code : RAG, tool use, agents, sous-agents, multimodal.' },
  { id: 'anthropic-academy', title: 'Anthropic Academy', source: 'Anthropic', type: 'Cours', url: 'https://anthropic.skilljar.com/', modules: ['llm', 'agentic', 'harness'], level: 'Beginner', description: 'Cours officiels gratuits : API Claude, MCP, Claude Code, agents.' },
  { id: 'claude-docs', title: 'Documentation Claude', source: 'Anthropic', type: 'Docs', url: 'https://docs.claude.com', modules: ['llm', 'agentic', 'harness'], level: 'Intermediate', description: 'API, prompt engineering, tool use, prompt caching, extended thinking.' },

  // ——— MLOps
  { id: 'made-with-ml', title: 'Made With ML', source: 'Autre', type: 'Cours', url: 'https://madewithml.com', modules: ['mlops'], level: 'Intermediate', description: 'Du notebook à la production : tests, CI/CD, serving, monitoring.' },
  { id: 'fsdl', title: 'Full Stack Deep Learning', source: 'Autre', type: 'Cours', url: 'https://fullstackdeeplearning.com', modules: ['mlops', 'llm'], level: 'Intermediate', description: 'Construire et déployer des produits ML et LLM.' },
];

export const RESOURCES: Resource[] = LANG === 'fr' ? RESOURCES_FR : RESOURCES_FR.map((r) => ({ ...r, ...RESOURCES_EN[r.id] }));
