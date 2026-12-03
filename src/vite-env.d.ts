/// <reference types="vite/client" />

declare module 'virtual:portfolio-markdown-features' {
  export const loadMath: (() => Promise<unknown>) | undefined;
  export const loadDiagrams: (() => Promise<typeof import('./content/diagrams')>) | undefined;
}
