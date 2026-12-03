import { useEffect, useState } from 'react';
import { contentUrl, type ContentFolder, type RenderedContent } from './types';

export default function useContent(folder: ContentFolder, slug: string, enabled = true) {
  const url = enabled ? contentUrl(folder, slug) : null;
  const [result, setResult] = useState<{ url: string; content: RenderedContent | null }>();
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (!url) return;
    const controller = new AbortController();
    fetch(url, { signal: controller.signal })
      .then((response) => {
        if (!response.ok || !response.headers.get('content-type')?.includes('application/json')) {
          throw new Error('Content unavailable');
        }
        return response.json() as Promise<RenderedContent>;
      })
      .then((content) => {
        if (!controller.signal.aborted) setResult({ url, content });
      })
      .catch(() => {
        if (!controller.signal.aborted) setResult({ url, content: null });
      });
    return () => controller.abort();
  }, [url, attempt]);

  return {
    content: result?.url === url ? result.content : undefined,
    retry() {
      setResult(undefined);
      setAttempt((count) => count + 1);
    },
  };
}
