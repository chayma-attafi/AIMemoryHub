import { CONCEPTS } from '../data/concepts';
import { CONCEPT_EXTRAS } from '../data/conceptLevels';
import { moduleById } from '../data/modules';
import { RESOURCES } from '../data/resources';
import type { InterviewQuestion, Level, Resource } from '../data/types';

export interface Card extends InterviewQuestion {
  id: string;
  concept: string;
  conceptTitle: string;
  module: string;
  level: Level;
}

/**
 * Toutes les questions d'entretien sous forme de cartes de révision :
 * questions de base (Intermédiaire) + question Débutant + question Avancé de chaque fiche.
 */
export const ALL_CARDS: Card[] = CONCEPTS.flatMap((c) => {
  const base = { concept: c.slug, conceptTitle: c.title, module: c.module };
  const extras = CONCEPT_EXTRAS[c.slug];
  return [
    ...(extras ? [{ ...extras.debutant.question, ...base, id: `${c.slug}#d`, level: 'Beginner' as Level }] : []),
    ...c.questions.map((q, i) => ({ ...q, ...base, id: `${c.slug}#${i}`, level: q.level ?? ('Intermediate' as Level) })),
    ...(extras ? [{ ...extras.avance.question, ...base, id: `${c.slug}#a`, level: 'Advanced' as Level }] : []),
  ];
});

export function allResources(custom: Resource[]): Resource[] {
  return [...custom, ...RESOURCES];
}

export const resourceById = (id: string, custom: Resource[] = []) => allResources(custom).find((r) => r.id === id);

export const moduleLabel = (id: string) => {
  const m = moduleById(id);
  return m ? `${m.num} · ${m.name}` : id;
};
