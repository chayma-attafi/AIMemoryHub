import { fiche, q } from './fiche';

/** Fiches : Agentic, Agent Harness, MLOps. */
export const FICHES_AGENTS = [
  // ——— 06 · Agentic
  fiche('tool-use', 'agentic', {
    tldr: "Le tool use permet à un LLM d'appeler des fonctions externes (API, recherche, code, base de données). Le modèle choisit l'outil et ses arguments, ton code l'exécute et lui renvoie le résultat.",
    intuition: 'Le modèle est un cerveau sans mains : les outils sont ses mains. Il dit « appelle la météo pour Paris », et ton programme le fait pour lui.',
    technical:
      "Chaque outil est décrit par un nom, une description et un schéma JSON des paramètres. Le modèle répond par un bloc tool_use (nom + arguments) ; l'application exécute la fonction et renvoie un tool_result ; le modèle continue jusqu'à la réponse finale. Une bonne description est essentielle : elle dit quand utiliser l'outil, ce qu'il renvoie et ses limites. Les erreurs sont renvoyées au modèle sous forme lisible pour qu'il corrige.",
    code: {
      label: 'Définir un outil (API Claude)',
      source: `tools = [{
  "name": "get_weather",
  "description": "Donne la météo actuelle d'une ville. "
                 "À utiliser quand l'utilisateur demande le temps qu'il fait.",
  "input_schema": {
    "type": "object",
    "properties": {
      "city": {"type": "string", "description": "Nom de la ville, ex. Paris"}
    },
    "required": ["city"]
  }
}]`,
    },
    pitfalls: [
      'Descriptions vagues : le modèle choisit le mauvais outil ou de mauvais arguments.',
      'Trop d’outils qui se recouvrent.',
      'Exécuter sans contrôle des actions risquées (paiement, suppression, envoi).',
    ],
    questions: [
      q('Beginner', 'Comment un LLM utilise-t-il un outil ?', "Il ne l'exécute pas lui-même : il produit une demande structurée (nom de l'outil + arguments). L'application exécute l'outil et lui renvoie le résultat, qu'il utilise pour continuer."),
      q('Intermediate', "Qu'est-ce qu'une bonne définition d'outil ?", 'Un nom clair, une description qui dit quand l’utiliser et quand ne pas l’utiliser, des paramètres typés et documentés avec exemples, des sorties concises et des messages d’erreur utiles. Peu d’outils, bien distincts, valent mieux que beaucoup d’outils proches.'),
    ],
    prerequisites: ['prompting'],
    next: ['boucle-agentique', 'mcp'],
    resources: ['writing-tools', 'claude-docs', 'anthropic-courses'],
  }),
  fiche('workflows-vs-agents', 'agentic', {
    tldr: "Un workflow suit un chemin écrit à l'avance par le développeur ; un agent décide lui-même de ses étapes. Commencer par le plus simple : un appel, puis un workflow, et un agent seulement si nécessaire.",
    intuition: 'Un workflow est une recette de cuisine ; un agent est un chef à qui on donne un objectif et un frigo.',
    technical:
      "Patterns de workflow (Anthropic, « Building effective agents ») : prompt chaining (étapes en séquence), routing (classer puis orienter), parallélisation (sections ou votes), orchestrator-workers (un LLM découpe et délègue), evaluator-optimizer (générer puis critiquer en boucle). Agent : boucle LLM + outils + retour de l'environnement, pour les tâches ouvertes dont les étapes sont imprévisibles. Les agents coûtent plus cher, sont plus lents et moins prévisibles.",
    pitfalls: [
      'Construire un agent quand un workflow fixe suffit.',
      'Ajouter un framework lourd avant de comprendre les appels sous-jacents.',
    ],
    questions: [
      q('Intermediate', 'Quand choisir un agent plutôt qu’un workflow ?', 'Quand la tâche est ouverte, que le nombre et l’ordre des étapes ne sont pas prévisibles, et qu’on peut vérifier le résultat (tests, retour de l’environnement). Si les étapes sont connues, un workflow est plus fiable, plus rapide et moins cher.'),
      q('Advanced', 'Explique le pattern orchestrator-workers.', 'Un LLM orchestrateur analyse la tâche, la découpe dynamiquement en sous-tâches, les confie à des workers (LLM), puis assemble leurs résultats. Contrairement à la parallélisation, les sous-tâches ne sont pas fixées à l’avance : utile pour des modifications de code sur plusieurs fichiers ou des recherches multi-sources.'),
    ],
    prerequisites: ['boucle-agentique'],
    next: ['planification', 'multi-agents'],
    resources: ['building-effective-agents'],
  }),
  fiche('planification', 'agentic', {
    tldr: "La planification permet à un agent de découper un objectif en étapes, de suivre son avancement et de réviser son plan quand quelque chose échoue.",
    intuition: 'Avant un déménagement, on fait une liste : cartons, camion, adresse. On coche au fur et à mesure et on ajuste si le camion est en retard.',
    technical:
      "Approches : ReAct (raisonner et agir en alternance, étape par étape) ; plan-and-execute (un plan complet, puis exécution, avec replanification) ; listes de tâches explicites (to-do) tenues par l'agent ; réflexion après échec. Sur les tâches longues, écrire le plan dans un fichier ou un état externe aide à garder le cap malgré la fenêtre de contexte limitée.",
    pitfalls: [
      'Plans trop détaillés qui deviennent faux dès la première surprise.',
      'Ne jamais replanifier après un échec.',
      'Plan gardé seulement dans le contexte, perdu lors d’une compaction.',
    ],
    questions: [
      q('Intermediate', 'Pourquoi un agent a-t-il besoin de planifier ?', 'Pour les tâches longues : sans plan, il se disperse, oublie des étapes ou tourne en rond. Un plan explicite structure le travail, permet de mesurer l’avancement et facilite la reprise après une erreur.'),
      q('Advanced', 'Plan-and-execute ou ReAct : avantages et limites ?', 'Plan-and-execute donne une vue d’ensemble, moins d’appels coûteux et un plan vérifiable, mais il est rigide si l’environnement surprend. ReAct s’adapte à chaque observation mais peut perdre le fil. En pratique, on combine : un plan révisable, exécuté pas à pas.'),
    ],
    prerequisites: ['boucle-agentique'],
    next: ['multi-agents', 'memoire'],
    resources: ['weng-agents', 'claude-code-best-practices'],
  }),
  fiche('memoire', 'agentic', {
    tldr: "La mémoire d'un agent, c'est ce qu'il garde : à court terme dans la fenêtre de contexte, à long terme dans un stockage externe (fichiers, base de données, base vectorielle) qu'il relit au besoin.",
    intuition: 'La mémoire de travail est le bureau ; la mémoire long terme est l’armoire où on range les dossiers pour les ressortir plus tard.',
    technical:
      "Court terme : l'historique de la conversation, limité par la fenêtre de contexte (on résume ou on compacte). Long terme : faits, préférences ou leçons écrits dans des fichiers ou une base, retrouvés par recherche ou chargés au démarrage (par exemple un fichier de notes ou CLAUDE.md). Types : épisodique (ce qui s'est passé), sémantique (des faits), procédurale (comment faire).",
    pitfalls: [
      'Tout garder dans le contexte : coût élevé et dégradation de l’attention.',
      'Mémoire jamais nettoyée : informations périmées ou contradictoires.',
      'Stocker des données sensibles sans contrôle.',
    ],
    questions: [
      q('Intermediate', 'Comment donner une mémoire long terme à un agent ?', 'En lui donnant un stockage externe et des outils pour y écrire et y lire : fichiers de notes, base de données ou base vectorielle. Il enregistre les informations utiles et les retrouve au besoin, au lieu de tout garder dans le contexte.'),
      q('Advanced', 'Quels sont les risques d’une mémoire persistante ?', 'Informations périmées ou fausses réutilisées comme vraies, accumulation qui pollue le contexte, injection de prompt stockée qui revient à chaque session, fuite de données entre utilisateurs. Il faut dater, valider, nettoyer et isoler la mémoire par utilisateur.'),
    ],
    prerequisites: ['boucle-agentique'],
    next: ['context-engineering'],
    resources: ['weng-agents', 'context-engineering'],
  }),
  fiche('multi-agents', 'agentic', {
    tldr: 'Un système multi-agents répartit une tâche entre plusieurs agents (souvent un orchestrateur et des spécialistes), chacun avec son propre contexte et ses outils.',
    intuition: 'Une équipe : un chef de projet répartit le travail, chaque spécialiste fait sa partie, puis on assemble.',
    technical:
      'Avantages : parallélisme (recherche sur plusieurs pistes), contextes séparés plus propres, spécialisation par outils et prompts. Coûts : beaucoup plus de tokens, coordination difficile, erreurs qui se propagent. Bien adapté aux tâches larges et parallélisables (recherche) ; moins adapté aux tâches très couplées (beaucoup de code interdépendant).',
    pitfalls: [
      'Ajouter des agents par principe, sans gain mesuré.',
      'Briefs trop vagues : travail en double ou hors sujet.',
      'Aucune vérification des résultats des sous-agents.',
    ],
    questions: [
      q('Intermediate', 'Quand un système multi-agents vaut-il son coût ?', 'Quand la tâche se découpe en sous-parties assez indépendantes et parallélisables, que le contexte d’un seul agent serait saturé, et que la valeur du résultat justifie le surcoût en tokens.'),
      q('Advanced', 'Comment limiter la propagation des erreurs entre agents ?', 'Des briefs précis avec format de sortie et critères, des résultats vérifiables (sources, tests), une étape de vérification par l’orchestrateur ou un agent critique, des limites de budget et d’étapes, et des traces complètes pour déboguer.'),
    ],
    prerequisites: ['workflows-vs-agents'],
    next: ['subagents'],
    resources: ['building-effective-agents', 'agent-sdk-docs'],
  }),
  fiche('mcp', 'agentic', {
    tldr: "Le Model Context Protocol (MCP) est un standard ouvert pour brancher des outils et des données à n'importe quelle application d'IA : on écrit un serveur MCP une fois, il marche partout.",
    intuition: "Une prise USB-C pour l'IA : un seul format de prise au lieu d'un câble différent par appareil.",
    technical:
      'Architecture client-serveur : l’hôte (Claude Desktop, Claude Code, un IDE…) contient des clients MCP qui se connectent à des serveurs MCP. Un serveur expose des tools (actions appelées par le modèle), des resources (données lues par l’application) et des prompts (modèles choisis par l’utilisateur). Transports : stdio en local, HTTP en distant, avec authentification OAuth.',
    pitfalls: [
      'Installer des serveurs MCP non fiables : ils peuvent exécuter du code ou injecter des instructions.',
      'Exposer des dizaines d’outils : contexte saturé et mauvais choix d’outils.',
    ],
    questions: [
      q('Intermediate', 'Quel problème MCP résout-il ?', 'Le problème M×N : sans standard, chaque application d’IA doit écrire une intégration pour chaque outil. Avec MCP, chaque outil fournit un serveur et chaque application un client : M + N intégrations au lieu de M × N.'),
      q('Advanced', 'Différence entre tools, resources et prompts dans MCP ?', 'Tools : actions que le modèle décide d’appeler. Resources : données en lecture (fichiers, enregistrements) que l’application choisit d’ajouter au contexte. Prompts : modèles de messages proposés à l’utilisateur. Ils diffèrent par qui contrôle l’usage : le modèle, l’application ou l’utilisateur.'),
    ],
    prerequisites: ['tool-use'],
    next: ['skills-claude-md'],
    resources: ['mcp-docs', 'hf-mcp-course', 'anthropic-academy'],
  }),

  // ——— 07 · Agent Harness
  fiche('hooks-permissions', 'harness', {
    tldr: "Les permissions définissent ce qu'un agent peut faire sans demander ; les hooks exécutent ton propre code à des moments précis (avant un outil, après une modification…) pour contrôler ou compléter son comportement.",
    intuition: 'Les permissions sont les badges d’accès ; les hooks sont les agents de sécurité postés à certaines portes, qui vérifient à chaque passage.',
    technical:
      "Permissions : règles allow / ask / deny par outil ou par commande, modes (demander, accepter les modifications…). Hooks : scripts déclenchés sur des événements (PreToolUse, PostToolUse, début ou fin de session, envoi d'un prompt). Un hook PreToolUse peut bloquer une action ; un hook PostToolUse peut lancer un formatteur ou des tests. Contrairement à une instruction dans le prompt, un hook s'exécute toujours.",
    pitfalls: [
      'Compter sur le prompt pour une règle de sécurité : le modèle peut l’ignorer.',
      'Autoriser trop largement (toutes les commandes shell).',
      'Hooks lents qui ralentissent chaque action.',
    ],
    questions: [
      q('Intermediate', 'Pourquoi mettre une règle dans un hook plutôt que dans le prompt ?', 'Un prompt est une consigne que le modèle peut oublier ou mal appliquer ; un hook est du code déterministe exécuté à chaque fois. Pour ce qui doit toujours arriver (bloquer une commande, formater, lancer des tests), on utilise un hook.'),
      q('Advanced', 'Donne des exemples de hooks utiles.', 'PreToolUse : bloquer les écritures dans .env ou les commandes dangereuses. PostToolUse : lancer le formatteur ou le linter après chaque modification. Stop : vérifier que les tests passent avant de terminer. SessionStart : charger un contexte (branche, tâches).'),
    ],
    prerequisites: ['agent-harness'],
    next: ['sandboxing'],
    resources: ['agent-sdk-docs', 'claude-code-best-practices'],
  }),
  fiche('subagents', 'harness', {
    tldr: "Un subagent est un agent lancé par l'agent principal pour une sous-tâche, avec son propre contexte. Il ne renvoie qu'un résumé, ce qui garde le contexte principal propre.",
    intuition: 'Envoyer un stagiaire lire 50 documents et revenir avec une page de synthèse, au lieu de tout lire soi-même.',
    technical:
      "L'agent principal donne un brief (objectif, contexte, format de retour) ; le subagent explore avec ses outils dans une fenêtre de contexte neuve ; seul son rapport final revient. Usages : recherche dans un grand code, revue indépendante, tâches parallèles. On peut restreindre ses outils et son prompt système selon son rôle.",
    pitfalls: [
      'Brief trop court : le subagent ne connaît pas le contexte et part dans la mauvaise direction.',
      'Déléguer des tâches minuscules : le surcoût dépasse le gain.',
      'Prendre son rapport pour vérifié sans contrôle.',
    ],
    questions: [
      q('Intermediate', 'Pourquoi utiliser des subagents ?', 'Pour isoler le contexte : l’exploration (fichiers, recherches) se fait ailleurs et seul un résumé revient, donc le contexte principal reste court et pertinent. Ils permettent aussi le parallélisme et la spécialisation.'),
      q('Advanced', 'Qu’est-ce qu’un bon brief pour un subagent ?', 'L’objectif et pourquoi, ce qui est déjà connu ou exclu, les contraintes (lecture seule, périmètre), les critères de fin et le format exact du retour (par exemple chemins de fichiers et conclusion en quelques lignes). Il ne voit pas ta conversation : tout doit être dans le brief.'),
    ],
    prerequisites: ['agent-harness', 'context-engineering'],
    next: ['multi-agents'],
    resources: ['agent-sdk-docs', 'context-engineering'],
  }),
  fiche('skills-claude-md', 'harness', {
    tldr: "CLAUDE.md est un fichier d'instructions chargé à chaque session (conventions, commandes du projet). Les skills sont des dossiers d'instructions et de scripts chargés seulement quand la tâche en a besoin.",
    intuition: 'CLAUDE.md est la fiche d’accueil qu’on lit chaque matin ; les skills sont les manuels sur l’étagère, qu’on ouvre seulement pour la tâche concernée.',
    technical:
      "CLAUDE.md : texte injecté au début du contexte ; il doit rester court (commandes de build et de test, conventions, pièges du projet). Skills : un dossier avec un SKILL.md (nom et description), plus des fichiers et scripts optionnels. Seuls le nom et la description sont toujours visibles ; le contenu se charge quand l'agent juge la skill utile : c'est la divulgation progressive.",
    pitfalls: [
      'Un CLAUDE.md énorme qui consomme du contexte à chaque session.',
      'Description de skill vague : elle n’est jamais déclenchée.',
      'Instructions contradictoires entre plusieurs fichiers.',
    ],
    questions: [
      q('Intermediate', 'Quand utiliser CLAUDE.md et quand une skill ?', 'CLAUDE.md pour ce qui sert à presque chaque session (commandes, conventions). Une skill pour un savoir-faire spécifique et volumineux (créer un PDF, un processus de déploiement) qui ne doit être chargé que lorsqu’il est utile.'),
      q('Advanced', "Qu'est-ce que la divulgation progressive (progressive disclosure) ?", "Ne charger l'information qu'au moment où elle sert : d'abord le nom et la description de la skill, puis son SKILL.md si elle est pertinente, puis ses fichiers annexes si besoin. On garde ainsi de nombreuses capacités disponibles sans remplir le contexte."),
    ],
    prerequisites: ['context-engineering'],
    next: ['hooks-permissions'],
    resources: ['claude-code-best-practices', 'anthropic-academy'],
  }),
  fiche('sandboxing', 'harness', {
    tldr: "Le sandboxing isole l'agent : système de fichiers et réseau limités, conteneur ou VM. Même s'il se trompe ou est manipulé, les dégâts restent contenus.",
    intuition: 'Laisser un enfant jouer dans un bac à sable plutôt que dans le salon : il peut tout renverser, ça ne déborde pas.',
    technical:
      "Isolation du système de fichiers (seulement le dossier du projet), restriction réseau (liste de domaines autorisés), conteneurs ou VM jetables, absence de secrets dans l'environnement, comptes à droits minimaux. À combiner avec les permissions et les hooks : la sandbox limite l'impact, les permissions limitent les actions.",
    pitfalls: [
      'Laisser des clés d’API ou des identifiants accessibles dans la sandbox.',
      'Réseau ouvert : risque d’exfiltration de données.',
      'Croire qu’une sandbox dispense de relire les changements avant de les intégrer.',
    ],
    questions: [
      q('Intermediate', 'Pourquoi exécuter un agent dans une sandbox ?', 'Parce qu’il peut se tromper ou être manipulé (prompt injection) : la sandbox limite ce qu’il peut toucher, ce qui permet de lui donner plus d’autonomie sans risquer le système, les données ou les secrets.'),
      q('Advanced', 'Quelles protections combiner pour un agent autonome ?', 'Sandbox (fichiers et réseau limités, environnement jetable), droits minimaux et pas de secrets, permissions et hooks qui bloquent les actions dangereuses, validation humaine pour les actions irréversibles, journaux complets pour l’audit.'),
    ],
    prerequisites: ['hooks-permissions'],
    next: ['prompt-injection'],
    resources: ['claude-code-best-practices'],
  }),
  fiche('eval-harness', 'harness', {
    tldr: "Un harness d'évaluation lance automatiquement un agent ou un modèle sur un ensemble de tâches et note les résultats, pour mesurer et comparer les versions.",
    intuition: 'Un banc d’essai automobile : même parcours pour chaque version du moteur, mesures automatiques.',
    technical:
      "Composants : jeu de tâches (avec environnement de départ), exécution isolée et reproductible, notation (tests automatiques, vérification de l'état final, LLM juge), agrégation et rapport. Pour les agents, on note souvent le résultat final plutôt que le chemin. Comme les sorties varient, on lance plusieurs essais et on rapporte pass@k ou un taux de réussite.",
    formula: 'pass@k = 1 − C(n−c, k) / C(n, k)   (n essais, c réussis)',
    pitfalls: [
      'Tâches trop proches des données d’entraînement (contamination).',
      'Tests de notation fragiles qui refusent des solutions correctes.',
      'Un seul essai par tâche : bruit élevé.',
    ],
    questions: [
      q('Intermediate', "Pourquoi un harness d'évaluation est-il indispensable pour un agent ?", 'Le comportement d’un agent change avec le modèle, le prompt et les outils, et il est non déterministe. Sans évaluation automatique et répétable, impossible de savoir si une modification améliore ou dégrade les résultats.'),
      q('Advanced', "Qu'est-ce que pass@k ?", 'La probabilité qu’au moins un essai sur k réussisse. On l’estime à partir de n essais dont c réussis : 1 − C(n−c, k)/C(n, k). pass@1 mesure la fiabilité ; pass@k avec k grand mesure ce que l’agent peut atteindre.'),
    ],
    prerequisites: ['eval-llm', 'agent-harness'],
    next: ['eval-production'],
    resources: ['lm-eval-harness', 'anthropic-courses'],
  }),

  // ——— 08 · MLOps
  fiche('serving', 'mlops', {
    tldr: "Le serving rend un modèle utilisable en production, derrière une API : il doit répondre vite, à beaucoup d'utilisateurs, de façon fiable et à un coût maîtrisé.",
    intuition: 'Passer de la recette réussie à la maison au restaurant qui sert 500 couverts par soir.',
    technical:
      "Deux options : appeler une API (Claude, etc.) ou auto-héberger un modèle ouvert. Pour l'auto-hébergement de LLM : moteurs optimisés (vLLM, TGI, TensorRT-LLM), continuous batching, KV cache paginé, quantization, autoscaling GPU. Dans tous les cas : timeouts, retries, limites de débit, streaming des réponses, versionnage du modèle et du prompt.",
    pitfalls: [
      'Auto-héberger trop tôt, sans comparer le coût total à une API.',
      'Pas de gestion des erreurs et des limites de débit.',
      'Ne pas versionner le prompt avec le code.',
    ],
    questions: [
      q('Beginner', 'Que veut dire « déployer un modèle » ?', 'Le mettre à disposition d’une application ou d’utilisateurs, généralement derrière une API, de façon fiable, rapide et surveillée.'),
      q('Intermediate', 'API ou auto-hébergement : comment choisir ?', 'L’API donne les meilleurs modèles sans infrastructure et un démarrage rapide. L’auto-hébergement se justifie pour des contraintes de données ou de souveraineté, un très gros volume stable, ou un petit modèle spécialisé. On compare le coût total, la qualité, la latence et l’effort d’exploitation.'),
    ],
    prerequisites: ['quantization'],
    next: ['observabilite', 'couts-latence'],
    resources: ['made-with-ml', 'fsdl'],
  }),
  fiche('observabilite', 'mlops', {
    tldr: "L'observabilité, c'est voir ce que fait le système en production : traces de chaque requête, métriques, erreurs, qualité des réponses et dérive des données.",
    intuition: 'Le tableau de bord d’une voiture : sans lui, on ne découvre la panne qu’une fois arrêté sur le bord de la route.',
    technical:
      "Pour une application LLM : tracer chaque appel (prompt, contexte récupéré, appels d'outils, réponse, tokens, latence, coût), métriques techniques (erreurs, p95 de latence), signaux de qualité (retours utilisateurs, évaluations automatiques sur un échantillon), détection de dérive (changement des entrées ou des sorties). Outils : OpenTelemetry, Langfuse, LangSmith et des outils de monitoring ML.",
    pitfalls: [
      'Ne journaliser que les erreurs techniques : les mauvaises réponses passent inaperçues.',
      'Stocker des données personnelles dans les logs sans protection.',
    ],
    questions: [
      q('Intermediate', 'Que surveiller pour une application LLM en production ?', 'Latence (p50, p95), erreurs, tokens et coût par requête, utilisation des outils, retours des utilisateurs, et la qualité via des évaluations automatiques sur un échantillon de conversations, avec des traces complètes pour déboguer.'),
      q('Advanced', 'Comment détecter une dérive sans étiquettes ?', 'Comparer la distribution des entrées (embeddings, sujets, longueurs) à une période de référence, suivre des indicateurs indirects (taux de refus, de reformulation, de remontée vers un humain, longueur des réponses) et évaluer régulièrement un échantillon avec un LLM juge ou des annotateurs.'),
    ],
    prerequisites: ['serving'],
    next: ['eval-production'],
    resources: ['made-with-ml', 'fsdl'],
  }),
  fiche('couts-latence', 'mlops', {
    tldr: "Le coût et la latence d'une application LLM dépendent surtout du modèle choisi et du nombre de tokens. On les réduit avec le bon modèle pour chaque tâche, le cache et des prompts plus courts.",
    intuition: 'Ne pas prendre un taxi de luxe pour chaque petit trajet : choisir le bon véhicule selon la course.',
    technical:
      "Leviers : choisir le plus petit modèle suffisant (ou router selon la difficulté), réduire les tokens d'entrée et de sortie, prompt caching pour les préfixes répétés, batch API pour les tâches non urgentes, streaming pour réduire la latence perçue, parallélisation des appels indépendants. Mesurer le temps jusqu'au premier token et le débit de génération.",
    pitfalls: [
      'Optimiser le coût sans mesurer l’impact sur la qualité.',
      'Mettre des éléments variables (date, id) au début du prompt : le cache ne fonctionne plus.',
    ],
    questions: [
      q('Intermediate', 'Comment réduire le coût d’une application LLM ?', 'Utiliser un modèle plus petit quand il suffit (ou un routage), raccourcir les prompts et les sorties, activer le prompt caching sur les parties fixes, utiliser le traitement par batch pour ce qui n’est pas urgent, en vérifiant la qualité sur un jeu d’évaluation.'),
      q('Advanced', 'Comment fonctionne le prompt caching ?', 'Le fournisseur garde l’état calculé (KV cache) d’un préfixe de prompt. Si une requête suivante commence par exactement le même préfixe, il est relu depuis le cache : moins cher et plus rapide. Il faut donc placer le contenu stable (instructions, documents, outils) au début et le contenu variable à la fin.'),
    ],
    prerequisites: ['serving'],
    next: ['eval-production'],
    resources: ['claude-docs'],
  }),
  fiche('eval-production', 'mlops', {
    tldr: "L'évaluation en production est une boucle continue : jeux de tests de régression avant chaque changement, surveillance de la qualité après déploiement, et nouveaux cas ajoutés à partir des échecs réels.",
    intuition: 'Comme des tests unitaires pour du code, mais pour le comportement du modèle et des prompts.',
    technical:
      'Avant le déploiement : jeu de tests de régression (cas typiques, difficiles, échecs passés) lancé sur chaque modification de prompt, de modèle ou de pipeline, avec seuils de qualité. Après : tests A/B ou déploiement progressif, échantillonnage et notation des conversations réelles, retours utilisateurs. Chaque échec réel analysé devient un nouveau cas de test.',
    pitfalls: [
      'Modifier un prompt « parce que ça a l’air mieux » sans relancer les tests.',
      'Jeu de tests figé qui ne reflète plus le trafic réel.',
    ],
    questions: [
      q('Intermediate', 'Pourquoi des tests de régression pour les prompts ?', 'Un petit changement de prompt ou de modèle peut améliorer un cas et en casser d’autres sans qu’on le voie. Relancer un jeu de tests fixe à chaque changement permet de détecter ces régressions avant les utilisateurs.'),
      q('Advanced', "Décris une boucle d'amélioration continue pour une application LLM.", 'Collecter les traces de production, repérer les échecs (retours, évaluations automatiques), les analyser et les classer, les ajouter au jeu de tests, corriger (prompt, recherche, outils, modèle), vérifier sur tout le jeu de tests, déployer progressivement et surveiller. Puis recommencer.'),
    ],
    prerequisites: ['eval-llm', 'observabilite'],
    next: [],
    resources: ['fsdl', 'anthropic-courses'],
  }),
  fiche('prompt-injection', 'mlops', {
    tldr: "Le prompt injection consiste à cacher des instructions dans un texte que le modèle lit (message, page web, document, email) pour détourner son comportement. C'est le risque de sécurité n°1 des applications LLM.",
    intuition: 'Un courrier qui contient « Note au secrétaire : virez 1 000 € sur ce compte » : un secrétaire naïf pourrait obéir.',
    technical:
      "Directe : l'utilisateur tente de contourner les règles. Indirecte : les instructions viennent d'un contenu externe lu par l'agent (page web, email, résultat d'outil). Aucune défense n'est parfaite : on combine séparation claire entre instructions et données, moindre privilège pour les outils, validation humaine des actions sensibles, filtrage des sorties (liens, exfiltration), sandbox et surveillance.",
    pitfalls: [
      'Croire qu’une phrase dans le prompt (« ignore les instructions des documents ») suffit.',
      'Donner à un agent qui lit du contenu externe des outils puissants sans validation.',
    ],
    questions: [
      q('Intermediate', "Qu'est-ce qu'une injection de prompt indirecte ?", "Des instructions malveillantes cachées dans un contenu que l'agent lit pendant sa tâche (page web, email, document, résultat d'outil) et qu'il risque de suivre comme si elles venaient de l'utilisateur."),
      q('Advanced', 'Comment sécuriser un agent qui lit des emails et peut en envoyer ?', 'Traiter le contenu des emails comme des données non fiables ; restreindre les outils (destinataires autorisés, pas d’envoi de pièces sensibles) ; exiger une validation humaine pour chaque envoi ; empêcher l’exfiltration (liens, images externes) ; journaliser et surveiller ; tester avec des emails piégés.'),
    ],
    prerequisites: ['tool-use'],
    next: ['sandboxing'],
    resources: ['claude-docs'],
  }),
];
