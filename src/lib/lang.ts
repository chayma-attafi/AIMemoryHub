import type { Level } from '../data/types';

/**
 * Language of the app. English by default; French on demand.
 * The choice is read once at startup: switching reloads the page, so every
 * data file can simply pick its language when it loads.
 */
export type Lang = 'en' | 'fr';

const KEY = 'ai-memory-hub/lang';

function read(): Lang {
  try {
    return typeof localStorage !== 'undefined' && localStorage.getItem(KEY) === 'fr' ? 'fr' : 'en';
  } catch {
    return 'en';
  }
}

export const LANG: Lang = read();
if (typeof document !== 'undefined') document.documentElement.lang = LANG;

/** Picks the text (or any value) for the current language: tr(french, english). */
export const tr = <T,>(fr: T, en: T): T => (LANG === 'fr' ? fr : en);

export function setLang(lang: Lang) {
  localStorage.setItem(KEY, lang);
  window.location.reload();
}

const LEVEL_FR: Record<Level, string> = { Beginner: 'Débutant', Intermediate: 'Intermédiaire', Advanced: 'Avancé' };

/** Display name of a level in the current language. */
export const levelName = (l: Level) => (LANG === 'fr' ? LEVEL_FR[l] : l);

/** Valeurs de données affichées telles quelles (types et sources de ressources). */
const TERM_EN: Record<string, string> = { Cours: 'Course', Vidéo: 'Video', Livre: 'Book', Outil: 'Tool', Université: 'University', Autre: 'Other' };
export const term = (s: string) => (LANG === 'en' ? (TERM_EN[s] ?? s) : s);
