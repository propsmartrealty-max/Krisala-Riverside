declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
    gtag?: (...args: unknown[]) => void;
  }
}

export function trackEvent(eventName: string, params: Record<string, unknown> = {}) {
  if (typeof window === 'undefined') return;

  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: eventName,
    project: 'Krisala Riverside, Wakad',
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
}): Promise<{ ok: boolean; referenceId?: string; error?: string }> {
  try {
    const res = await fetch('/api/lead', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    // If running in local Vite dev server without Pages Functions, gracefully simulate local confirmation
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
