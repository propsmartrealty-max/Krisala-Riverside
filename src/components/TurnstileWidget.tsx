import { useEffect, useRef } from 'react';

interface TurnstileWidgetProps {
  theme?: 'light' | 'dark';
  onToken: (token: string) => void;
}

/**
 * Renders Cloudflare Turnstile when VITE_TURNSTILE_SITE_KEY is configured.
 */
export function TurnstileWidget({ theme = 'light', onToken }: TurnstileWidgetProps) {
  const siteKey = import.meta.env.VITE_TURNSTILE_SITE_KEY as string | undefined;
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!siteKey || !containerRef.current) return;

    const renderWidget = () => {
      if (window.turnstile && containerRef.current) {
        containerRef.current.innerHTML = '';
        window.turnstile.render(containerRef.current, {
          sitekey: siteKey,
          theme,
          callback: (token) => onToken(token),
          'expired-callback': () => onToken(''),
        });
      }
    };

    if (window.turnstile) {
      renderWidget();
      return;
    }

    const existing = document.querySelector('script[src*="challenges.cloudflare.com/turnstile"]');
    if (!existing) {
      const s = document.createElement('script');
      s.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
      s.async = true;
      s.defer = true;
      s.onload = renderWidget;
      document.head.appendChild(s);
    } else {
      existing.addEventListener('load', renderWidget);
    }
  }, [siteKey, theme, onToken]);

  if (!siteKey) return null;
  return <div ref={containerRef} className="pt-1" />;
}
