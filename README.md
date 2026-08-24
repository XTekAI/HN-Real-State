# HN Real State — Landing Page

Landing page for HN Real State, a real estate business selling land and houses
in Honduras to Honduran expatriates living in the United States.

## Setup

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Configuring the contact form (webhook)

The contact form posts to `/api/contact`, which forwards submissions as JSON
to whatever URL you set in `WEBHOOK_URL`. Copy `.env.local.example` to
`.env.local` and fill it in:

```
WEBHOOK_URL=https://your-webhook-endpoint.example.com
```

Until `WEBHOOK_URL` is set, the form will show a friendly error on submit —
that's expected, not a bug.

## Editing content

- **Properties:** edit the array in `data/properties.ts`. Each entry is a
  plain object (`tipo`, `titulo`, `ubicacion`, `precio`, `area`,
  `descripcion`, optional `imagen`).
- **WhatsApp number:** update `WHATSAPP_PHONE` in `lib/whatsapp.ts`.
- **Footer contact info:** update `CONTACT_PHONE_DISPLAY` and
  `CONTACT_EMAIL` in `components/Footer.tsx`.
- **Copy / translations:** edit `lib/i18n/dictionaries.ts` (both the `es`
  and `en` objects — keep their keys in sync).

## Adding real photos

Property cards and the hero currently render placeholder blocks. To add a
real photo, replace the placeholder `<div>` in `components/PropertyCard.tsx`
(or `components/Hero.tsx`) with a Next.js `<Image>` pointing at a file in
`public/` or a configured remote source, keeping the same layout classes.

## Testing

This project uses manual QA instead of an automated test suite (a deliberate
choice for a marketing page — see
`docs/superpowers/specs/2026-08-24-landing-page-design.md`). Before shipping
changes, run through:

- `npm run build` completes without errors
- Responsive check at mobile and desktop widths for every section
- Language toggle switches all copy and persists on reload
- Property filter tabs correctly show/hide Terreno/Casa cards
- Contact form validates required fields and shows success/error state
- All WhatsApp links open `wa.me` with the correct prefilled text
- Nav anchor links (`#propiedades`, `#proceso`, `#nosotros`, `#contacto`)
  scroll to the right section
