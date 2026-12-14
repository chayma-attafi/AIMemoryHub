import type { Concept } from '../types';

/** English text of a concept sheet. Questions are [question, answer], in the French order (levels come from the French list). */
export interface ConceptText {
  title?: string;
  tldr: string;
  intuition: string;
  technical: string;
  formula?: string;
  codeLabel?: string;
  pitfalls: string[];
  questions: [string, string][];
  /** Full replacement of the sheet's own types, when it has some. */
  kinds?: Concept['kinds'];
}

/** Overlays the English text on a French sheet. */
export function applyText(c: Concept, t: ConceptText | undefined): Concept {
  if (!t) return c;
  return {
    ...c,
    title: t.title ?? c.title,
    tldr: t.tldr,
    intuition: t.intuition,
    technical: t.technical,
    formula: t.formula ?? c.formula,
    code: c.code && t.codeLabel ? { ...c.code, label: t.codeLabel } : c.code,
    pitfalls: t.pitfalls,
    kinds: t.kinds ?? c.kinds,
    questions: c.questions.map((q, i) => (t.questions[i] ? { ...q, q: t.questions[i][0], a: t.questions[i][1] } : q)),
  };
}
