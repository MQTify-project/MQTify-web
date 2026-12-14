# MQTify Web — Official Showcase & Dynamic Telemetry CMS Platform

MQTify Web is the high-performance marketing website, conversion engine, and dynamic field case-study platform for **MQTify**, a mobile-first, real-time IoT monitoring and control system built for field engineers, system integrators, agritech operators, and industrial hardware makers.

The application combines an editorial technical aesthetic with a high-contrast industrial dark mode, complete with dynamic internationalization (English & Indonesian), real-time interactive telemetry simulations, a public case-study catalog, and an RLS-enforced administrative CMS.

---

## 🚀 Key Features

### 1. Public Marketing & Conversion Showcase
* **Dual-Language i18n Engine:** Instant in-memory switching between **English (EN)** and **Bahasa Indonesia (ID)** without page reloads or route flickering.
* **Dual-Theme Token Architecture:** 
  * **Cobalt Editorial Tech (Light):** High-clarity editorial publication palette using cobalt (`#1D4ED8`), deep navy (`#0F172A`), sky blue (`#38BDF8`), and soft slate neutrals (`#475569`).
  * **Refined Emerald & Obsidian (Dark):** High-contrast industrial terminal palette featuring emerald accents (`#10B981` / `#34D399`) over non-tinted obsidian and graphite surfaces (`#0D1117`, `#161B22`).
* **Progress-Interpolated Floating Header:** Responsive top navigation that morphs into an elevated, centered floating pill header driven by `requestAnimationFrame` on scroll, complete with micro-interactions, shimmer beam sweeps, and ambient button glows.
* **Interactive Architecture & Live Topology:** Animated SVG packet flows illustrating the 3-layer OT-to-Cloud topology, coupled with a 3-stage interactive telemetry pipeline (**Ingest**, **Alert**, and **Action**) featuring live telemetry heartbeat glows and slide-to-confirm mechanics.
* **Mobile Viewport Optimization:** Touch-optimized, horizontal peeking carousels across use cases, scenarios, and pricing tiers with synchronized pill tabs and dynamic floating section indicators (`01 · Overview` $\to$ `02 · Architecture`).
* **Bidirectional Scroll-Reveal Engine:** Smooth entry and exit animations powered by an IntersectionObserver that reacts to both downward and upward scrolling without layout thrashing.
* **Zero-Friction Technical Inquiry:** Pre-formatted, locale-aware WhatsApp call-to-action routing for custom hardware and pilot trial discussions.

### 2. Administrative CMS & Solutions Catalog
* **Dynamic Solutions Showcase (`/solutions`):** Database-backed case-study catalog with instant category filtering, skeleton loaders, and dedicated slug-based detail readers (`/solutions/:slug`).
* **Markdown Reader with Sanitization:** Deep-dive case studies rendered with `@tailwindcss/typography`, parsing technical tables, telemetry code snippets, and inline schematics sanitized via `DOMPurify` and `marked`.
* **Adaptive Split Editor (`/admin/solutions/:id/edit`):**
  * **Desktop:** Horizontal split layout with content writing on the left and sticky metadata management on the right.
  * **Mobile:** Fluid single-column stacked layout.
* **Markdown Assist Toolbar:** Non-technical editor shortcuts to insert headers, bold text, links, bullet lists, JSON code blocks, and comparison tables without losing cursor positioning or viewport scroll state.
* **Data Loss Prevention Guards:** 
  * In-app route guards (`onBeforeRouteLeave`) checking form dirty state against a baseline JSON snapshot.
  * Browser-level unload warnings (`beforeunload`) to prevent accidental tab closing or page refresh.
* **Integrated Media Storage:** Direct client-side image uploads to Supabase Storage (`solution-assets`) with validation for file size ($\le 5\text{ MB}$) and MIME types (`image/jpeg`, `image/png`, `image/webp`).

---

## 🔒 Security Architecture

* **PostgreSQL Row Level Security (RLS):**
  * Public anonymous visitors have read-only (`SELECT`) access restricted strictly to rows with `status = 'published'`.
  * Create, Update, and Delete operations require an authenticated session explicitly matching authorized administrator email addresses inside JWT claims (`auth.jwt() ->> 'email'`).
* **Client-Side Login Throttling:** 
  * Prevents brute-force credential stuffing with a 5-attempt threshold and a persistent 10-minute lockout timer accompanied by a live countdown.
* **Strict Content Security Policy (CSP):** Configured in `vercel.json` with strict whitelisting for Supabase API endpoints, WebSockets (`wss://`), YouTube frames, and Google Fonts.
* **Server-Side Storage Bucket Rules:** Enforced file size limits and MIME validation directly on the storage engine to prevent arbitrary file execution or stored XSS.

---

## 🛠️ Technology Stack

| Layer | Technology | Purpose |
| :--- | :--- | :--- |
| **Framework** | [Vue 3](https://vuejs.org/) (`^3.5.46`) | Reactive component architecture using `<script setup>` and Composition API. |
| **Routing** | [Vue Router](https://router.vuejs.org/) (`^4.5.0`) | Client-side routing with lazy-loaded admin chunks and authentication guards. |
| **Backend & Auth** | [Supabase](https://supabase.com/) (`^2.120.0`) | PostgreSQL database, Auth session management, Storage, and RLS policies. |
| **Markdown Engine** | [marked](https://marked.js.org/) + [DOMPurify](https://github.com/cure53/DOMPurify) | Markdown-to-HTML compilation with XSS sanitization. |
| **Bundler & Dev Server** | [Vite 8](https://vite.dev/) | Instant Hot Module Replacement (HMR) and Rollup chunk compilation. |
| **Styling** | [Tailwind CSS v3](https://tailwindcss.com/) + PostCSS | Utility-first CSS using native RGB CSS variables and `@tailwindcss/typography`. |
| **Typography** | Spartan & Inter via Google Fonts | Editorial display headline tracking paired with legibility-optimized body copy. |
| **Icons** | Google Material Symbols Outlined | Micro-scaled vector iconography. |
| **Deployment** | Vercel CI/CD | Preview branches, HTTPS termination, and atomic zero-downtime releases. |

---

## 📂 Project Structure

```text
mqtify-web/
├── src/
│   ├── assets/                 # Ambient backdrops and brand assets
│   ├── components/             # Self-contained Vue UI sections
│   │   ├── AppHeader.vue       # Morphing floating pill header with ScrollSpy & controls
│   │   ├── HeroSection.vue     # Value proposition, CTAs & 16:9 video container
│   │   ├── ArchitectureSection.vue # 3-layer topology & interactive telemetry pipeline
│   │   ├── FeaturesSection.vue # Core technical advantages & Cloud vs. Local comparison
│   │   ├── SolutionsSection.vue # Landing page field solutions highlight
│   │   ├── PricingSection.vue  # Reactive 5-tier pricing grid with billing toggle
│   │   ├── ConsultationSection.vue # Technical discussion card with pre-filled WhatsApp link
│   │   ├── LandingSectionNav.vue   # Floating desktop section rail & mobile indicator
│   │   └── AppFooter.vue       # Footer navigation, branding & dynamic copyright
│   ├── composables/            # Shared reactive state logic
│   │   ├── useAuth.js          # Supabase session lifecycle & credential authentication
│   │   ├── useLocale.js        # Dynamic locale switcher & dictionary resolver
│   │   ├── usePlanSelection.js # Global plan selection and consultation scroll router
│   │   ├── useScrollReveal.js  # Bidirectional intersection observer for animations
│   │   └── useTheme.js         # Theme manager persisting preference to localStorage
│   ├── lib/
│   │   └── supabase.js         # Initialized Supabase client with graceful fallbacks
│   ├── locales/                # Locale dictionaries (en.js, id.js)
│   ├── pages/                  # Top-level views
│   │   ├── admin/
│   │   │   ├── AdminLoginPage.vue          # Protected CMS login with brute-force lockout
│   │   │   ├── AdminSolutionsPage.vue      # Solutions table & publication manager
│   │   │   └── AdminSolutionEditorPage.vue # Responsive split editor with Markdown Assist
│   │   ├── AboutPage.vue
│   │   ├── HomePage.vue
│   │   ├── PricingPage.vue
│   │   ├── ProductPage.vue
│   │   ├── SolutionDetailPage.vue          # Slug-based reader with author bylines
│   │   └── SolutionsPage.vue               # Filterable public case-study grid
│   ├── router/
│   │   └── index.js            # Route definitions, scroll behaviors & auth guards
│   ├── styles/
│   │   └── main.css            # Tailwind directives, CSS variables & keyframe animations
│   ├── App.vue                 # Root layout shell
│   └── main.js                 # Application entry point
├── .env.example                # Example environment variables
├── index.html                  # HTML entry point with font preconnects
├── package.json                # Dependencies and build scripts
├── tailwind.config.js          # Custom theme extensions and typography plugin
├── vercel.json                 # Routing rewrites and CSP security headers
└── vite.config.js              # Vite configuration with allowed hosts
```

---

## ⚡ Getting Started

### Prerequisites
* **Node.js:** `v18.0.0` or higher (LTS recommended)
* **Package Manager:** `npm` or `pnpm`
* **Supabase Project:** Active instance with Database and Storage enabled

### Environment Configuration

Create a local `.env` file based on `.env.example`:
```bash
cp .env.example .env
```

Set the required environment variables:
```env
VITE_WHATSAPP_PHONE=6281234567890
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-supabase-anon-key
```

### Installation & Development

1. Install project dependencies:
   ```bash
   npm install
   ```

2. Start the local Vite development server:
   ```bash
   npm run dev
   ```
   The application will boot at `http://localhost:5173/` (accessible over LAN via `0.0.0.0`).

---

## 🗄️ Database & Storage Setup (Supabase)

Execute the following SQL in your Supabase SQL Editor to initialize the schema, RLS policies, and storage bucket configuration:

```sql
-- 1. Create Solutions Table
create table if not exists public.solutions (
  id uuid default gen_random_uuid() primary key,
  slug text unique not null,
  category text not null default 'General',
  status text not null default 'draft',
  sort_order int default 0,
  author text default 'MQTify Team',
  published_at date default current_date,
  cover_image_url text,
  title_en text not null,
  summary_en text not null,
  content_en text,
  title_id text not null,
  summary_id text not null,
  content_id text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 2. Enable Row Level Security
alter table public.solutions enable row level security;

-- 3. Public Read Policy (Published Solutions Only)
create policy "Allow public read-only access to published solutions"
  on public.solutions for select
  using (status = 'published');

-- 4. Authorized Admin Policy (Replace with your admin email)
create policy "Allow full access to authorized admins only"
  on public.solutions for all
  to authenticated
  using (auth.jwt() ->> 'email' in ('admin@mqtify.io'))
  with check (auth.jwt() ->> 'email' in ('admin@mqtify.io'));

-- 5. Storage Bucket Configuration
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'solution-assets',
  'solution-assets',
  true,
  5242880,
  array['image/jpeg', 'image/png', 'image/webp']
)
on conflict (id) do update set
  file_size_limit = 5242880,
  allowed_mime_types = array['image/jpeg', 'image/png', 'image/webp'];
```

---

## 🏗️ Production Build & Verification

To compile the application for deployment:

```bash
# Typecheck and compile static bundle to /dist
npm run build

# Preview production build locally
npm run preview
```

---

## 🚢 Deployment (Vercel)

1. Connect the GitHub repository to your Vercel project.
2. In **Project Settings $\to$ Environment Variables**, register:
   * `VITE_WHATSAPP_PHONE`
   * `VITE_SUPABASE_URL`
   * `VITE_SUPABASE_ANON_KEY`
3. Configure the targets to apply across **Production**, **Preview**, and **Development**.
4. Every push to `main` triggers an atomic, zero-downtime production deployment.

---

## 📄 License & Attribution

Copyright © 2026 MQTify. All rights reserved.  
Proprietary software for the MQTify IoT platform ecosystem.