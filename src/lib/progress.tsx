import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { MODULES } from '../data/modules';
import type { Level, Resource } from '../data/types';
import { addDays, schedule, todayStr, type CardState, type Rating } from './srs';
import { tr } from './lang';

export type ConceptStatus = 'nouveau' | 'en-cours' | 'a-revoir' | 'maitrise';
export type ResourceStatus = 'a-lire' | 'en-cours' | 'termine';

interface ProgressState {
  concepts: Record<string, { status?: ConceptStatus; notes?: string }>;
  cards: Record<string, CardState>;
  lessons: Record<string, { done?: boolean; notes?: string }>;
  resources: Record<string, ResourceStatus>;
  customResources: Resource[];
  streak: { lastDay: string; count: number };
  /** Niveau choisi par chapitre (id de module). */
  levels: Record<string, Level>;
}

const KEY = 'ai-memory-hub/progress/v1';

const EMPTY: ProgressState = {
  concepts: {},
  cards: {},
  lessons: {},
  resources: {},
  customResources: [],
  streak: { lastDay: '', count: 0 },
  levels: {},
};

// Levels were stored in French before the app switched to English.
const OLD_LEVELS: Record<string, Level> = { Débutant: 'Beginner', Intermédiaire: 'Intermediate', Avancé: 'Advanced' };

function migrate(s: ProgressState): ProgressState {
  const levels = Object.fromEntries(Object.entries(s.levels ?? {}).map(([k, v]) => [k, OLD_LEVELS[v] ?? v])) as Record<string, Level>;
  return { ...s, levels };
}

function load(): ProgressState {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? migrate({ ...EMPTY, ...JSON.parse(raw) }) : EMPTY;
  } catch {
    return EMPTY;
  }
}

function bumpStreak(s: ProgressState['streak']): ProgressState['streak'] {
  const today = todayStr();
  if (s.lastDay === today) return s;
  const yesterday = addDays(-1);
  return { lastDay: today, count: s.lastDay === yesterday ? s.count + 1 : 1 };
}

function useProgressState() {
  const [state, setState] = useState<ProgressState>(load);

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(state));
  }, [state]);

  return useMemo(
    () => ({
      state,
      chapterLevel: (id: string): Level => state.levels[id] ?? 'Beginner',
      hasChapterLevel: (id: string) => !!state.levels[id],
      setChapterLevel: (id: string, level: Level) => setState((s) => ({ ...s, levels: { ...s.levels, [id]: level } })),
      setAllLevels: (level: Level) =>
        setState((s) => ({ ...s, levels: Object.fromEntries(MODULES.map((m) => [m.id, level])) })),
      conceptStatus:(slug: string): ConceptStatus => state.concepts[slug]?.status ?? 'nouveau',
      setConceptStatus: (slug: string, status: ConceptStatus) =>
        setState((s) => ({
          ...s,
          concepts: { ...s.concepts, [slug]: { ...s.concepts[slug], status } },
          streak: bumpStreak(s.streak),
        })),
      setConceptNotes: (slug: string, notes: string) =>
        setState((s) => ({ ...s, concepts: { ...s.concepts, [slug]: { ...s.concepts[slug], notes } } })),
      rateCard: (cardId: string, rating: Rating) =>
        setState((s) => ({
          ...s,
          cards: { ...s.cards, [cardId]: schedule(s.cards[cardId], rating) },
          streak: bumpStreak(s.streak),
        })),
      toggleLesson: (id: string) =>
        setState((s) => ({ ...s, lessons: { ...s.lessons, [id]: { ...s.lessons[id], done: !s.lessons[id]?.done } } })),
      setLessonNotes: (id: string, notes: string) =>
        setState((s) => ({ ...s, lessons: { ...s.lessons, [id]: { ...s.lessons[id], notes } } })),
      setResourceStatus: (id: string, status: ResourceStatus | undefined) =>
        setState((s) => {
          const resources = { ...s.resources };
          if (status) resources[id] = status;
          else delete resources[id];
          return { ...s, resources };
        }),
      addResource: (r: Resource) => setState((s) => ({ ...s, customResources: [r, ...s.customResources] })),
      removeResource: (id: string) =>
        setState((s) => ({ ...s, customResources: s.customResources.filter((r) => r.id !== id) })),
      exportJson: () => JSON.stringify(state, null, 2),
      importJson: (json: string) => setState(migrate({ ...EMPTY, ...JSON.parse(json) })),
    }),
    [state],
  );
}

type ProgressApi = ReturnType<typeof useProgressState>;
const ProgressContext = createContext<ProgressApi | null>(null);

export function ProgressProvider({ children }: { children: ReactNode }) {
  const api = useProgressState();
  return <ProgressContext.Provider value={api}>{children}</ProgressContext.Provider>;
}

export function useProgress(): ProgressApi {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error('useProgress doit être utilisé dans <ProgressProvider>');
  return ctx;
}

export const STATUS_LABEL: Record<ConceptStatus, string> = {
  nouveau: tr('Nouveau', 'New'),
  'en-cours': tr('En cours', 'In progress'),
  'a-revoir': tr('À revoir', 'To review'),
  maitrise: tr('Maîtrisé', 'Mastered'),
};

export const RESOURCE_STATUS_LABEL: Record<ResourceStatus, string> = {
  'a-lire': tr('À lire', 'To read'),
  'en-cours': tr('En cours', 'In progress'),
  termine: tr('Terminé', 'Done'),
};
