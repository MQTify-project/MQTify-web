# MQTify Web — Official Marketing & Product Showcase Platform

MQTify Web is the high-performance marketing website, conversion engine, and product showcase for **MQTify**, a mobile-first, real-time IoT monitoring and control platform built for field engineers, system integrators, agritech operators, and hardware makers.

test pull request 

The web application pairs an editorial technical publication aesthetic with a high-contrast industrial dark mode, complete with dynamic internationalization (English & Indonesian), interactive reactive scroll-spying, and an integrated pricing matrix.

---

## 🚀 Key Features

* **Dual-Language i18n Engine:** Seamless in-memory language switching between **English (EN)** and **Bahasa Indonesia (ID)** without page reloads or route flickering.
* **Dual-Theme Token System:** 
  * **Cobalt Editorial Tech (Light):** High-clarity editorial publication palette using cobalt (`#1D4ED8`), deep navy (`#0F172A`), sky blue (`#38BDF8`), and soft slate neutrals (`#475569`).
  * **Neon Jungle (Dark):** High-contrast industrial terminal palette featuring neon green (`#00FF87`), emerald green (`#059669` / `#10B981`), and midnight obsidian (`#080F0C`).
* **Active Section ScrollSpy:** Viewport intersection-based navigation highlighting that tracks page position and shifts accent baselines and drawer links in real time.
* **Modular Multi-Tier SaaS Packaging:** Visual pricing table featuring Free (BYOB), Standalone Managed Broker-only, Maker/Pro, Business Operations Core, and Dedicated B2B White-Label/OEM tiers with reactive monthly/annual billing calculators.
* **Embedded Technical Demonstration:** 16:9 responsive YouTube-ready video showcase container with fallback status pills and interactive preview triggers.
* **Zero-Friction Technical Inquiry:** Pre-formatted, locale-aware WhatsApp call-to-action routing for custom hardware and pilot trial discussions.

---

## 🛠️ Technology Stack

| Layer | Technology | Purpose |
| :--- | :--- | :--- |
| **Framework** | [Vue 3](https://vuejs.org/) (`^3.5.46`) | Reactive component architecture using `<script setup>` syntax. |
| **Bundler & Dev Server** | [Vite 8](https://vite.dev/) | Instant Hot Module Replacement (HMR) and optimized Rollup asset compilation. |
| **Styling** | [Tailwind CSS v3](https://tailwindcss.com/) + PostCSS | Utility-first CSS using native CSS variables (`rgb(var(--color-*) / <alpha-value>)`). |
| **Typography** | Spartan & Inter via Google Fonts | Editorial display headline tracking paired with legibility-optimized body copy. |
| **Icons** | Google Material Symbols Outlined | Micro-scaled vector icons and system controls. |
| **Deployment** | Vercel CI/CD | Automatic Git preview branches, HTTPS termination, and atomic production releases. |

---

## 📂 Project Architecture

```text
mqtify-web/
├── public/
│   ├── favicon.svg             # Web application favicon
│   ├── logo_dark_mode.png      # High-res brand asset for Neon Jungle theme
│   └── logo_light_mode.webp    # Optimized brand asset for Cobalt Editorial theme
├── src/
│   ├── assets/                 # Ambient backgrounds and section illustrations
│   │   ├── 7.png               # Hero backdrop texture
│   │   ├── 8.png               # Use Cases backdrop texture
│   │   ├── 9.png               # Pricing backdrop texture
│   │   ├── 10.png              # Consultation backdrop texture
│   │   └── 11.png              # Footer backdrop texture
│   ├── components/             # Self-contained Vue UI sections
│   │   ├── AppHeader.vue       # Sticky glassmorphic navbar with ScrollSpy & toggles
│   │   ├── HeroSection.vue     # Top badge, value proposition, CTAs & video container
│   │   ├── FeaturesSection.vue # Core technical advantages & Cloud vs. Local comparison
│   │   ├── UseCasesSection.vue # B2B OEM, Agri/Aqua Water Radar & Lab Maker mockups
│   │   ├── ScenariosSection.vue# Real-world field challenges vs. MQTify solutions
│   │   ├── PricingSection.vue  # Reactive 5-tier pricing grid with billing toggle
│   │   ├── ConsultationSection.vue # Technical discussion card with pre-filled WhatsApp link
│   │   └── AppFooter.vue       # Footer navigation, branding & dynamic copyright
│   ├── composables/            # Shared reactive state logic
│   │   ├── useLocale.js        # Dynamic locale switcher & dictionary resolver
│   │   └── useTheme.js         # Theme manager persisting preference to localStorage
│   ├── locales/                # Locale dictionaries
│   │   ├── en.js               # English copy
│   │   └── id.js               # Indonesian copy
│   ├── styles/
│   │   └── main.css            # Tailwind directives, CSS variable tokens & section backgrounds
│   ├── App.vue                 # Root layout assembling header, sections, and footer
│   └── main.js                 # Application entry point
├── DESIGN.md                   # Brand guidelines, typography tokens & elevation system
├── index.html                  # HTML entry point with font preconnects & meta tags
├── package.json                # Dependencies, scripts, and build metadata
├── postcss.config.js           # PostCSS Tailwind and Autoprefixer configuration
├── tailwind.config.js          # Custom theme extensions, fluid sizing & colors
└── vite.config.js              # Vite compiler configuration
```

---

## 🎨 Design System & Visual Tokens

The user interface follows the design tokens defined in [`DESIGN.md`](./DESIGN.md):

### Typography Hierarchy
* **Headlines:** Set in `Spartan` with tight letter tracking (`-0.025em` to `-0.01em`) for editorial impact.
* **Body & Long-Form Text:** Set in `Inter` (`400`/`500` weights) with generous line heights (`150%` to `160%`) for readability.
* **Code & Telemetry Snippets:** Displayed in monospaced font family for topics, JSON payloads, and ports.

### Spacing & Grid System
* Fluid **12-column desktop grid** collapsing to **8 columns on tablet** and **4 columns on mobile**.
* Baseline horizontal page padding: `3rem` (`48px`) on desktop margins (`px-margin`), `1.25rem` (`20px`) on mobile margins (`px-gutter-mobile`).
* Strict vertical separation using section padding scales (`py-16 lg:py-28`).

---

## ⚡ Getting Started

### Prerequisites

Ensure you have the following installed on your development workstation:
* **Node.js:** `v18.0.0` or higher (LTS recommended)
* **Package Manager:** `npm` (bundled with Node) or `pnpm`

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/your-organization/mqtify-web.git
   cd mqtify-web
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Launch the development server:
   ```bash
   npm run dev
   ```
   The application will boot at `http://localhost:5173/` with instant Hot Module Replacement (HMR).

---

## 🏗️ Build & Production Verification

To compile the application for production deployment:

```bash
# Typecheck and compile static bundle to /dist
npm run build

# Preview the production build locally
npm run preview
```

The output directory `dist/` contains minified HTML, optimized JavaScript chunks, hashed CSS bundles, and pre-compressed static assets ready for edge deployment.

---

## 🚢 Deployment (Vercel CI/CD)

The repository is configured for automated deployments on [Vercel](https://vercel.com):

1. Link your GitHub repository (`mqtify-web`) to a new Vercel project.
2. Vercel will automatically detect the **Vite** framework preset:
   * **Build Command:** `vite build`
   * **Output Directory:** `dist`
   * **Install Command:** `npm install`
3. Every push to the `main` branch will automatically trigger an atomic zero-downtime production deployment.
4. Pull Requests will automatically receive dedicated staging preview URLs with build diagnostics.

---

## 📄 License & Attribution

Copyright © 2026 MQTify. All rights reserved.  
Proprietary software for the MQTify IoT platform ecosystem.