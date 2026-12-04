# AI Memory Hub

Plateforme personnelle pour réviser les bases de l'IA (ML → Deep Learning → Transformers → LLM → RAG → Agents → Harness → MLOps), centraliser les ressources et préparer les entretiens et les certifications Claude.

## Lancer

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # vérifie les types et construit dans dist/
```

## Pages

| Route | Rôle |
|---|---|
| `/` | Tableau de bord : stats, carte des modules, concepts à revoir, progression des certifications |
| `/carte` | Tous les concepts de chaque module, colorés selon ta maîtrise |
| `/concept/:slug` | Fiche concept : TL;DR, intuition, technique, code, pièges, questions d'entretien, ressources, notes |
| `/bibliotheque` | Ressources filtrables (module, source, type, statut) + ajout de tes propres liens |
| `/certifications` et `/certifications/:id` | Programmes CCAR-F et CCAR-P : suivi leçon par leçon et notes |
| `/entretien` | Révisions espacées et mode entretien (chrono, réponse attendue, auto-évaluation) |
| `/donnees` | Export / import de ta progression (JSON) |

## Ajouter du contenu

Tout le contenu est dans `src/data/` :

- `modules.ts` : la carte (modules et liste des concepts).
- `concepts.ts` : les fiches complètes. Une fiche utilise le même `slug` que dans `modules.ts`. Ses questions d'entretien deviennent automatiquement des cartes de révision.
- `resources.ts` : la bibliothèque (id unique, source, type, modules, niveau).
- `certifications.ts` : programmes des certifications (structure et liens uniquement ; le contenu des leçons reste sur aicertguides.com, site communautaire non affilié à Anthropic).

## Données

La progression, les notes et les ressources ajoutées sont stockées dans le `localStorage` du navigateur. Pense à exporter depuis `/donnees`.
