/**
 * Évaluation simple d'une réponse écrite, sans IA : on extrait les mots-clés
 * de la réponse modèle et on regarde lesquels apparaissent dans ta réponse.
 * C'est un repère, pas une note définitive : une bonne réponse avec d'autres
 * mots peut obtenir un score bas. La comparaison avec la réponse modèle reste
 * l'étape la plus importante.
 */

const STOP = new Set(
  `alors ainsi aussi autre autres avant avec avoir avec beaucoup bien cela celle celui cependant ceci certains cette ceux chaque comme comment dans depuis donc dont elle elles encore entre etre fait faire faut fois leur leurs lorsque mais meme moins nous notre parce partir pendant peut peuvent plus plutot pour pourquoi quand quel quelle quelles quels quelque sans selon sera sinon sont souvent sous tous tout toute toutes tres trop vers votre vous etant avoir sert servent permet permettent utiliser utilise utilisent utilisant chose choses facon donne donner reste juste aucun aucune enfin ensuite selon doit doivent deja nouveau nouvelle nouveaux nouvelles grand grande grands grandes petit petite petits petites seul seule seuls premier premiere dernier derniere demande change garde ceux quel quelle dire voir font soit tant lors afin chez apres toujours jamais plusieurs exemple exemples simple simples bonne bonnes mauvais mauvaise partie parties souvent idee idees lieu place fonction`.split(' '),
);

/** Minuscules sans accents. */
export const normalize = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '');

const words = (s: string) => normalize(s).split(/[^a-z0-9]+/).filter(Boolean);

/** Une racine courte, pour accepter pluriels et conjugaisons. */
const stem = (word: string) => {
  const w = word.length > 4 ? word.replace(/[sx]$/, '') : word;
  return w.length > 7 ? w.slice(0, 6) : w.length > 4 ? w.slice(0, w.length - 1) : w;
};

export interface KeyTerm {
  /** Le mot tel qu'il apparaît dans la réponse modèle. */
  label: string;
  stem: string;
  found: boolean;
}

/** Les mots-clés d'une réponse modèle, dans leur ordre d'apparition (8 au plus). */
export function keyTerms(reference: string, max = 8): Omit<KeyTerm, 'found'>[] {
  const raw = reference.match(/[\p{L}\p{N}][\p{L}\p{N}'-]*/gu) ?? [];
  const seen = new Map<string, { label: string; stem: string; score: number; pos: number }>();
  raw.forEach((token, pos) => {
    const clean = token.replace(/^[a-zA-Z]'/, '').replace(/'.*$/, '');
    const n = normalize(clean);
    const acronym = /[A-Z].*[A-Z0-9]/.test(clean) || /\d/.test(clean);
    if (!acronym && (n.length < 4 || STOP.has(n))) return;
    const s = stem(n);
    if (seen.has(s)) return;
    // Les noms techniques comptent plus que les verbes conjugués (changent, gardant, demander…).
    const verbLike = /(ent|ant|er|ez|ait|aient|ons|ira|era)$/.test(n) && !/ment$/.test(n);
    const score = (acronym ? 20 : 0) + (verbLike ? 0 : 6) + Math.min(n.length, 7);
    seen.set(s, { label: clean, stem: s, score, pos });
  });
  return [...seen.values()]
    .sort((a, b) => b.score - a.score)
    .slice(0, max)
    .sort((a, b) => a.pos - b.pos)
    .map(({ label, stem: st }) => ({ label, stem: st }));
}

export interface Evaluation {
  score: number;
  terms: KeyTerm[];
  wordCount: number;
  verdict: 'solide' | 'partiel' | 'faible';
  advice: string;
}

export function evaluateAnswer(answer: string, reference: string): Evaluation {
  const mine = words(answer);
  const terms = keyTerms(reference).map((t) => ({
    ...t,
    found: mine.some((w) => w.startsWith(t.stem) || (w.length >= 5 && t.stem.startsWith(stem(w)))),
  }));
  const found = terms.filter((t) => t.found).length;
  const score = terms.length ? Math.round((found / terms.length) * 100) : 0;
  const wordCount = mine.length;
  const verdict = score >= 60 ? 'solide' : score >= 30 ? 'partiel' : 'faible';
  const advice =
    wordCount < 12
      ? 'Réponse très courte : en entretien, vise 3 ou 4 phrases (définition, pourquoi, exemple).'
      : verdict === 'solide'
        ? 'Les idées principales y sont. Vérifie avec la réponse modèle qu’il ne manque pas une nuance.'
        : verdict === 'partiel'
          ? 'Une partie des idées y est. Regarde les mots-clés manquants et la réponse modèle.'
          : 'Peu d’idées en commun avec la réponse modèle. Relis-la, puis réessaie plus tard.';
  return { score, terms, wordCount, verdict, advice };
}
