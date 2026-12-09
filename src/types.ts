export interface ColorOption {
  name: string;
  hex: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string[];
}

export type PolicyKey = 'kvkk' | 'terms' | 'cookies';

export type PolicyBlock = { heading?: string; paragraphs?: string[]; list?: string[] };

export interface Policy {
  title: string;
  /** Son güncelleme tarihi, ISO (YYYY-MM-DD) */
  updated: string;
  blocks: PolicyBlock[];
}

/** Site yalnızca zorunlu yerel depolama kullanır; bilgilendirme bandının görüldüğü an saklanır. */
export type CookieNotice = { acknowledgedAt: string };
