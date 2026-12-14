import { tr } from './lang';
/** Répétition espacée simplifiée (inspirée de SM-2). */
export type Rating = 'again' | 'hard' | 'good' | 'easy';

export interface CardState {
  interval: number; // en jours
  due: string; // YYYY-MM-DD
  reps: number;
}

export function todayStr(d = new Date()): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function addDays(days: number, from = new Date()): string {
  const d = new Date(from);
  d.setDate(d.getDate() + days);
  return todayStr(d);
}

export function nextInterval(prev: CardState | undefined, rating: Rating): number {
  const i = prev?.interval ?? 0;
  switch (rating) {
    case 'again':
      return 1;
    case 'hard':
      return Math.max(2, Math.round(i * 1.2));
    case 'good':
      return i === 0 ? 4 : Math.max(i + 1, Math.round(i * 2.5));
    case 'easy':
      return i === 0 ? 7 : Math.max(i + 2, Math.round(i * 3.5));
  }
}

export function schedule(prev: CardState | undefined, rating: Rating): CardState {
  const interval = nextInterval(prev, rating);
  return { interval, due: addDays(interval), reps: rating === 'again' ? 0 : (prev?.reps ?? 0) + 1 };
}

export const RATINGS: { rating: Rating; label: string }[] = [
  { rating: 'again', label: tr('À revoir', 'Again') },
  { rating: 'hard', label: tr('Difficile', 'Hard') },
  { rating: 'good', label: tr('Bien', 'Good') },
  { rating: 'easy', label: tr('Facile', 'Easy') },
];

export const isDue = (card: CardState | undefined) => !!card && card.due <= todayStr();
