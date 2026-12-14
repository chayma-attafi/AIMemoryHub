export type Level = 'Beginner' | 'Intermediate' | 'Advanced';

export interface ConceptRef {
  slug: string;
  title: string;
  /** Définition en une phrase, affichée dans le graphe et le chapitre. */
  def: string;
}

export interface Module {
  id: string;
  num: string;
  name: string;
  tagline: string;
  concepts: ConceptRef[];
}

export interface InterviewQuestion {
  q: string;
  a: string;
  /** Niveau de la question (Intermédiaire si absent). */
  level?: Level;
}

export interface Kind {
  name: string;
  /** Un emoji pour mémoriser. */
  icon?: string;
  /** Ce que c'est et quand l'utiliser, en une ou deux phrases. */
  what: string;
  example?: string;
  /** Débutant si absent. */
  level?: Level;
}

/** Une fiche concept complète. Les concepts listés dans un module sans fiche affichent « fiche à rédiger ». */
export interface Concept {
  slug: string;
  title: string;
  module: string;
  level: Level;
  tldr: string;
  intuition: string;
  technical: string;
  formula?: string;
  code?: { label: string; source: string };
  /** Les types ou techniques du concept, affichés en cartes et filtrés selon le niveau. */
  kinds?: { title: string; items: Kind[] };
  pitfalls: string[];
  questions: InterviewQuestion[];
  prerequisites: string[];
  next: string[];
  resources: string[];
}

export type ResourceSource =
  | 'Hugging Face'
  | 'Kaggle'
  | 'GitHub'
  | 'Anthropic'
  | 'DeepLearning.AI'
  | 'Google'
  | 'Université'
  | 'YouTube'
  | 'Blog'
  | 'Paper'
  | 'Autre';

export type ResourceType = 'Cours' | 'Article' | 'Paper' | 'Vidéo' | 'Repo' | 'Docs' | 'Livre' | 'Outil';

export interface Resource {
  id: string;
  title: string;
  source: ResourceSource;
  type: ResourceType;
  url: string;
  modules: string[];
  level: Level;
  description: string;
  custom?: boolean;
}

export interface CertLesson {
  id: string;
  num: string;
  title: string;
  url: string;
}

export interface CertDomain {
  num: string;
  title: string;
  weight: number;
  url: string;
  lessons: CertLesson[];
}

export interface Certification {
  id: string;
  code: string;
  name: string;
  audience: string;
  landingUrl: string;
  facts: { label: string; value: string }[];
  domains: CertDomain[];
}
