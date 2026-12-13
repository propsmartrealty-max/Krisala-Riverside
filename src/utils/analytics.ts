declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
    gtag?: (...args: unknown[]) => void;
    turnstile?: {
      render: (
        container: HTMLElement,
        options: {
          sitekey: string;
          callback: (token: string) => void;
          'expired-callback'?: () => void;
          theme?: 'light' | 'dark';
        }
      ) => string;
      reset: (widgetId?: string) => void;
    };
  }
}

let analyticsInitialized = false;

/**
 * Loads GA4 or GTM dynamically when VITE_GA_MEASUREMENT_ID or VITE_GTM_ID is configured.
 */
export function initAnalytics() {
  if (typeof window === 'undefined' || analyticsInitialized) return;
  analyticsInitialized = true;

  const gaId = import.meta.env.VITE_GA_MEASUREMENT_ID as string | undefined;
  const gtmId = import.meta.env.VITE_GTM_ID as string | undefined;

  if (gtmId) {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
    const s = document.createElement('script');
    s.async = true;
    s.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(gtmId)}`;
    document.head.appendChild(s);
    return;
  }

  if (gaId) {
    window.dataLayer = window.dataLayer || [];
    window.gtag = (...args: unknown[]) => {
      window.dataLayer?.push(args as unknown as Record<string, unknown>);
    };
    window.gtag('js', new Date());
    window.gtag('config', gaId);

    const s = document.createElement('script');
    s.async = true;
    s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`;
    document.head.appendChild(s);
  }
}

export function trackEvent(eventName: string, params: Record<string, unknown> = {}) {
  if (typeof window === 'undefined') return;

  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: eventName,
    project: 'Krisala Riverside, Wakad Central',
    ...params,
  });

  if (typeof window.gtag === 'function') {
    window.gtag('event', eventName, params);
  }
}

export async function submitLeadToApi(payload: {
  name: string;
  phone: string;
  email?: string;
  config: string;
  visitDate?: string;
  context: string;
  turnstileToken?: string;
}): Promise<{ ok: boolean; referenceId?: string; error?: string }> {
  try {
    const res = await fetch('/api/lead', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    if (res.status === 404 && window.location.hostname === 'localhost') {
      return { ok: true, referenceId: `KR-LOCAL-${Date.now().toString(36).toUpperCase()}` };
    }

    const data = (await res.json()) as { ok: boolean; referenceId?: string; error?: string };
    if (!res.ok || !data.ok) {
      return { ok: false, error: data.error || 'Unable to submit request. Please try again.' };
    }
    return data;
  } catch {
    return { ok: false, error: 'Network error. Please call +91 20 6789 4400 directly.' };
  }
}
