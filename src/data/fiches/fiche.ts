import { conceptLevel } from '../../lib/levels';
import { conceptRef } from '../modules';
import type { Concept, InterviewQuestion, Level } from '../types';

type FicheInput = Omit<Concept, 'slug' | 'module' | 'level' | 'title'>;

/** Crée une fiche : titre et niveau viennent de la carte (modules.ts et levels.ts). */
export function fiche(slug: string, module: string, f: FicheInput): Concept {
  return { slug, module, title: conceptRef(slug)?.title ?? slug, level: conceptLevel(slug), ...f };
}

/** Une question d'entretien avec son niveau. */
export const q = (level: Level, question: string, answer: string): InterviewQuestion => ({ q: question, a: answer, level });
