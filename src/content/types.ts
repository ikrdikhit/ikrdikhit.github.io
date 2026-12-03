export type ContentFolder = 'blogs' | 'projects';

export interface Heading {
  id: string;
  text: string;
  level: number;
}

export interface RenderedContent {
  html: string;
  headings: Heading[];
  minutes: number;
  hasMath: boolean;
  hasDiagrams: boolean;
}

export function contentUrl(folder: ContentFolder, slug: string) {
  return `/_content/${folder}/${encodeURIComponent(slug)}.json`;
}
