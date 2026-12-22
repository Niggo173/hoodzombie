export type Locale = 'de' | 'en';
export type Localized<T> = Record<Locale, T>;
export type ContentStatus = 'documented' | 'development' | 'planned';
export interface Section { heading: string; paragraphs: string[]; list?: string[] }
export interface WikiArticle {
  id: string; category: string; status: ContentStatus;
  title: Localized<string>; summary: Localized<string>;
  keywords: string[]; sections: Localized<Section[]>; related: string[];
}
export interface Feature {
  id: string; status: ContentStatus; title: Localized<string>;
  summary: Localized<string>; detail: Localized<string>;
  wikiId: string; art: 'nightfall' | 'outbreak';
}
export interface FAQ { id: string; category: string; question: Localized<string>; answer: Localized<string> }
export interface NewsArticle {
  id: string; date: string; category: 'development' | 'launcher' | 'website';
  title: Localized<string>; summary: Localized<string>; sections: Localized<Section[]>;
  art: 'nightfall' | 'outbreak';
}
export interface Release {
  id: string; product: 'gameplay' | 'launcher' | 'website'; version: string;
  date?: string; status: Localized<string>;
  added: Localized<string[]>; changed: Localized<string[]>;
  fixed: Localized<string[]>; known: Localized<string[]>;
}
