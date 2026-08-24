# HN Real State — Landing Page Design

**Date:** 2026-08-24
**Status:** Approved

## Purpose

A single landing page for "HN Real State," a real estate business selling land and houses in Honduras to Honduran expatriates living in the United States. Goals: showcase a property catalog (land and houses) and capture leads (WhatsApp + contact form) from a diaspora audience making a large, remote investment decision.

## Audience & Tone

Hondurans living in the US, often buying property remotely for family or retirement. The design must read as trustworthy and established (navy + gold, "Confianza Profesional" direction) while remaining approachable on mobile, since most traffic is expected from phones (WhatsApp-driven).

## Stack

- Next.js 14 (App Router), TypeScript, Tailwind CSS
- Single route (`/`), long-scroll one-pager with anchored sections
- No CMS, no database — property data lives in a static TypeScript file the owner edits directly
- Deployed as a standard Next.js app (hosting target TBD by user, e.g. Vercel)

## Internationalization

Spanish/English toggle via a lightweight custom solution: a React Context (`LanguageProvider`) holding the current locale (`es` default, `en`), and per-section dictionary objects (plain TS objects, not a routing-based i18n library). No URL prefix change (`/en`, `/es`) — avoids App Router i18n routing complexity that isn't needed for a single page. Toggle button lives in the header and persists selection in `localStorage`.

## Visual Design

- Colors: navy `#0B2545` (primary/dark), gold `#D4AF37` (accent/CTA), plus neutral grays for body text and backgrounds.
- Typography: display serif for headings (e.g. Playfair Display) + clean sans for body (e.g. Inter), loaded via `next/font/google`.
- Hero: full-bleed placeholder photo with a dark navy gradient overlay, centered headline/subheadline/CTA (approved direction: Hero option B from visual brainstorming).
- Images: no external stock photo URLs. All property/hero images are placeholder blocks (styled `div`s with a label like "foto disponible pronto") sized and cropped correctly, so swapping in real photos later is a drop-in change (replace `<Image>` src / placeholder component).

## Page Sections

1. **Header** — logo/wordmark "HN Real State", nav links (Propiedades, Proceso, Nosotros, Contacto) scrolling to anchors, ES/EN toggle, WhatsApp button.
2. **Hero** — full-bleed placeholder image, navy overlay, headline + subheadline + primary CTA ("Ver Propiedades") + secondary WhatsApp CTA.
3. **Trust bar** — 3–4 value props with icon + short text (e.g. asesoría legal, proceso 100% remoto, pagos seguros, años de experiencia). Placeholder copy, owner-editable.
4. **Property catalog** — responsive grid of property cards (placeholder image, title, location, price, type badge Terreno/Casa, area). Client-side filter tabs: Todos / Terrenos / Casas. Data sourced from `data/properties.ts`.
5. **Cómo funciona** — 4-step numbered process explaining how someone in the US buys remotely (inquiry → virtual tour/docs → legal/payment → closing).
6. **Testimonials** — 2–3 placeholder testimonial cards (name, location in US, quote).
7. **Contact** — form (nombre, teléfono/WhatsApp, email, interés [terreno/casa/no seguro], mensaje) plus a persistent floating WhatsApp button visible across the page.
8. **Footer** — contact info placeholders, social links placeholders, copyright.

## Data Model

`data/properties.ts` exports a typed array:

```ts
type Property = {
  id: string;
  tipo: "terreno" | "casa";
  titulo: string;
  ubicacion: string;
  precio: string; // formatted string, e.g. "$45,000"
  area: string; // e.g. "1,200 m²" or "3 hab / 2 baños"
  descripcion: string;
  imagen?: string; // optional path; falls back to placeholder block if absent
};
```

Seeded with 4–6 placeholder properties (mixed terreno/casa) so the catalog and filters are demonstrable before real data is added.

## Contact Form → Webhook

- Client form posts to `POST /api/contact` (Next.js Route Handler).
- The route handler reads `process.env.WEBHOOK_URL` and forwards the form payload as JSON via `fetch`.
- `WEBHOOK_URL` is not yet known — it ships unset. `.env.local.example` documents the variable. If unset at request time, the route handler responds with a clear error message (not a silent failure) so it's obvious during testing that configuration is pending.
- WhatsApp buttons (header, hero, floating, footer) link directly to `https://wa.me/<number>?text=<prefilled>` — no backend involved; the phone number is a placeholder constant to be swapped in later.

## Error Handling

- Contact form: client-side validation (required fields, email format) before submit; on fetch failure or missing webhook config, show an inline error message rather than a blank failure.
- No other error-prone surfaces — static content and client-side filtering only.

## Testing / Verification

Manual QA (no automated test framework needed for a marketing page):
- `npm run build` completes without errors
- Responsive check at mobile and desktop widths for every section
- Language toggle switches all visible copy and persists on reload
- Property filter tabs correctly show/hide Terreno/Casa cards
- Contact form validates required fields and shows a clear success/error state
- All WhatsApp links open `wa.me` with the correct prefilled text

## Out of Scope (YAGNI)

- CMS or database-backed property management
- User accounts / authentication
- Multi-page routing beyond the single landing page
- Automated email delivery (Resend etc.) — replaced by the webhook approach per user decision
- Analytics/tracking integration (not requested)
