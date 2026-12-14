import { conceptBySlug } from '../data/concepts';
import { MODULES } from '../data/modules';
import type { Level } from '../data/types';
import { conceptLevel, fitsLevel } from './levels';
import { ALL_CARDS } from './selectors';
import { tr } from './lang';

export type QuizKind = 'def' | 'image' | 'technique' | 'entretien';

export interface QuizQuestion {
  id: string;
  kind: QuizKind;
  prompt: string;
  options: string[];
  correct: number;
  /** Affiché après la réponse. */
  explain: string;
  concept: string;
  conceptTitle: string;
}

export const KIND_LABEL: Record<QuizKind, { icon: string; label: string; ask: string }> = {
  def: { icon: '📖', label: tr('Définition', 'Definition'), ask: tr('Quel concept correspond à cette définition ?', 'Which concept matches this definition?') },
  image: { icon: '💡', label: tr('Image mentale', 'Mental image'), ask: tr('Quel concept cette image décrit-elle ?', 'Which concept does this image describe?') },
  technique: { icon: '🧰', label: tr('Technique', 'Technique'), ask: tr('De quel type s’agit-il ?', 'Which type is it?') },
  entretien: { icon: '🎤', label: tr('Entretien', 'Interview'), ask: tr('Quelle est la bonne réponse ?', 'What is the right answer?') },
};

const shuffle = <T>(a: T[]) => {
  const b = [...a];
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [b[i], b[j]] = [b[j], b[i]];
  }
  return b;
};

const shortTitle = (t: string) => t.split(/[:(]/)[0].trim();

/** La première phrase d'une réponse, pour garder des choix courts. */
function firstSentence(a: string) {
  const m = a.match(/^.{30,}?[.!?](?=\s|$)/);
  const s = (m ? m[0] : a).trim();
  return s.length > 170 ? `${s.slice(0, 167).trimEnd()}…` : s;
}

/** Une question à 4 choix : la bonne réponse + 3 intrus pris dans le pool. */
function build(base: Omit<QuizQuestion, 'options' | 'correct'>, right: string, pool: string[]): QuizQuestion | null {
  const wrong = shuffle([...new Set(pool.filter((p) => p !== right))]).slice(0, 3);
  if (wrong.length < 3) return null;
  const options = shuffle([right, ...wrong]);
  return { ...base, options, correct: options.indexOf(right) };
}

export interface QuizScope {
  /** Un chapitre entier… */
  module?: string;
  /** …ou un seul concept. */
  concept?: string;
  level: Level;
  size?: number;
}

export function makeQuiz(scope: QuizScope): QuizQuestion[] {
  const quiz = generate(scope);
  // Trop peu de questions à ce niveau dans le chapitre : on prend tout le chapitre.
  if (scope.concept || quiz.length >= Math.min(scope.size ?? 8, 6)) return quiz;
  return generate({ ...scope, level: 'Advanced' });
}

function generate({ module, concept, level, size = 8 }: QuizScope): QuizQuestion[] {
  const modId = module ?? conceptBySlug(concept ?? '')?.module ?? MODULES.find((m) => m.concepts.some((c) => c.slug === concept))?.id;
  const mod = MODULES.find((m) => m.id === modId);
  if (!mod) return [];

  // Les intrus viennent du même chapitre (plus difficile), complétés par le chapitre voisin si besoin.
  const neighbours = MODULES.filter((m) => m.id !== mod.id).flatMap((m) => m.concepts);
  const titlePool = [...mod.concepts, ...(mod.concepts.length < 6 ? neighbours : [])].map((c) => shortTitle(c.title));

  const inScope = mod.concepts.filter((c) => (concept ? c.slug === concept : fitsLevel(conceptLevel(c.slug), level)));
  const byKind: Record<QuizKind, QuizQuestion[]> = { def: [], image: [], technique: [], entretien: [] };

  for (const c of inScope) {
    const fiche = conceptBySlug(c.slug);
    const title = shortTitle(c.title);
    const base = { concept: c.slug, conceptTitle: c.title };

    const d = build({ ...base, id: `${c.slug}#def`, kind: 'def', prompt: c.def, explain: `${c.title} : ${c.def}` }, title, titlePool);
    if (d) byKind.def.push(d);

    if (fiche) {
      const im = build({ ...base, id: `${c.slug}#img`, kind: 'image', prompt: fiche.intuition, explain: fiche.tldr }, title, titlePool);
      if (im) byKind.image.push(im);

      for (const k of fiche.kinds?.items ?? []) {
        if (!fitsLevel(k.level ?? 'Beginner', level) && !concept) continue;
        const names = fiche.kinds!.items.map((x) => x.name);
        const t = build({ ...base, id: `${c.slug}#k-${k.name}`, kind: 'technique', prompt: k.what, explain: k.example ? `${k.name} · exemple : ${k.example}` : k.name }, k.name, names);
        if (t) byKind.technique.push(t);
      }
    }
  }

  // Questions d'entretien : les intrus sont des réponses d'autres questions du chapitre.
  const modCards = ALL_CARDS.filter((x) => x.module === mod.id);
  const answerPool = modCards.map((x) => firstSentence(x.a));
  for (const card of modCards) {
    if (concept ? card.concept !== concept : !fitsLevel(card.level, level) || !inScope.some((c) => c.slug === card.concept)) continue;
    const others = modCards.filter((x) => x.concept !== card.concept).map((x) => firstSentence(x.a));
    const e = build(
      { id: card.id, kind: 'entretien', prompt: card.q, explain: card.a, concept: card.concept, conceptTitle: card.conceptTitle },
      firstSentence(card.a),
      others.length >= 3 ? others : answerPool,
    );
    if (e) byKind.entretien.push(e);
  }

  // On alterne les types pour varier, puis on mélange légèrement.
  const lists = (Object.keys(byKind) as QuizKind[]).map((k) => shuffle(byKind[k])).filter((l) => l.length);
  const out: QuizQuestion[] = [];
  while (out.length < size && lists.some((l) => l.length)) {
    for (const l of lists) {
      const q = l.shift();
      if (q && out.length < size) out.push(q);
    }
  }
  return shuffle(out);
}
