interface Env {
  TURNSTILE_SECRET_KEY?: string;
  LEAD_WEBHOOK_URL?: string;
}

interface LeadPayload {
  name?: string;
  phone?: string;
  email?: string;
  config?: string;
  visitDate?: string;
  context?: string;
  turnstileToken?: string;
}

const JSON_HEADERS = {
  'Content-Type': 'application/json; charset=utf-8',
  'Cache-Control': 'no-store',
};

export const onRequest = async (context: { request: Request }) => {
  if (context.request.method !== 'POST') {
    return new Response(JSON.stringify({ ok: false, error: 'Method Not Allowed' }), {
      status: 405,
      headers: { ...JSON_HEADERS, Allow: 'POST' },
    });
  }
  return new Response(JSON.stringify({ ok: false, error: 'Method Not Allowed' }), {
    status: 405,
    headers: { ...JSON_HEADERS, Allow: 'POST' },
  });
};

export const onRequestPost = async (context: { request: Request; env: Env }) => {
  try {
    const body = (await context.request.json()) as LeadPayload;
    const name = (body.name ?? '').trim();
    const phone = (body.phone ?? '').trim();
    const email = (body.email ?? '').trim();
    const config = (body.config ?? '3 BHK Luxury').trim();
    const visitDate = (body.visitDate ?? '').trim();
    const inquiryContext = (body.context ?? 'Website Inquiry').trim();

    if (!name || name.length < 2) {
      return new Response(JSON.stringify({ ok: false, error: 'Please enter your full name.' }), {
        status: 400,
        headers: JSON_HEADERS,
      });
    }

    const digitsOnly = phone.replace(/\D/g, '');
    if (digitsOnly.length < 10 || digitsOnly.length > 15) {
      return new Response(
        JSON.stringify({ ok: false, error: 'Please enter a valid 10-digit mobile number.' }),
        { status: 400, headers: JSON_HEADERS }
      );
    }

    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return new Response(JSON.stringify({ ok: false, error: 'Please enter a valid email address.' }), {
        status: 400,
        headers: JSON_HEADERS,
      });
    }

    // Verify Cloudflare Turnstile if secret key is configured in Pages environment
    if (context.env.TURNSTILE_SECRET_KEY) {
      if (!body.turnstileToken) {
        return new Response(
          JSON.stringify({ ok: false, error: 'Verification challenge required.' }),
          { status: 400, headers: JSON_HEADERS }
        );
      }
      const verifyForm = new URLSearchParams();
      verifyForm.append('secret', context.env.TURNSTILE_SECRET_KEY);
      verifyForm.append('response', body.turnstileToken);
      const clientIp = context.request.headers.get('CF-Connecting-IP');
      if (clientIp) verifyForm.append('remoteip', clientIp);

      const turnstileRes = await fetch(
        'https://challenges.cloudflare.com/turnstile/v0/siteverify',
        { method: 'POST', body: verifyForm }
      );
      const turnstileJson = (await turnstileRes.json()) as { success?: boolean };
      if (!turnstileJson.success) {
        return new Response(
          JSON.stringify({ ok: false, error: 'Bot verification failed. Please retry.' }),
          { status: 403, headers: JSON_HEADERS }
        );
      }
    }

    const referenceId = `KR-${Date.now().toString(36).toUpperCase()}`;
    const leadRecord = {
      referenceId,
      project: 'Krisala Riverside, Wakad',
      name,
      phone,
      email: email || null,
      config,
      visitDate: visitDate || null,
      context: inquiryContext,
      submittedAt: new Date().toISOString(),
      country: context.request.headers.get('CF-IPCountry') ?? 'IN',
    };

    // 1. Forward lead directly to propsmartrealty@gmail.com via FormSubmit AJAX endpoint
    const emailDelivery = fetch('https://formsubmit.co/ajax/propsmartrealty@gmail.com', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        Origin: 'https://krisalariverside.in',
        Referer: 'https://krisalariverside.in/',
        'User-Agent': 'KrisalaRiverside-LeadRouter/1.0',
      },
      body: JSON.stringify({
        _subject: `New Krisala Riverside Wakad Enquiry [${referenceId}] — ${config}`,
        _template: 'table',
        _captcha: 'false',
        Reference_ID: referenceId,
        Project: 'Krisala Riverside, Wakad Central',
        Name: name,
        Phone: phone,
        Email: email || 'Not provided',
        Configuration: config,
        Preferred_Visit_Date: visitDate || 'Not specified',
        Source_Context: inquiryContext,
        Submitted_At: leadRecord.submittedAt,
      }),
    }).catch(() => null);

    // 2. Also forward to custom CRM / Zapier / Make webhook if configured
    const webhookDelivery = context.env.LEAD_WEBHOOK_URL
      ? fetch(context.env.LEAD_WEBHOOK_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(leadRecord),
        }).catch(() => null)
      : Promise.resolve(null);

    await Promise.all([emailDelivery, webhookDelivery]);

    return new Response(JSON.stringify({ ok: true, referenceId }), {
      status: 200,
      headers: JSON_HEADERS,
    });
  } catch {
    return new Response(JSON.stringify({ ok: false, error: 'Invalid request payload.' }), {
      status: 400,
      headers: JSON_HEADERS,
    });
  }
};
