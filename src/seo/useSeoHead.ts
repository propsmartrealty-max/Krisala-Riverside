import { useEffect } from 'react';

interface SeoHeadOptions {
  title: string;
  description: string;
}

/**
 * Synchronizes document title and meta description with active interactive views
 * while preserving the canonical URL and base structured data graph.
 */
export function useSeoHead({ title, description }: SeoHeadOptions) {
  useEffect(() => {
    document.title = title;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', description);
    }

    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) {
      ogTitle.setAttribute('content', title);
    }

    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) {
      ogDesc.setAttribute('content', description);
    }
  }, [title, description]);
}
