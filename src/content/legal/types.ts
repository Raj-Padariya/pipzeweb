// A plain string is a paragraph; the object forms are sub-headings, lists, term/definition rows and callouts.
export type LegalBlock =
  | string
  | { h: string }
  | { list: string[]; ordered?: boolean }
  | { terms: [term: string, text: string][] }
  | { note: string; title?: string };

export type LegalSection = { id: string; heading: string; blocks: LegalBlock[] };

export type LegalDoc = {
  slug: string;
  title: string;
  summary: string;
  lastUpdated?: string;
  // True when only part of the live document could be captured; the page then links to the live original.
  partial?: boolean;
  intro?: LegalBlock[];
  sections: LegalSection[];
};
