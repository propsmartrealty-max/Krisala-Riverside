# Domain, DNS & Hosting Hardening Blueprint — `krisalariverside.in`

This repository is pre-hardened at the application and edge-header level (`public/_headers`, `public/_redirects`, `public/.well-known/security.txt`, `wrangler.jsonc`, `vercel.json`). Below is the complete DNS, SSL/TLS, Email Security, and Edge WAF checklist for `krisalariverside.in`.

---

## 1. DNS & Registrar Hardening (`krisalariverside.in`)

- **Registrar Lock**: Enable **Transfer Lock (ClientTransferProhibited)** and 2FA at your `.in` domain registrar.
- **DNSSEC**: Enable **DNSSEC** at Cloudflare (or your DNS provider) and publish the `DS` record at your `.in` registrar to prevent DNS cache poisoning.
- **CAA Records (Certificate Authority Authorization)**: Restrict certificate issuance strictly to authorized CAs:
  ```dns
  krisalariverside.in.  IN CAA 0 issue "letsencrypt.org"
  krisalariverside.in.  IN CAA 0 issue "pki.goog"
  krisalariverside.in.  IN CAA 0 issue "digicert.com"
  krisalariverside.in.  IN CAA 0 iodef "mailto:concierge@krisalariverside.in"
  ```
- **Canonical Apex Redirect**: Proxy both `@` (`krisalariverside.in`) and `www` (`www.krisalariverside.in`) through Cloudflare, and enforce a `301` redirect from `www.krisalariverside.in/*` → `https://krisalariverside.in/$1`.

---

## 2. Email Authentication & Anti-Spoofing (SPF, DKIM, DMARC)

Protect `krisalariverside.in` from phishing and brand impersonation:
- **SPF**:
  ```dns
  krisalariverside.in.  IN TXT "v=spf1 include:_spf.google.com -all"
  ```
  *(Adjust `include:` if using Microsoft 365 or Cloudflare Email Routing.)*
- **DKIM**: Enable 2048-bit DKIM signing in your mail provider and publish the selector TXT record.
- **DMARC** (Start with `p=quarantine`, then move to `p=reject` once verified):
  ```dns
  _dmarc.krisalariverside.in.  IN TXT "v=DMARC1; p=reject; sp=reject; adkim=s; aspf=s; rua=mailto:concierge@krisalariverside.in"
  ```

---

## 3. SSL/TLS & Edge Transport Hardening (Cloudflare)

- **SSL/TLS Encryption Mode**: Set to **Full (Strict)** (never Flexible).
- **Minimum TLS Version**: **TLS 1.2** (enable **TLS 1.3** + 0-RTT).
- **Always Use HTTPS**: **ON** + **Automatic HTTPS Rewrites**: **ON**.
- **HSTS**: Configured via `public/_headers` (`max-age=63072000; includeSubDomains; preload`). Once live over HTTPS, submit `krisalariverside.in` to [hstspreload.org](https://hstspreload.org/).

---

## 4. Edge WAF, Bot Protection & Rate Limiting

- **WAF Managed Rules**: Enable Cloudflare Managed Ruleset + OWASP Core Ruleset.
- **Bot Fight Mode**: Enable Bot Fight Mode (or Super Bot Fight Mode) while allowing verified search crawlers (`Googlebot`, `Bingbot`).
- **Lead Form / API Rate Limiting**: If connecting a backend webhook or CRM endpoint (`/api/*`), add a rate-limit rule (e.g., max 10 `POST` requests/minute per IP) and Cloudflare Turnstile on form submission.

---

## 5. Deployment Commands

### Option A: Cloudflare Workers (Static Assets via `wrangler.jsonc`)
```bash
npm run build
npx wrangler deploy
```

### Option B: Cloudflare Pages
- Connect GitHub repo `https://github.com/propsmartrealty-max/Krisala-Riverside.git`
- Build command: `npm run build`
- Output directory: `dist`
- Custom domain: `krisalariverside.in` (auto-applies `public/_headers` and `public/_redirects`)

### Option C: Vercel
- Connect GitHub repo `https://github.com/propsmartrealty-max/Krisala-Riverside.git`
- `vercel.json` automatically applies security headers, immutable asset caching, `www` → apex 301 redirect, and SPA rewrites.
