import { FICHES_AGENTS } from './fiches/agents';
import { FICHES_BASES } from './fiches/bases';
import { FICHES_LLM } from './fiches/llm';
import { withKinds } from './kinds';
import type { Concept } from './types';
import { LANG } from '../lib/lang';
import { applyText, type ConceptText } from './en/conceptText';
import { ORIGINALS_EN } from './en/originals';
import { BASES_EN_1 } from './en/bases1';
import { BASES_EN_2 } from './en/bases2';
import { LLM_EN_1 } from './en/llm1';
import { LLM_EN_2 } from './en/llm2';
import { AGENTS_EN } from './en/agents';

/**
 * Fiches concepts complètes. Toutes suivent le même format :
 * TL;DR → intuition → technique → code → pièges → questions d'entretien → ressources.
 * Pour ajouter une fiche : copier une entrée et utiliser le même slug que dans modules.ts.
 */
const CONCEPTS_FR: Concept[] = [
  {
    slug: 'biais-variance',
    title: 'Compromis biais-variance',
    module: 'ml',
    level: 'Beginner',
    tldr: "L'erreur d'un modèle sur de nouvelles données vient de trois sources : le biais (modèle trop simple, il rate la vraie tendance), la variance (modèle trop sensible aux données d'entraînement) et le bruit irréductible. Réduire l'un fait souvent monter l'autre.",
    intuition: "Imagine des tirs sur une cible. Biais élevé : tous les tirs sont groupés, mais loin du centre. Variance élevée : les tirs sont centrés en moyenne, mais très dispersés. Un bon modèle est à la fois groupé et centré.",
    technical: "Pour la perte quadratique, l'erreur attendue se décompose exactement. Un modèle trop simple sous-apprend (underfitting) : erreur élevée en entraînement ET en test. Un modèle trop complexe sur-apprend (overfitting) : erreur faible en entraînement, élevée en test. On diagnostique avec les courbes d'apprentissage et on agit avec la complexité du modèle, la régularisation, plus de données ou l'ensemble de modèles (bagging réduit la variance, boosting réduit le biais).",
    formula: 'E[(y − ŷ)²] = Biais² + Variance + σ² (bruit)',
    code: {
      label: 'scikit-learn · comparer la complexité',
      source: `from sklearn.model_selection import cross_val_score
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import PolynomialFeatures
from sklearn.linear_model import LinearRegression

for degree in [1, 4, 15]:          # trop simple, équilibré, trop complexe
    model = make_pipeline(PolynomialFeatures(degree), LinearRegression())
    scores = cross_val_score(model, X, y, cv=5, scoring="neg_mean_squared_error")
    print(degree, -scores.mean())`,
    },
    pitfalls: [
      "Évaluer sur les données d'entraînement : on ne voit jamais l'overfitting.",
      "Croire que plus de données corrige tout : ça réduit la variance, pas le biais.",
      "Les grands réseaux profonds peuvent montrer une « double descente » : la courbe classique en U n'est pas une loi universelle.",
    ],
    questions: [
      { q: "Explique le compromis biais-variance avec un exemple.", a: "Une régression linéaire sur des données en forme de parabole a un biais élevé : elle ne peut pas capturer la courbure, quelles que soient les données. Un polynôme de degré 15 a une variance élevée : il passe par chaque point d'entraînement et change complètement si on change quelques points. Le bon modèle minimise la somme des deux, ce qu'on choisit avec une validation croisée." },
      { q: "Ton modèle a 99 % en entraînement et 70 % en test. Que fais-tu ?", a: "C'est de l'overfitting (variance élevée). Pistes : plus de données ou de data augmentation, régularisation (L1/L2, dropout), modèle plus simple, early stopping, moins de features, bagging. Vérifier aussi qu'il n'y a pas de fuite de données ou de différence de distribution entre train et test." },
      { q: "Bagging ou boosting : lequel réduit le biais, lequel réduit la variance ?", a: "Le bagging (ex. forêt aléatoire) moyenne des modèles entraînés sur des échantillons bootstrap : il réduit surtout la variance. Le boosting entraîne des modèles faibles en séquence, chacun corrigeant les erreurs du précédent : il réduit surtout le biais (mais peut sur-apprendre si on ne le régularise pas)." },
    ],
    prerequisites: ['probabilites', 'regression'],
    next: ['regularisation', 'validation-croisee'],
    resources: ['statquest', 'kaggle-intro-ml', 'google-mlcc', 'cs229'],
  },
  {
    slug: 'backpropagation',
    title: 'Backpropagation',
    module: 'dl',
    level: 'Intermediate',
    tldr: "La backpropagation calcule efficacement le gradient de la perte par rapport à chaque poids du réseau, en appliquant la règle de la chaîne de la sortie vers l'entrée. Ces gradients servent ensuite à mettre à jour les poids par descente de gradient.",
    intuition: "Quand le résultat final est faux, chaque couche reçoit « sa part de responsabilité » dans l'erreur, transmise de la dernière couche vers la première. Chaque poids est ensuite corrigé proportionnellement à sa contribution à l'erreur.",
    technical: "Passe avant (forward) : on calcule les sorties couche par couche et on garde les activations intermédiaires. Passe arrière (backward) : on part de ∂L/∂sortie et on remonte avec la règle de la chaîne ; chaque opération n'a besoin que de sa dérivée locale. Le coût est du même ordre que la passe avant (environ 2 fois). C'est un cas particulier de la différentiation automatique en mode inverse, implémentée par PyTorch (autograd) ou JAX.",
    formula: '∂L/∂w = ∂L/∂y · ∂y/∂z · ∂z/∂w   (règle de la chaîne)',
    code: {
      label: "PyTorch · une étape d'entraînement",
      source: `optimizer.zero_grad()          # remettre les gradients à zéro
pred = model(x)                # passe avant
loss = loss_fn(pred, y)
loss.backward()                # backpropagation : remplit .grad de chaque poids
optimizer.step()               # mise à jour : w ← w − lr · grad`,
    },
    pitfalls: [
      "Oublier zero_grad() : PyTorch additionne les gradients d'une itération à l'autre.",
      "Gradients qui disparaissent (sigmoïde, réseaux profonds) ou explosent (RNN) : ReLU, bonne initialisation, normalisation, connexions résiduelles, gradient clipping.",
      "Confondre backprop (calcul du gradient) et descente de gradient (utilisation du gradient).",
    ],
    questions: [
      { q: "Qu'est-ce que le vanishing gradient et comment le limiter ?", a: "En multipliant beaucoup de dérivées inférieures à 1 (ex. sigmoïde, dont la dérivée vaut au plus 0,25), le gradient devient minuscule dans les premières couches, qui n'apprennent plus. Solutions : activations ReLU/GELU, initialisation He/Xavier, BatchNorm/LayerNorm, connexions résiduelles (ResNet, Transformers), et LSTM/GRU pour les RNN." },
      { q: "Pourquoi garde-t-on les activations pendant la passe avant ?", a: "Les dérivées locales en ont besoin pendant la passe arrière (ex. le gradient d'une multiplication par w dépend de l'entrée). C'est pourquoi l'entraînement consomme beaucoup plus de mémoire que l'inférence. Le gradient checkpointing échange cette mémoire contre du recalcul." },
    ],
    prerequisites: ['gradient', 'mlp'],
    next: ['optimiseurs', 'normalisation'],
    resources: ['3b1b-nn', 'karpathy-z2h', 'd2l'],
  },
  {
    slug: 'self-attention',
    title: 'Self-Attention',
    module: 'transformers',
    level: 'Intermediate',
    tldr: "Chaque token « regarde » tous les autres tokens de la séquence et construit sa nouvelle représentation comme une moyenne pondérée de leurs valeurs. Les poids viennent de la similarité entre sa query et les keys des autres tokens.",
    intuition: "Dans « Le chat n'a pas mangé car il était malade », le mot « il » doit savoir qu'il désigne « chat ». L'attention lui permet de donner un poids élevé à « chat » et faible aux autres mots, en une seule étape, quelle que soit la distance.",
    technical: "Q, K et V sont trois projections linéaires des embeddings d'entrée. Les scores QKᵀ mesurent la compatibilité entre chaque paire de tokens. On les divise par √dₖ pour éviter que la softmax sature, on applique la softmax ligne par ligne, puis on pondère V. Dans un décodeur (GPT), un masque causal empêche chaque token de voir les tokens futurs.",
    formula: 'Attention(Q, K, V) = softmax(QKᵀ / √dₖ) · V',
    code: {
      label: 'PyTorch',
      source: `def attention(Q, K, V, mask=None):
    d_k = Q.size(-1)
    scores = Q @ K.transpose(-2, -1) / d_k ** 0.5
    if mask is not None:                 # masque causal (décodeur)
        scores = scores.masked_fill(mask == 0, float("-inf"))
    weights = scores.softmax(dim=-1)
    return weights @ V`,
    },
    pitfalls: [
      "Coût en O(n²) sur la longueur de séquence : c'est la limite des longs contextes.",
      "Self-attention (Q, K, V viennent de la même séquence) ≠ cross-attention (Q vient du décodeur, K et V de l'encodeur).",
      "Sans masque causal, un décodeur « voit » les tokens futurs pendant l'entraînement.",
      "L'attention seule ignore l'ordre des mots : il faut un encodage de position.",
    ],
    questions: [
      { q: 'Pourquoi divise-t-on par √dₖ ?', a: "Quand dₖ est grand, les produits scalaires QKᵀ ont une grande variance. La softmax sature alors (un poids proche de 1, les autres proches de 0) et les gradients deviennent minuscules. Diviser par √dₖ ramène la variance des scores autour de 1." },
      { q: "Quel est l'intérêt du multi-head attention ?", a: "Chaque tête apprend ses propres projections Q, K, V et peut capturer un type de relation différent (syntaxe, coréférence, position…). Les sorties des têtes sont concaténées puis projetées." },
      { q: "Quelle est la complexité de l'attention et comment la réduire ?", a: "O(n²·d) en temps et O(n²) en mémoire pour une séquence de n tokens. Pistes : FlashAttention (calcul exact mais optimisé en mémoire), attention éparse ou à fenêtre glissante, et le KV cache pour accélérer la génération." },
    ],
    prerequisites: ['embeddings', 'algebre-lineaire'],
    next: ['multi-head', 'positional-encoding', 'kv-cache'],
    resources: ['illustrated-transformer', 'attention-paper', 'hf-llm-course', 'karpathy-gpt', 'llm-viz'],
  },
  {
    slug: 'lora',
    title: 'LoRA et QLoRA',
    module: 'llm',
    level: 'Intermediate',
    tldr: "LoRA adapte un grand modèle en gelant ses poids et en n'entraînant que deux petites matrices de faible rang ajoutées à certaines couches. On entraîne souvent moins de 1 % des paramètres, avec une qualité proche d'un fine-tuning complet.",
    intuition: "Plutôt que de réécrire tout un livre pour l'adapter, on ajoute des post-it dans les marges. Le livre (le modèle de base) ne change pas, et on peut changer de jeu de post-it (d'adaptateur) selon la tâche.",
    technical: "Pour une matrice de poids W (d×k), on apprend ΔW = B·A avec B (d×r) et A (r×k), où r ≪ min(d, k) (souvent 8 à 64). B est initialisée à zéro, donc le modèle part exactement du modèle de base. La mise à jour est mise à l'échelle par α/r. Après entraînement, on peut fusionner W + BA : aucun surcoût à l'inférence. QLoRA charge le modèle de base quantifié en 4 bits et entraîne les adaptateurs LoRA par-dessus, ce qui permet de fine-tuner de gros modèles sur un seul GPU.",
    formula: "W' = W + (α / r) · B·A,   B ∈ ℝ^(d×r), A ∈ ℝ^(r×k)",
    code: {
      label: 'Hugging Face PEFT',
      source: `from peft import LoraConfig, get_peft_model

config = LoraConfig(
    r=8, lora_alpha=16, lora_dropout=0.05,
    target_modules=["q_proj", "v_proj"],   # couches d'attention
    task_type="CAUSAL_LM",
)
model = get_peft_model(model, config)
model.print_trainable_parameters()       # ~0,1 % des paramètres`,
    },
    pitfalls: [
      "LoRA apprend surtout un style, un format ou une tâche : ce n'est pas la bonne méthode pour ajouter beaucoup de connaissances factuelles (préférer le RAG).",
      "Un rang trop faible ou trop peu de couches ciblées peut limiter la qualité.",
      "Un learning rate trop élevé provoque vite de l'oubli ou de l'instabilité.",
    ],
    questions: [
      { q: 'Pourquoi LoRA fonctionne-t-il avec un rang aussi faible ?', a: "L'hypothèse (vérifiée empiriquement dans le paper) est que la mise à jour nécessaire pour adapter un modèle pré-entraîné a un faible « rang intrinsèque » : l'adaptation vit dans un petit sous-espace. On n'a donc pas besoin d'une matrice ΔW pleine." },
      { q: 'Quelle est la différence entre LoRA et QLoRA ?', a: "QLoRA quantifie le modèle de base gelé en 4 bits (format NF4), avec de la double quantization et des optimiseurs paginés, puis entraîne des adaptateurs LoRA en précision plus haute. La mémoire nécessaire baisse fortement, pour une qualité très proche." },
      { q: 'Fine-tuning complet, LoRA ou prompt engineering : comment choisir ?', a: "D'abord le prompt engineering (et le RAG pour les connaissances) : rapide et sans entraînement. LoRA quand il faut un comportement, un format ou un style constant que le prompt n'obtient pas, avec peu de ressources et des adaptateurs interchangeables. Le fine-tuning complet quand on a beaucoup de données, de calcul, et un changement profond à apprendre." },
    ],
    prerequisites: ['sft', 'algebre-lineaire'],
    next: ['quantization', 'rlhf-dpo'],
    resources: ['lora-paper', 'smol-course', 'mlabonne-llm-course', 'hf-llm-course'],
  },
  {
    slug: 'rag',
    title: 'Pipeline RAG',
    module: 'rag',
    level: 'Intermediate',
    tldr: "Le RAG (Retrieval-Augmented Generation) cherche les passages pertinents dans une base de documents et les ajoute au prompt, pour que le modèle réponde à partir de sources à jour et citables plutôt que de sa seule mémoire.",
    intuition: "C'est un examen à livre ouvert : au lieu de tout mémoriser, le modèle consulte les bonnes pages avant de répondre. La qualité de la réponse dépend surtout de la qualité des pages retrouvées.",
    technical: "Indexation (hors ligne) : découper les documents en chunks, calculer un embedding par chunk, les stocker dans une base vectorielle avec leurs métadonnées. Requête (en ligne) : calculer l'embedding de la question, récupérer les top-k chunks les plus proches (souvent en recherche hybride avec BM25), les reranker, puis les insérer dans le prompt avec la consigne de répondre uniquement à partir de ces sources et de les citer.",
    code: {
      label: 'Python · le cœur du retrieval',
      source: `import numpy as np

def retrieve(question, chunks, chunk_vecs, embed, k=5):
    q = embed(question)
    sims = chunk_vecs @ q / (np.linalg.norm(chunk_vecs, axis=1) * np.linalg.norm(q))
    top = np.argsort(-sims)[:k]
    return [chunks[i] for i in top]

context = "\\n\\n".join(retrieve(question, chunks, vecs, embed))
prompt = f"Réponds uniquement à partir de ces documents :\\n{context}\\n\\nQuestion : {question}"`,
    },
    pitfalls: [
      "Des chunks trop gros noient l'information, trop petits perdent le contexte : à évaluer, pas à deviner.",
      "Ne pas évaluer séparément le retrieval et la génération : on ne sait pas où est le problème.",
      "Seulement de la recherche vectorielle : les noms propres, codes et identifiants exacts passent mieux avec BM25 (recherche hybride).",
      "Mettre trop de chunks : le modèle peut ignorer l'information au milieu d'un long contexte (« lost in the middle »).",
    ],
    questions: [
      { q: 'RAG ou fine-tuning : comment choisir ?', a: "Le RAG apporte des connaissances : à jour, citables, modifiables sans réentraînement, et il réduit les hallucinations. Le fine-tuning modifie le comportement : style, format, tâche spécialisée, vocabulaire d'un domaine. Pour une base documentaire qui change, le RAG ; pour un format de sortie constant, le fine-tuning. On peut combiner les deux. Le RAG ajoute de la latence et dépend de la qualité de la recherche." },
      { q: 'Comment évalues-tu un système RAG ?', a: "Séparément : (1) le retrieval avec un jeu de questions annotées, en recall@k, précision et MRR ; (2) la génération avec la fidélité aux sources (faithfulness / groundedness), la pertinence de la réponse et l'exactitude. Outils : un jeu de test fait main, des LLM-as-judge calibrés sur des annotations humaines, des frameworks comme Ragas." },
      { q: "Qu'est-ce que la recherche hybride et le reranking ?", a: "La recherche hybride combine une recherche lexicale (BM25, bonne sur les mots exacts) et une recherche vectorielle (bonne sur le sens), puis fusionne les résultats (ex. Reciprocal Rank Fusion). Le reranking reprend les ~50 meilleurs candidats avec un modèle plus précis mais plus lent (cross-encoder) qui lit la question et le chunk ensemble, et garde les meilleurs." },
    ],
    prerequisites: ['embeddings', 'prompting'],
    next: ['chunking', 'hybrid-search', 'reranking', 'eval-rag'],
    resources: ['rag-paper', 'contextual-retrieval', 'claude-cookbooks', 'dlai-short'],
  },
  {
    slug: 'boucle-agentique',
    title: 'Boucle agentique et ReAct',
    module: 'agentic',
    level: 'Intermediate',
    tldr: "Un agent est un LLM qui, en boucle, décide d'une action (appeler un outil), observe le résultat, puis décide de la suite, jusqu'à ce que la tâche soit finie. ReAct est le pattern qui alterne raisonnement (Thought) et action (Action → Observation).",
    intuition: "Comme une personne qui cherche une info : elle réfléchit, tape une recherche, lit le résultat, ajuste sa recherche, et s'arrête quand elle a la réponse. Le modèle ne connaît pas le chemin à l'avance : il le découvre au fil des observations.",
    technical: "Le LLM reçoit la tâche et la liste des outils (nom, description, schéma JSON des paramètres). À chaque tour, il répond soit par du texte final, soit par un appel d'outil. Le code (le harness) exécute l'outil et renvoie le résultat dans la conversation. Anthropic distingue les workflows (chemins prédéfinis par le code : prompt chaining, routing, parallélisation, orchestrator-workers, evaluator-optimizer) des agents (le modèle dirige lui-même son processus). Règle : commencer par la solution la plus simple, n'ajouter de l'autonomie que si elle apporte un gain mesurable.",
    code: {
      label: 'Pseudo-code · ReAct',
      source: `while not done and steps < MAX_STEPS:
    thought, action = llm(history)       # « je dois chercher X » → search("X")
    if action.is_final:
        return action.answer
    observation = tools[action.name](**action.args)
    history += [thought, action, observation]
    steps += 1`,
    },
    pitfalls: [
      "Pas de limite d'étapes : boucles infinies et coûts qui explosent.",
      "Des outils mal décrits ou qui se recouvrent : le modèle choisit mal.",
      "Des erreurs d'outil cachées au modèle : il ne peut pas corriger sa stratégie.",
      "Utiliser un agent là où un workflow fixe suffit : plus cher, moins prévisible.",
    ],
    questions: [
      { q: 'Quelle est la différence entre un workflow et un agent ?', a: "Dans un workflow, le code définit l'enchaînement des appels LLM et d'outils : c'est prévisible et facile à tester. Dans un agent, le LLM décide dynamiquement quels outils utiliser et quand s'arrêter : c'est flexible pour les tâches ouvertes, mais plus coûteux et plus difficile à contrôler. On choisit l'agent quand le nombre d'étapes ne peut pas être prévu." },
      { q: 'Comment rendre un agent fiable en production ?', a: "Outils peu nombreux, bien nommés et documentés, avec des erreurs explicites ; limites d'étapes, de temps et de coût ; validation des actions sensibles par un humain ; logs et traces de chaque étape ; jeux d'évaluation sur des tâches réelles ; points d'arrêt et reprise ; principe du moindre privilège sur les permissions." },
    ],
    prerequisites: ['prompting', 'tool-use'],
    next: ['multi-agents', 'agent-harness', 'mcp'],
    resources: ['building-effective-agents', 'react-paper', 'hf-agents-course', 'weng-agents', 'writing-tools'],
  },
  {
    slug: 'agent-harness',
    title: "Qu'est-ce qu'un harness ?",
    module: 'harness',
    level: 'Intermediate',
    tldr: "Le harness est tout le code autour du modèle qui le transforme en agent : la boucle d'appels, l'exécution des outils, la gestion du contexte, les permissions, l'état et les hooks. Le modèle décide ; le harness exécute, contrôle et mémorise. Claude Code et le Claude Agent SDK sont des harness.",
    intuition: "Le modèle est le moteur, le harness est la voiture : direction, freins, tableau de bord, réservoir. Un même moteur donne des résultats très différents selon la voiture dans laquelle on le monte.",
    technical: "Briques d'un harness : (1) la boucle agentique (appel modèle → tool_use → exécution → tool_result) ; (2) le catalogue d'outils et leurs schémas ; (3) la gestion du contexte : system prompt, fichiers d'instructions (CLAUDE.md), compaction quand la fenêtre se remplit, chargement progressif (skills) ; (4) les permissions et le sandboxing ; (5) les hooks, du code exécuté avant ou après certains événements (ex. bloquer une commande, lancer les tests) ; (6) les subagents avec leur propre contexte ; (7) l'état et la reprise de session. À ne pas confondre avec un harness d'évaluation (ex. lm-evaluation-harness), qui fait tourner des benchmarks.",
    code: {
      label: 'Python · SDK Anthropic, la boucle minimale',
      source: `import anthropic

client = anthropic.Anthropic()
messages = [{"role": "user", "content": task}]

while True:
    resp = client.messages.create(
        model="claude-opus-5-5", max_tokens=4096,
        tools=TOOLS, messages=messages,
    )
    messages.append({"role": "assistant", "content": resp.content})
    if resp.stop_reason != "tool_use":
        break
    results = []
    for block in resp.content:
        if block.type == "tool_use":
            output = run_tool(block.name, block.input)   # permissions, sandbox, hooks
            results.append({"type": "tool_result",
                            "tool_use_id": block.id, "content": output})
    messages.append({"role": "user", "content": results})`,
    },
    pitfalls: [
      "Laisser le contexte grossir sans limite : coûts, lenteur et baisse de qualité.",
      "Donner trop d'outils ou des permissions trop larges (« capability bloat »).",
      "Ne pas renvoyer les erreurs d'outil au modèle sous une forme exploitable.",
      "Pas de limite d'itérations ni de garde-fous sur les actions irréversibles.",
    ],
    questions: [
      { q: 'Quelle est la différence entre le modèle et le harness ?', a: "Le modèle prédit la prochaine réponse : texte ou appel d'outil. Le harness est le programme qui l'appelle en boucle, exécute réellement les outils, applique les permissions, gère le contexte et l'état. Deux harness différents avec le même modèle peuvent donner des performances très différentes sur la même tâche." },
      { q: 'Comment gérer une tâche longue qui dépasse la fenêtre de contexte ?', a: "Compaction (résumer l'historique et repartir avec ce résumé), prise de notes structurées hors du contexte (fichier de progression, todo list), subagents qui explorent dans leur propre contexte et ne renvoient qu'un résumé, chargement à la demande des outils et des instructions (skills), et recherche « juste à temps » plutôt que tout charger au départ." },
      { q: 'À quoi servent les hooks ?', a: "Ce sont des scripts que le harness exécute à des moments précis (avant un appel d'outil, après une modification de fichier, à la fin d'une tâche…). Ils rendent certaines règles déterministes au lieu de dépendre du modèle : bloquer une commande dangereuse, formater le code, lancer les tests, journaliser." },
    ],
    prerequisites: ['boucle-agentique', 'tool-use'],
    next: ['context-engineering', 'hooks-permissions', 'subagents'],
    resources: ['long-running-harness', 'agent-sdk-docs', 'claude-code-best-practices', 'context-engineering', 'lm-eval-harness'],
  },
  {
    slug: 'context-engineering',
    title: 'Context engineering et compaction',
    module: 'harness',
    level: 'Advanced',
    tldr: "Le context engineering consiste à choisir, à chaque étape, le plus petit ensemble d'informations à fort signal à mettre dans la fenêtre du modèle. Le contexte est une ressource limitée : plus il est long et bruité, moins le modèle l'exploite bien.",
    intuition: "Un bureau trop encombré ralentit tout le monde. Il vaut mieux poser sur le bureau uniquement les dossiers utiles pour la tâche en cours, et ranger le reste dans des tiroirs qu'on ouvre au besoin.",
    technical: "Leviers : un system prompt clair au bon niveau d'abstraction ; des outils peu nombreux et sans recouvrement ; quelques exemples bien choisis plutôt qu'une liste de règles ; la récupération « juste à temps » (le modèle lit un fichier quand il en a besoin, plutôt que tout charger) ; la compaction (résumer l'historique en gardant décisions, bugs ouverts et détails importants) ; la mémoire externe (notes, fichiers de progression) ; les subagents qui travaillent dans un contexte propre et ne renvoient qu'une synthèse.",
    pitfalls: [
      "Tout charger « au cas où » : dilution de l'attention (context rot).",
      "Une compaction trop agressive qui perd des détails dont on aura besoin plus tard.",
      "Des résultats d'outils très longs renvoyés en entier (pagination, troncature, filtres).",
    ],
    questions: [
      { q: 'Prompt engineering et context engineering : quelle différence ?', a: "Le prompt engineering optimise le texte des instructions. Le context engineering gère tout ce qui entre dans la fenêtre au fil d'une tâche multi-étapes : instructions, outils, historique, résultats d'outils, documents récupérés, mémoire. C'est la question centrale des agents, qui accumulent du contexte à chaque tour." },
      { q: 'Quand utiliser des subagents plutôt qu’un seul agent ?', a: "Quand une sous-tâche demande beaucoup d'exploration (lire de nombreux fichiers, faire plusieurs recherches) mais que l'agent principal n'a besoin que de la conclusion, ou quand des sous-tâches indépendantes peuvent tourner en parallèle. Le subagent garde le contexte principal propre. Coût : plus de tokens au total et une coordination à gérer." },
    ],
    prerequisites: ['agent-harness', 'prompting'],
    next: ['subagents', 'skills-claude-md'],
    resources: ['context-engineering', 'long-running-harness', 'claude-docs'],
  },
  ...FICHES_BASES,
  ...FICHES_LLM,
  ...FICHES_AGENTS,
];

const EN: Record<string, ConceptText> = { ...ORIGINALS_EN, ...BASES_EN_1, ...BASES_EN_2, ...LLM_EN_1, ...LLM_EN_2, ...AGENTS_EN };

export const CONCEPTS: Concept[] = withKinds(LANG === 'fr' ? CONCEPTS_FR : CONCEPTS_FR.map((c) => applyText(c, EN[c.slug])));

export const conceptBySlug = (slug: string) => CONCEPTS.find((c) => c.slug === slug);
