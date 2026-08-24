# HN Real State Landing Page Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a single Next.js landing page for HN Real State — a bilingual (ES/EN) marketing site that showcases a land/house catalog and captures leads via WhatsApp and a contact form, for Hondurans living in the US.

**Architecture:** Next.js 14 App Router, TypeScript, Tailwind CSS. One route (`/`) composed of section components, each pulling copy from a small custom i18n context (no routing-based i18n library). Property data is a static typed array the owner edits directly. The contact form posts to a Next.js Route Handler that forwards the payload to an externally-configured webhook URL.

**Tech Stack:** Next.js ^14.2.5, React ^18.3.1, TypeScript ^5.5.4, Tailwind CSS ^3.4.7, `next/font/google` (Playfair Display + Inter). No database, no CMS, no automated test framework (see Global Constraints).

**Spec:** [docs/superpowers/specs/2026-08-24-landing-page-design.md](../specs/2026-08-24-landing-page-design.md)

## Global Constraints

- **No automated test framework.** The approved spec's Testing section explicitly calls for manual QA only ("no automated test framework needed for a marketing page"). This plan follows that decision: every task ends with a manual verification step (dev server check, `npm run build`, or `curl`) instead of an automated test-first cycle. Do not add Vitest/Jest/RTL.
- Colors: navy `#0B2545` (primary), gold `#D4AF37` (accent) — use exactly these hex values in `tailwind.config.ts`.
- Typography: Playfair Display for headings, Inter for body, both loaded via `next/font/google` — no other font sources.
- No external stock photo URLs anywhere. All property/hero imagery is a styled placeholder block until the owner adds real photos.
- Default locale is Spanish (`es`); language toggle switches an in-memory dictionary, no URL prefix routing.
- Contact form posts to `/api/contact`, which forwards to `process.env.WEBHOOK_URL`. That variable ships unset — the missing-config error path is expected and must return a clear JSON error, not a silent failure.
- No CMS, no database, no authentication, no analytics — out of scope per spec.
- Package manager: npm. No `src/` directory — `app/`, `components/`, `lib/`, `data/` all live at the project root, with `@/*` mapped to `./*`.

---

### Task 1: Project scaffolding

**Files:**
- Create: `package.json`
- Create: `tsconfig.json`
- Create: `next.config.js`
- Create: `postcss.config.js`
- Create: `tailwind.config.ts`
- Create: `.eslintrc.json`
- Create: `.env.local.example`
- Create: `app/globals.css`
- Create: `app/layout.tsx`
- Create: `app/page.tsx`

**Interfaces:**
- Produces: a working Next.js dev/build pipeline with Tailwind theme colors `navy` (`#0B2545`) and `gold` (`#D4AF37`) available as `bg-navy`, `text-gold`, etc. Later tasks rely on these exact class names.

- [ ] **Step 1: Create `package.json`**

```json
{
  "name": "hn-real-state",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint"
  },
  "dependencies": {
    "next": "^14.2.5",
    "react": "^18.3.1",
    "react-dom": "^18.3.1"
  },
  "devDependencies": {
    "typescript": "^5.5.4",
    "@types/node": "^20.14.2",
    "@types/react": "^18.3.3",
    "@types/react-dom": "^18.3.0",
    "tailwindcss": "^3.4.7",
    "postcss": "^8.4.40",
    "autoprefixer": "^10.4.19",
    "eslint": "^8.57.0",
    "eslint-config-next": "^14.2.5"
  }
}
```

- [ ] **Step 2: Run install**

Run: `npm install`
Expected: installs without errors, creates `package-lock.json` and `node_modules/`.

- [ ] **Step 3: Create `tsconfig.json`**

```json
{
  "compilerOptions": {
    "target": "ES2017",
    "lib": ["dom", "dom.iterable", "esnext"],
    "allowJs": false,
    "skipLibCheck": true,
    "strict": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "preserve",
    "incremental": true,
    "plugins": [{ "name": "next" }],
    "paths": { "@/*": ["./*"] }
  },
  "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"],
  "exclude": ["node_modules"]
}
```

- [ ] **Step 4: Create `next.config.js`**

```js
/** @type {import('next').NextConfig} */
const nextConfig = {};

module.exports = nextConfig;
```

- [ ] **Step 5: Create `postcss.config.js`**

```js
module.exports = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
};
```

- [ ] **Step 6: Create `tailwind.config.ts`**

```ts
import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: "#0B2545",
        gold: "#D4AF37",
      },
      fontFamily: {
        heading: ["var(--font-heading)", "serif"],
        sans: ["var(--font-body)", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
```

- [ ] **Step 7: Create `.eslintrc.json`**

```json
{
  "extends": "next/core-web-vitals"
}
```

- [ ] **Step 8: Create `.env.local.example`**

```
# URL that receives contact form submissions as a JSON POST request.
# Leave unset during local development to see the "not configured" error path.
WEBHOOK_URL=
```

- [ ] **Step 9: Create `app/globals.css`**

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

html {
  scroll-behavior: smooth;
}

body {
  @apply bg-white text-navy font-sans;
}
```

- [ ] **Step 10: Create `app/layout.tsx`**

```tsx
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "HN Real State",
  description: "Terrenos y casas en Honduras para hondureños en Estados Unidos.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
```

- [ ] **Step 11: Create `app/page.tsx`**

```tsx
export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center">
      <h1 className="text-3xl font-heading text-navy">HN Real State</h1>
    </main>
  );
}
```

- [ ] **Step 12: Verify dev server**

Run: `npm run dev`, open `http://localhost:3000`
Expected: page shows "HN Real State" centered on screen, no console errors.

- [ ] **Step 13: Verify production build**

Stop the dev server, then run: `npm run build`
Expected: build completes with no type or compile errors.

- [ ] **Step 14: Commit**

```bash
git add package.json package-lock.json tsconfig.json next.config.js postcss.config.js tailwind.config.ts .eslintrc.json .env.local.example app/
git commit -m "chore: scaffold Next.js project with Tailwind theme"
```

---

### Task 2: i18n context and WhatsApp helper

**Files:**
- Create: `lib/i18n/dictionaries.ts`
- Create: `lib/i18n/LanguageContext.tsx`
- Create: `lib/whatsapp.ts`
- Modify: `app/layout.tsx` (add fonts, wrap children in `LanguageProvider`)

**Interfaces:**
- Consumes: nothing from prior tasks.
- Produces: `dictionaries: Record<Locale, Dictionary>`, `type Locale = "es" | "en"`, `type Dictionary`; `LanguageProvider` (component), `useLanguage(): { locale: Locale; dictionary: Dictionary; setLocale: (l: Locale) => void; toggleLocale: () => void }`; `buildWhatsAppLink(message: string, phone?: string): string` and `WHATSAPP_PHONE: string` from `lib/whatsapp.ts`. All later components import these.

- [ ] **Step 1: Create `lib/i18n/dictionaries.ts`**

```ts
export const dictionaries = {
  es: {
    nav: {
      propiedades: "Propiedades",
      proceso: "Proceso",
      nosotros: "Nosotros",
      contacto: "Contacto",
    },
    hero: {
      headline: "Tu terreno o casa en Honduras, sin salir de Estados Unidos",
      subheadline:
        "Te acompañamos en cada paso para comprar de forma segura y 100% remota.",
      ctaPrimary: "Ver Propiedades",
      ctaWhatsapp: "Escríbenos por WhatsApp",
    },
    trustBar: {
      items: [
        {
          title: "Asesoría legal",
          text: "Contratos y trámites revisados por abogados en Honduras.",
        },
        {
          title: "Proceso 100% remoto",
          text: "Comprá desde Estados Unidos sin tener que viajar.",
        },
        {
          title: "Pagos seguros",
          text: "Métodos de pago verificados y transparentes.",
        },
        {
          title: "Años de experiencia",
          text: "Ayudando a hondureños en el exterior a invertir en casa.",
        },
      ],
    },
    properties: {
      title: "Propiedades disponibles",
      filters: { all: "Todos", terreno: "Terrenos", casa: "Casas" },
      placeholderImage: "Foto disponible pronto",
    },
    howItWorks: {
      title: "Cómo funciona",
      steps: [
        {
          title: "Contanos qué buscás",
          text: "Nos escribís por WhatsApp o el formulario con lo que necesitás.",
        },
        {
          title: "Tour virtual y documentos",
          text: "Te mostramos la propiedad por video llamada y enviamos toda la documentación.",
        },
        {
          title: "Asesoría legal y pago",
          text: "Revisamos el contrato juntos y coordinamos el pago de forma segura.",
        },
        {
          title: "Cierre",
          text: "Firmamos y la propiedad queda a tu nombre, sin que tengas que viajar.",
        },
      ],
    },
    testimonials: {
      title: "Lo que dicen nuestros clientes",
      items: [
        {
          name: "Marta R.",
          location: "Houston, TX",
          quote: "Compré el terreno de mi mamá sin salir de USA. Todo el proceso fue clarísimo.",
        },
        {
          name: "José L.",
          location: "Miami, FL",
          quote: "Me ayudaron con toda la parte legal, algo que a distancia me daba miedo hacer solo.",
        },
        {
          name: "Karla M.",
          location: "Los Angeles, CA",
          quote: "El tour por video llamada me dio la confianza que necesitaba para comprar.",
        },
      ],
    },
    contact: {
      title: "Hablemos de tu próxima propiedad",
      subtitle: "Dejanos tus datos y te contactamos en menos de 24 horas.",
      fields: {
        name: "Nombre completo",
        phone: "Teléfono / WhatsApp",
        email: "Correo electrónico",
        interest: "Me interesa",
        message: "Mensaje",
      },
      interestOptions: { terreno: "Terreno", casa: "Casa", unsure: "Aún no estoy seguro" },
      submit: "Enviar mensaje",
      submitting: "Enviando...",
      success: "¡Gracias! Te contactaremos pronto.",
      error: "No pudimos enviar tu mensaje. Intentá de nuevo o escribinos por WhatsApp.",
      errors: { required: "Este campo es obligatorio", email: "Ingresá un correo válido" },
    },
    footer: {
      rights: "Todos los derechos reservados.",
      contactTitle: "Contacto",
    },
    languageToggle: { label: "EN" },
  },
  en: {
    nav: {
      propiedades: "Properties",
      proceso: "Process",
      nosotros: "About",
      contacto: "Contact",
    },
    hero: {
      headline: "Your land or home in Honduras, without leaving the US",
      subheadline: "We guide you through every step to buy safely, 100% remotely.",
      ctaPrimary: "View Properties",
      ctaWhatsapp: "Message us on WhatsApp",
    },
    trustBar: {
      items: [
        {
          title: "Legal guidance",
          text: "Contracts and paperwork reviewed by attorneys in Honduras.",
        },
        {
          title: "100% remote process",
          text: "Buy from the US without having to travel.",
        },
        {
          title: "Secure payments",
          text: "Verified, transparent payment methods.",
        },
        {
          title: "Years of experience",
          text: "Helping Hondurans abroad invest back home.",
        },
      ],
    },
    properties: {
      title: "Available properties",
      filters: { all: "All", terreno: "Land", casa: "Houses" },
      placeholderImage: "Photo coming soon",
    },
    howItWorks: {
      title: "How it works",
      steps: [
        {
          title: "Tell us what you're looking for",
          text: "Message us on WhatsApp or fill out the form with what you need.",
        },
        {
          title: "Virtual tour and documents",
          text: "We show you the property over video call and send all the documentation.",
        },
        {
          title: "Legal review and payment",
          text: "We go over the contract together and coordinate secure payment.",
        },
        {
          title: "Closing",
          text: "We sign and the property is in your name, no travel required.",
        },
      ],
    },
    testimonials: {
      title: "What our clients say",
      items: [
        {
          name: "Marta R.",
          location: "Houston, TX",
          quote: "I bought my mom's land without leaving the US. The whole process was crystal clear.",
        },
        {
          name: "Jose L.",
          location: "Miami, FL",
          quote: "They helped with all the legal side, which scared me to handle alone from afar.",
        },
        {
          name: "Karla M.",
          location: "Los Angeles, CA",
          quote: "The video call tour gave me the confidence I needed to buy.",
        },
      ],
    },
    contact: {
      title: "Let's talk about your next property",
      subtitle: "Leave your info and we'll reach out within 24 hours.",
      fields: {
        name: "Full name",
        phone: "Phone / WhatsApp",
        email: "Email",
        interest: "I'm interested in",
        message: "Message",
      },
      interestOptions: { terreno: "Land", casa: "House", unsure: "Not sure yet" },
      submit: "Send message",
      submitting: "Sending...",
      success: "Thanks! We'll be in touch soon.",
      error: "We couldn't send your message. Try again or message us on WhatsApp.",
      errors: { required: "This field is required", email: "Enter a valid email" },
    },
    footer: {
      rights: "All rights reserved.",
      contactTitle: "Contact",
    },
    languageToggle: { label: "ES" },
  },
} as const;

export type Locale = keyof typeof dictionaries;
export type Dictionary = (typeof dictionaries)["es"];
```

- [ ] **Step 2: Create `lib/i18n/LanguageContext.tsx`**

```tsx
"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { dictionaries, type Locale, type Dictionary } from "@/lib/i18n/dictionaries";

type LanguageContextValue = {
  locale: Locale;
  dictionary: Dictionary;
  setLocale: (locale: Locale) => void;
  toggleLocale: () => void;
};

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

const STORAGE_KEY = "hn-real-state-locale";

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("es");

  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === "es" || stored === "en") {
      setLocaleState(stored);
    }
  }, []);

  const setLocale = (next: Locale) => {
    setLocaleState(next);
    window.localStorage.setItem(STORAGE_KEY, next);
  };

  const toggleLocale = () => {
    setLocale(locale === "es" ? "en" : "es");
  };

  return (
    <LanguageContext.Provider value={{ locale, dictionary: dictionaries[locale], setLocale, toggleLocale }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return ctx;
}
```

- [ ] **Step 3: Create `lib/whatsapp.ts`**

```ts
export const WHATSAPP_PHONE = "50499999999";

export function buildWhatsAppLink(message: string, phone: string = WHATSAPP_PHONE): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${phone}?text=${encoded}`;
}
```

- [ ] **Step 4: Modify `app/layout.tsx`** — add Google fonts and wrap children in `LanguageProvider`

```tsx
import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import { LanguageProvider } from "@/lib/i18n/LanguageContext";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "HN Real State",
  description: "Terrenos y casas en Honduras para hondureños en Estados Unidos.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className={`${playfair.variable} ${inter.variable} font-sans bg-white text-navy`}>
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
```

- [ ] **Step 5: Type-check**

Run: `npx tsc --noEmit`
Expected: no errors.

- [ ] **Step 6: Verify dev server still runs**

Run: `npm run dev`, open `http://localhost:3000`
Expected: same placeholder heading renders, no console errors (confirms `LanguageProvider` mounts without throwing).

- [ ] **Step 7: Commit**

```bash
git add lib/ app/layout.tsx
git commit -m "feat: add i18n context and WhatsApp link helper"
```

---

### Task 3: Header

**Files:**
- Create: `components/Header.tsx`
- Modify: `app/page.tsx` (render `<Header />`)

**Interfaces:**
- Consumes: `useLanguage()` and `buildWhatsAppLink()` from Task 2.
- Produces: `Header()` component, rendered fixed at the top of every page.

- [ ] **Step 1: Create `components/Header.tsx`**

```tsx
"use client";

import { useLanguage } from "@/lib/i18n/LanguageContext";
import { buildWhatsAppLink } from "@/lib/whatsapp";

const NAV_LINKS = [
  { key: "propiedades", href: "#propiedades" },
  { key: "proceso", href: "#proceso" },
  { key: "nosotros", href: "#nosotros" },
  { key: "contacto", href: "#contacto" },
] as const;

export function Header() {
  const { dictionary, locale, toggleLocale } = useLanguage();
  const whatsappHref = buildWhatsAppLink(
    locale === "es" ? "Hola, me interesa una propiedad en Honduras" : "Hi, I'm interested in a property in Honduras"
  );

  return (
    <header className="sticky top-0 z-40 flex items-center justify-between bg-navy px-6 py-4 text-white">
      <span className="font-heading text-lg tracking-wide text-gold">HN Real State</span>
      <nav className="hidden gap-6 text-sm md:flex">
        {NAV_LINKS.map((link) => (
          <a key={link.key} href={link.href} className="hover:text-gold">
            {dictionary.nav[link.key]}
          </a>
        ))}
      </nav>
      <div className="flex items-center gap-4">
        <button
          type="button"
          onClick={toggleLocale}
          className="rounded border border-gold px-2 py-1 text-xs font-semibold text-gold"
          aria-label="Toggle language"
        >
          {dictionary.languageToggle.label}
        </button>
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded bg-gold px-3 py-1 text-xs font-semibold text-navy"
        >
          WhatsApp
        </a>
      </div>
    </header>
  );
}
```

- [ ] **Step 2: Modify `app/page.tsx`**

```tsx
import { Header } from "@/components/Header";

export default function Home() {
  return (
    <main>
      <Header />
    </main>
  );
}
```

- [ ] **Step 3: Verify in browser**

Run: `npm run dev`, open `http://localhost:3000`
Expected: navy header with gold "HN Real State" wordmark, nav links visible at desktop width, a language toggle button showing "EN". Click it — nav labels switch to English and the button now shows "ES". Click the WhatsApp button and confirm (via browser devtools → inspect element) the `href` is `https://wa.me/50499999999?text=...` with the message URL-encoded.

- [ ] **Step 4: Commit**

```bash
git add components/Header.tsx app/page.tsx
git commit -m "feat: add site header with nav, language toggle, WhatsApp CTA"
```

---

### Task 4: Hero

**Files:**
- Create: `components/Hero.tsx`
- Modify: `app/page.tsx` (render `<Hero />` after `<Header />`)

**Interfaces:**
- Consumes: `useLanguage()`, `buildWhatsAppLink()` from Task 2.
- Produces: `Hero()` component.

- [ ] **Step 1: Create `components/Hero.tsx`**

```tsx
"use client";

import { useLanguage } from "@/lib/i18n/LanguageContext";
import { buildWhatsAppLink } from "@/lib/whatsapp";

export function Hero() {
  const { dictionary, locale } = useLanguage();
  const whatsappHref = buildWhatsAppLink(
    locale === "es" ? "Hola, quiero información sobre propiedades" : "Hi, I'd like information about properties"
  );

  return (
    <section className="relative flex min-h-[70vh] items-center justify-center bg-[#13315C] text-center text-white">
      <div className="absolute inset-0 bg-navy/60" aria-hidden />
      <div className="relative z-10 mx-auto max-w-2xl px-6 py-24">
        <h1 className="font-heading text-4xl leading-tight md:text-5xl">{dictionary.hero.headline}</h1>
        <p className="mt-4 text-lg text-white/90">{dictionary.hero.subheadline}</p>
        <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
          <a
            href="#propiedades"
            className="rounded bg-gold px-6 py-3 font-semibold text-navy transition hover:opacity-90"
          >
            {dictionary.hero.ctaPrimary}
          </a>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded border border-white px-6 py-3 font-semibold text-white transition hover:bg-white hover:text-navy"
          >
            {dictionary.hero.ctaWhatsapp}
          </a>
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Modify `app/page.tsx`**

```tsx
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";

export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
    </main>
  );
}
```

- [ ] **Step 3: Verify in browser**

Run: `npm run dev`
Expected: full-bleed navy hero section below the header, headline + subheadline centered, two CTA buttons ("Ver Propiedades" gold, WhatsApp outlined white). The "Ver Propiedades" link currently has no matching anchor yet (added in Task 7) — that's expected at this point.

- [ ] **Step 4: Commit**

```bash
git add components/Hero.tsx app/page.tsx
git commit -m "feat: add hero section"
```

---

### Task 5: TrustBar (doubles as the "Nosotros" nav anchor)

**Files:**
- Create: `components/TrustBar.tsx`
- Modify: `app/page.tsx` (render `<TrustBar />` after `<Hero />`)

**Interfaces:**
- Consumes: `useLanguage()` from Task 2.
- Produces: `TrustBar()` component with `id="nosotros"` — this is the section the header's "Nosotros" nav link scrolls to (the spec's section list has no separate About section; the trust/value-props block is the closest fit and serves that role).

- [ ] **Step 1: Create `components/TrustBar.tsx`**

```tsx
"use client";

import { useLanguage } from "@/lib/i18n/LanguageContext";

export function TrustBar() {
  const { dictionary } = useLanguage();

  return (
    <section id="nosotros" className="bg-white px-6 py-16">
      <div className="mx-auto grid max-w-5xl gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {dictionary.trustBar.items.map((item) => (
          <div key={item.title} className="text-center">
            <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-gold text-navy">
              ✓
            </div>
            <h3 className="font-heading text-lg text-navy">{item.title}</h3>
            <p className="mt-2 text-sm text-navy/70">{item.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Modify `app/page.tsx`**

```tsx
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { TrustBar } from "@/components/TrustBar";

export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
      <TrustBar />
    </main>
  );
}
```

- [ ] **Step 3: Verify in browser**

Run: `npm run dev`
Expected: 4 value-prop columns (gold checkmark, title, text) below the hero. Toggling language in the header updates this section's text too.

- [ ] **Step 4: Commit**

```bash
git add components/TrustBar.tsx app/page.tsx
git commit -m "feat: add trust bar section"
```

---

### Task 6: Property data and filter logic

**Files:**
- Create: `data/properties.ts`
- Create: `lib/filterProperties.ts`

**Interfaces:**
- Produces: `type PropertyType = "terreno" | "casa"`, `type Property`, `properties: Property[]` from `data/properties.ts`; `type PropertyFilter = "todos" | PropertyType` and `filterProperties(properties: Property[], filter: PropertyFilter): Property[]` from `lib/filterProperties.ts`. Task 7 consumes both.

- [ ] **Step 1: Create `data/properties.ts`**

```ts
export type PropertyType = "terreno" | "casa";

export type Property = {
  id: string;
  tipo: PropertyType;
  titulo: string;
  ubicacion: string;
  precio: string;
  area: string;
  descripcion: string;
  imagen?: string;
};

export const properties: Property[] = [
  {
    id: "p1",
    tipo: "terreno",
    titulo: "Terreno con vista al valle",
    ubicacion: "Comayagua, Honduras",
    precio: "$18,000",
    area: "800 m²",
    descripcion: "Terreno plano, ideal para construir, acceso a calle pavimentada.",
  },
  {
    id: "p2",
    tipo: "casa",
    titulo: "Casa de 3 habitaciones",
    ubicacion: "Tegucigalpa, Honduras",
    precio: "$85,000",
    area: "3 hab / 2 baños",
    descripcion: "Casa moderna en residencial cerrado con seguridad 24/7.",
  },
  {
    id: "p3",
    tipo: "terreno",
    titulo: "Terreno frente a carretera",
    ubicacion: "La Ceiba, Honduras",
    precio: "$25,000",
    area: "1,200 m²",
    descripcion: "Excelente para uso comercial o residencial, cerca de la playa.",
  },
  {
    id: "p4",
    tipo: "casa",
    titulo: "Casa familiar con patio",
    ubicacion: "San Pedro Sula, Honduras",
    precio: "$120,000",
    area: "4 hab / 3 baños",
    descripcion: "Amplia casa familiar con patio grande y garaje para 2 carros.",
  },
  {
    id: "p5",
    tipo: "terreno",
    titulo: "Terreno rural con río",
    ubicacion: "Danlí, Honduras",
    precio: "$12,000",
    area: "5,000 m²",
    descripcion: "Terreno rural ideal para finca o retiro, con acceso a río.",
  },
  {
    id: "p6",
    tipo: "casa",
    titulo: "Casa nueva de un nivel",
    ubicacion: "Choluteca, Honduras",
    precio: "$65,000",
    area: "2 hab / 2 baños",
    descripcion: "Construcción nueva, lista para habitar, en zona residencial tranquila.",
  },
];
```

- [ ] **Step 2: Create `lib/filterProperties.ts`**

```ts
import type { Property, PropertyType } from "@/data/properties";

export type PropertyFilter = "todos" | PropertyType;

export function filterProperties(properties: Property[], filter: PropertyFilter): Property[] {
  if (filter === "todos") {
    return properties;
  }
  return properties.filter((property) => property.tipo === filter);
}
```

- [ ] **Step 3: Type-check**

Run: `npx tsc --noEmit`
Expected: no errors.

- [ ] **Step 4: Review the data**

Open `data/properties.ts` and confirm: 6 entries, unique `id`s, at least one `"terreno"` and one `"casa"`, every field non-empty.

- [ ] **Step 5: Commit**

```bash
git add data/ lib/filterProperties.ts
git commit -m "feat: add property catalog data and filter logic"
```

---

### Task 7: PropertyCard and PropertyGrid (`#propiedades`)

**Files:**
- Create: `components/PropertyCard.tsx`
- Create: `components/PropertyGrid.tsx`
- Modify: `app/page.tsx` (render `<PropertyGrid />` after `<TrustBar />`)

**Interfaces:**
- Consumes: `Property` type and `properties` from Task 6's `data/properties.ts`; `filterProperties`, `PropertyFilter` from Task 6's `lib/filterProperties.ts`; `useLanguage()` from Task 2.
- Produces: `PropertyCard({ property }: { property: Property })`, `PropertyGrid()` with `id="propiedades"` — the header's "Propiedades" nav link and the hero's primary CTA both point here.

- [ ] **Step 1: Create `components/PropertyCard.tsx`**

```tsx
"use client";

import type { Property } from "@/data/properties";
import { useLanguage } from "@/lib/i18n/LanguageContext";

export function PropertyCard({ property }: { property: Property }) {
  const { dictionary } = useLanguage();
  const badgeLabel =
    property.tipo === "terreno" ? dictionary.properties.filters.terreno : dictionary.properties.filters.casa;

  return (
    <article className="overflow-hidden rounded-lg border border-navy/10 bg-white shadow-sm">
      <div className="flex h-40 items-center justify-center bg-navy/10 text-sm text-navy/50">
        {dictionary.properties.placeholderImage}
      </div>
      <div className="p-4">
        <span className="inline-block rounded bg-gold/20 px-2 py-1 text-xs font-semibold text-navy">
          {badgeLabel}
        </span>
        <h3 className="mt-2 font-heading text-lg text-navy">{property.titulo}</h3>
        <p className="text-sm text-navy/70">{property.ubicacion}</p>
        <p className="mt-2 text-sm text-navy/70">{property.area}</p>
        <p className="mt-2 text-lg font-semibold text-navy">{property.precio}</p>
      </div>
    </article>
  );
}
```

- [ ] **Step 2: Create `components/PropertyGrid.tsx`**

```tsx
"use client";

import { useState } from "react";
import { properties } from "@/data/properties";
import { filterProperties, type PropertyFilter } from "@/lib/filterProperties";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { PropertyCard } from "@/components/PropertyCard";

const FILTERS: PropertyFilter[] = ["todos", "terreno", "casa"];

export function PropertyGrid() {
  const { dictionary } = useLanguage();
  const [filter, setFilter] = useState<PropertyFilter>("todos");
  const visibleProperties = filterProperties(properties, filter);

  const filterLabel = (f: PropertyFilter) =>
    f === "todos" ? dictionary.properties.filters.all : dictionary.properties.filters[f];

  return (
    <section id="propiedades" className="bg-navy/5 px-6 py-16">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-center font-heading text-3xl text-navy">{dictionary.properties.title}</h2>
        <div className="mt-6 flex justify-center gap-3">
          {FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                filter === f ? "bg-navy text-white" : "border border-navy/20 bg-white text-navy"
              }`}
            >
              {filterLabel(f)}
            </button>
          ))}
        </div>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visibleProperties.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 3: Modify `app/page.tsx`**

```tsx
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { TrustBar } from "@/components/TrustBar";
import { PropertyGrid } from "@/components/PropertyGrid";

export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
      <TrustBar />
      <PropertyGrid />
    </main>
  );
}
```

- [ ] **Step 4: Verify in browser**

Run: `npm run dev`
Expected: 6 property cards under "Todos". Click "Terrenos" — only the 3 `terreno` cards remain. Click "Casas" — only the 3 `casa` cards remain. Click "Todos" — all 6 return. Confirm the hero's "Ver Propiedades" button now scrolls here.

- [ ] **Step 5: Commit**

```bash
git add components/PropertyCard.tsx components/PropertyGrid.tsx app/page.tsx
git commit -m "feat: add property catalog grid with type filters"
```

---

### Task 8: HowItWorks (`#proceso`)

**Files:**
- Create: `components/HowItWorks.tsx`
- Modify: `app/page.tsx` (render `<HowItWorks />` after `<PropertyGrid />`)

**Interfaces:**
- Consumes: `useLanguage()` from Task 2.
- Produces: `HowItWorks()` with `id="proceso"` — the header's "Proceso" nav link points here.

- [ ] **Step 1: Create `components/HowItWorks.tsx`**

```tsx
"use client";

import { useLanguage } from "@/lib/i18n/LanguageContext";

export function HowItWorks() {
  const { dictionary } = useLanguage();

  return (
    <section id="proceso" className="bg-white px-6 py-16">
      <div className="mx-auto max-w-4xl">
        <h2 className="text-center font-heading text-3xl text-navy">{dictionary.howItWorks.title}</h2>
        <ol className="mt-10 grid gap-8 sm:grid-cols-2">
          {dictionary.howItWorks.steps.map((step, index) => (
            <li key={step.title} className="flex gap-4">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gold font-semibold text-navy">
                {index + 1}
              </span>
              <div>
                <h3 className="font-heading text-lg text-navy">{step.title}</h3>
                <p className="mt-1 text-sm text-navy/70">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Modify `app/page.tsx`**

```tsx
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { TrustBar } from "@/components/TrustBar";
import { PropertyGrid } from "@/components/PropertyGrid";
import { HowItWorks } from "@/components/HowItWorks";

export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
      <TrustBar />
      <PropertyGrid />
      <HowItWorks />
    </main>
  );
}
```

- [ ] **Step 3: Verify in browser**

Run: `npm run dev`
Expected: 4 numbered steps (1-4) in a two-column grid on desktop. Header's "Proceso" nav link now scrolls here.

- [ ] **Step 4: Commit**

```bash
git add components/HowItWorks.tsx app/page.tsx
git commit -m "feat: add how-it-works process steps"
```

---

### Task 9: Testimonials

**Files:**
- Create: `components/Testimonials.tsx`
- Modify: `app/page.tsx` (render `<Testimonials />` after `<HowItWorks />`)

**Interfaces:**
- Consumes: `useLanguage()` from Task 2.
- Produces: `Testimonials()` component.

- [ ] **Step 1: Create `components/Testimonials.tsx`**

```tsx
"use client";

import { useLanguage } from "@/lib/i18n/LanguageContext";

export function Testimonials() {
  const { dictionary } = useLanguage();

  return (
    <section className="bg-navy/5 px-6 py-16">
      <div className="mx-auto max-w-5xl">
        <h2 className="text-center font-heading text-3xl text-navy">{dictionary.testimonials.title}</h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {dictionary.testimonials.items.map((item) => (
            <blockquote key={item.name} className="rounded-lg bg-white p-6 shadow-sm">
              <p className="text-sm italic text-navy/80">&ldquo;{item.quote}&rdquo;</p>
              <footer className="mt-4 text-sm font-semibold text-navy">
                {item.name} — <span className="font-normal text-navy/60">{item.location}</span>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Modify `app/page.tsx`**

```tsx
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { TrustBar } from "@/components/TrustBar";
import { PropertyGrid } from "@/components/PropertyGrid";
import { HowItWorks } from "@/components/HowItWorks";
import { Testimonials } from "@/components/Testimonials";

export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
      <TrustBar />
      <PropertyGrid />
      <HowItWorks />
      <Testimonials />
    </main>
  );
}
```

- [ ] **Step 3: Verify in browser**

Run: `npm run dev`
Expected: 3 testimonial cards with quote, name, and US location. Text switches with the language toggle.

- [ ] **Step 4: Commit**

```bash
git add components/Testimonials.tsx app/page.tsx
git commit -m "feat: add testimonials section"
```

---

### Task 10: Contact form and `/api/contact` webhook route (`#contacto`)

**Files:**
- Create: `lib/validateContactForm.ts`
- Create: `components/ContactForm.tsx`
- Create: `app/api/contact/route.ts`
- Modify: `app/page.tsx` (render `<ContactForm />` after `<Testimonials />`)

**Interfaces:**
- Consumes: `useLanguage()` from Task 2.
- Produces: `type ContactFormData`, `type ContactFormErrors`, `validateContactForm(data: ContactFormData): ContactFormErrors` from `lib/validateContactForm.ts`; `ContactForm()` with `id="contacto"`; `POST(request: Request): Promise<NextResponse>` route handler at `/api/contact` that reads `process.env.WEBHOOK_URL`.

- [ ] **Step 1: Create `lib/validateContactForm.ts`**

```ts
export type ContactFormData = {
  name: string;
  phone: string;
  email: string;
  interest: "terreno" | "casa" | "unsure";
  message: string;
};

export type ContactFormErrors = Partial<Record<keyof ContactFormData, "required" | "invalid">>;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateContactForm(data: ContactFormData): ContactFormErrors {
  const errors: ContactFormErrors = {};

  if (!data.name.trim()) errors.name = "required";
  if (!data.phone.trim()) errors.phone = "required";
  if (!data.message.trim()) errors.message = "required";

  if (!data.email.trim()) {
    errors.email = "required";
  } else if (!EMAIL_REGEX.test(data.email)) {
    errors.email = "invalid";
  }

  return errors;
}
```

- [ ] **Step 2: Create `app/api/contact/route.ts`**

```ts
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = await request.json();

  const webhookUrl = process.env.WEBHOOK_URL;
  if (!webhookUrl) {
    return NextResponse.json(
      { error: "WEBHOOK_URL no está configurado. Agrega la variable de entorno para recibir leads." },
      { status: 500 }
    );
  }

  try {
    const response = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    if (!response.ok) {
      return NextResponse.json({ error: "El webhook respondió con un error." }, { status: 502 });
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "No se pudo contactar el webhook." }, { status: 502 });
  }
}
```

- [ ] **Step 3: Create `components/ContactForm.tsx`**

```tsx
"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { validateContactForm, type ContactFormData, type ContactFormErrors } from "@/lib/validateContactForm";

const initialData: ContactFormData = {
  name: "",
  phone: "",
  email: "",
  interest: "unsure",
  message: "",
};

type Status = "idle" | "submitting" | "success" | "error";

export function ContactForm() {
  const { dictionary } = useLanguage();
  const [data, setData] = useState<ContactFormData>(initialData);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [status, setStatus] = useState<Status>("idle");

  const handleChange =
    (field: keyof ContactFormData) =>
    (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      setData((prev) => ({ ...prev, [field]: e.target.value }));
    };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validateContactForm(data);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setStatus("submitting");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!response.ok) {
        setStatus("error");
        return;
      }
      setStatus("success");
      setData(initialData);
    } catch {
      setStatus("error");
    }
  };

  const errorText = (field: keyof ContactFormData) => {
    const code = errors[field];
    if (!code) return null;
    return code === "invalid" ? dictionary.contact.errors.email : dictionary.contact.errors.required;
  };

  return (
    <section id="contacto" className="bg-white px-6 py-16">
      <div className="mx-auto max-w-xl">
        <h2 className="text-center font-heading text-3xl text-navy">{dictionary.contact.title}</h2>
        <p className="mt-2 text-center text-sm text-navy/70">{dictionary.contact.subtitle}</p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-4" noValidate>
          <div>
            <label className="text-sm font-semibold text-navy">{dictionary.contact.fields.name}</label>
            <input
              type="text"
              value={data.name}
              onChange={handleChange("name")}
              className="mt-1 w-full rounded border border-navy/20 px-3 py-2"
            />
            {errorText("name") && <p className="mt-1 text-xs text-red-600">{errorText("name")}</p>}
          </div>

          <div>
            <label className="text-sm font-semibold text-navy">{dictionary.contact.fields.phone}</label>
            <input
              type="tel"
              value={data.phone}
              onChange={handleChange("phone")}
              className="mt-1 w-full rounded border border-navy/20 px-3 py-2"
            />
            {errorText("phone") && <p className="mt-1 text-xs text-red-600">{errorText("phone")}</p>}
          </div>

          <div>
            <label className="text-sm font-semibold text-navy">{dictionary.contact.fields.email}</label>
            <input
              type="email"
              value={data.email}
              onChange={handleChange("email")}
              className="mt-1 w-full rounded border border-navy/20 px-3 py-2"
            />
            {errorText("email") && <p className="mt-1 text-xs text-red-600">{errorText("email")}</p>}
          </div>

          <div>
            <label className="text-sm font-semibold text-navy">{dictionary.contact.fields.interest}</label>
            <select
              value={data.interest}
              onChange={handleChange("interest")}
              className="mt-1 w-full rounded border border-navy/20 px-3 py-2"
            >
              <option value="terreno">{dictionary.contact.interestOptions.terreno}</option>
              <option value="casa">{dictionary.contact.interestOptions.casa}</option>
              <option value="unsure">{dictionary.contact.interestOptions.unsure}</option>
            </select>
          </div>

          <div>
            <label className="text-sm font-semibold text-navy">{dictionary.contact.fields.message}</label>
            <textarea
              value={data.message}
              onChange={handleChange("message")}
              rows={4}
              className="mt-1 w-full rounded border border-navy/20 px-3 py-2"
            />
            {errorText("message") && <p className="mt-1 text-xs text-red-600">{errorText("message")}</p>}
          </div>

          <button
            type="submit"
            disabled={status === "submitting"}
            className="w-full rounded bg-gold px-6 py-3 font-semibold text-navy transition hover:opacity-90 disabled:opacity-60"
          >
            {status === "submitting" ? dictionary.contact.submitting : dictionary.contact.submit}
          </button>

          {status === "success" && (
            <p className="text-center text-sm text-green-700">{dictionary.contact.success}</p>
          )}
          {status === "error" && <p className="text-center text-sm text-red-600">{dictionary.contact.error}</p>}
        </form>
      </div>
    </section>
  );
}
```

- [ ] **Step 4: Modify `app/page.tsx`**

```tsx
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { TrustBar } from "@/components/TrustBar";
import { PropertyGrid } from "@/components/PropertyGrid";
import { HowItWorks } from "@/components/HowItWorks";
import { Testimonials } from "@/components/Testimonials";
import { ContactForm } from "@/components/ContactForm";

export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
      <TrustBar />
      <PropertyGrid />
      <HowItWorks />
      <Testimonials />
      <ContactForm />
    </main>
  );
}
```

- [ ] **Step 5: Verify validation in browser**

Run: `npm run dev`, scroll to the contact form
Expected: clicking submit on an empty form shows "Este campo es obligatorio" under name/phone/email/message. Typing an invalid email (e.g. `abc`) and submitting shows "Ingresá un correo válido" under email.

- [ ] **Step 6: Verify the missing-webhook error path**

Fill all fields with valid data and submit.
Expected: since `WEBHOOK_URL` is unset, the form shows the red error message ("No pudimos enviar tu mensaje...").

- [ ] **Step 7: Verify the route handler directly**

With the dev server running, run:

```bash
curl -s -X POST http://localhost:3000/api/contact -H "Content-Type: application/json" -d "{}"
```

Expected: JSON response with an `error` key and HTTP 500 (visible via `curl -i` if you want the status line).

- [ ] **Step 8: Commit**

```bash
git add lib/validateContactForm.ts components/ContactForm.tsx app/api/contact/route.ts app/page.tsx
git commit -m "feat: add contact form with validation and webhook-forwarding API route"
```

---

### Task 11: Footer and floating WhatsApp button

**Files:**
- Create: `components/Footer.tsx`
- Create: `components/WhatsAppButton.tsx`
- Modify: `app/page.tsx` (render `<Footer />` after `<ContactForm />`)
- Modify: `app/layout.tsx` (render `<WhatsAppButton />` inside `LanguageProvider`, after `children`)

**Interfaces:**
- Consumes: `useLanguage()`, `buildWhatsAppLink()` from Task 2.
- Produces: `Footer()`, `WhatsAppButton()` — the latter renders fixed/floating on every page regardless of scroll position.

- [ ] **Step 1: Create `components/Footer.tsx`**

```tsx
"use client";

import { useLanguage } from "@/lib/i18n/LanguageContext";
import { buildWhatsAppLink } from "@/lib/whatsapp";

const CONTACT_PHONE_DISPLAY = "+504 9999-9999";
const CONTACT_EMAIL = "contacto@hnrealstate.com";

export function Footer() {
  const { dictionary, locale } = useLanguage();
  const whatsappHref = buildWhatsAppLink(locale === "es" ? "Hola, tengo una pregunta" : "Hi, I have a question");
  const year = new Date().getFullYear();

  return (
    <footer className="bg-navy px-6 py-10 text-sm text-white/80">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-4 text-center">
        <span className="font-heading text-lg text-gold">HN Real State</span>
        <div>
          <p className="font-semibold text-white">{dictionary.footer.contactTitle}</p>
          <p>{CONTACT_PHONE_DISPLAY}</p>
          <p>{CONTACT_EMAIL}</p>
          <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="text-gold underline">
            WhatsApp
          </a>
        </div>
        <p className="text-xs text-white/50">
          © {year} HN Real State. {dictionary.footer.rights}
        </p>
      </div>
    </footer>
  );
}
```

- [ ] **Step 2: Create `components/WhatsAppButton.tsx`**

```tsx
"use client";

import { useLanguage } from "@/lib/i18n/LanguageContext";
import { buildWhatsAppLink } from "@/lib/whatsapp";

export function WhatsAppButton() {
  const { locale } = useLanguage();
  const href = buildWhatsAppLink(
    locale === "es" ? "Hola, me interesa una propiedad en Honduras" : "Hi, I'm interested in a property in Honduras"
  );

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-gold text-2xl shadow-lg transition hover:opacity-90"
    >
      💬
    </a>
  );
}
```

- [ ] **Step 3: Modify `app/page.tsx`**

```tsx
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { TrustBar } from "@/components/TrustBar";
import { PropertyGrid } from "@/components/PropertyGrid";
import { HowItWorks } from "@/components/HowItWorks";
import { Testimonials } from "@/components/Testimonials";
import { ContactForm } from "@/components/ContactForm";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
      <TrustBar />
      <PropertyGrid />
      <HowItWorks />
      <Testimonials />
      <ContactForm />
      <Footer />
    </main>
  );
}
```

- [ ] **Step 4: Modify `app/layout.tsx`** — add the floating button

```tsx
import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import { LanguageProvider } from "@/lib/i18n/LanguageContext";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "HN Real State",
  description: "Terrenos y casas en Honduras para hondureños en Estados Unidos.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className={`${playfair.variable} ${inter.variable} font-sans bg-white text-navy`}>
        <LanguageProvider>
          {children}
          <WhatsAppButton />
        </LanguageProvider>
      </body>
    </html>
  );
}
```

- [ ] **Step 5: Verify in browser**

Run: `npm run dev`
Expected: footer with contact placeholders and the current year at the bottom of the page. A gold circular WhatsApp button stays fixed in the bottom-right corner at every scroll position. Clicking it opens `wa.me` with the correct prefilled text.

- [ ] **Step 6: Commit**

```bash
git add components/Footer.tsx components/WhatsAppButton.tsx app/page.tsx app/layout.tsx
git commit -m "feat: add footer and floating WhatsApp button"
```

---

### Task 12: Final polish, README, and full QA pass

**Files:**
- Create: `README.md`
- Modify: none (verification only — `app/page.tsx` should already match the final composition from Task 11)

**Interfaces:**
- Consumes: the full component tree from Tasks 1–11.

- [ ] **Step 1: Create `README.md`**

```md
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
```

- [ ] **Step 2: Confirm final `app/page.tsx` composition**

Open `app/page.tsx` and confirm it matches exactly:

```tsx
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { TrustBar } from "@/components/TrustBar";
import { PropertyGrid } from "@/components/PropertyGrid";
import { HowItWorks } from "@/components/HowItWorks";
import { Testimonials } from "@/components/Testimonials";
import { ContactForm } from "@/components/ContactForm";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
      <TrustBar />
      <PropertyGrid />
      <HowItWorks />
      <Testimonials />
      <ContactForm />
      <Footer />
    </main>
  );
}
```

If it doesn't match (e.g. an import was missed in an earlier task), fix it now.

- [ ] **Step 3: Full manual QA pass**

Run: `npm run dev` and, with the browser devtools device toolbar, check both a mobile width (~375px) and desktop width for every section. Confirm:
- Header nav links `#propiedades`, `#proceso`, `#nosotros`, `#contacto` each scroll to the correct section.
- Language toggle switches every visible string (header, hero, trust bar, properties, process, testimonials, contact form, footer) and the choice persists after a page reload (check `localStorage` in devtools Application tab).
- Property filter tabs work as in Task 7.
- Contact form validation and the missing-webhook error path work as in Task 10.
- Every WhatsApp button (header, hero, footer, floating) opens `wa.me` with correctly encoded text.

- [ ] **Step 4: Production build**

Run: `npm run build`
Expected: completes with no type or compile errors.

- [ ] **Step 5: Commit**

```bash
git add README.md
git commit -m "docs: add README with setup, content editing, and QA instructions"
```
