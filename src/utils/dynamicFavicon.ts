/**
 * Dynamically updates the browser favicon between the official Krisala emblem
 * when active and the luxury octagonal crest when the tab is backgrounded.
 */
export function initDynamicFavicon() {
  if (typeof document === 'undefined') return;

  const setFavicon = (href: string, type: string) => {
    let link = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
    if (!link) {
      link = document.createElement('link');
      link.rel = 'icon';
      document.head.appendChild(link);
    }
    link.type = type;
    link.href = href;
  };

  const onVisibilityChange = () => {
    if (document.hidden) {
      setFavicon('/favicon.svg', 'image/svg+xml');
    } else {
      setFavicon('/krisala-favicon.png', 'image/png');
    }
  };

  document.addEventListener('visibilitychange', onVisibilityChange);
}
