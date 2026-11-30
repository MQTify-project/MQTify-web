---
name: Cobalt Editorial Tech and Neon Jungle
palettes:
  light:
    primary: '#1d4ed8'
    secondary: '#0f172a'
    tertiary: '#38bdf8'
    neutral: '#475569'
  dark:
    primary: '#00ff87'
    secondary: '#059669'
    tertiary: '#10b981'
    neutral: '#080f0c'
typography:
  headline-xl:
    fontFamily: Spartan
    fontSize: 52px
    fontWeight: '700'
    lineHeight: 60px
    letterSpacing: -0.025em
  headline-xl-mobile:
    fontFamily: Spartan
    fontSize: 34px
    fontWeight: '700'
    lineHeight: 42px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Spartan
    fontSize: 38px
    fontWeight: '600'
    lineHeight: 46px
    letterSpacing: -0.02em
  headline-lg-mobile:
    fontFamily: Spartan
    fontSize: 26px
    fontWeight: '600'
    lineHeight: 34px
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Spartan
    fontSize: 28px
    fontWeight: '600'
    lineHeight: 36px
    letterSpacing: -0.015em
  headline-sm:
    fontFamily: Spartan
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
    letterSpacing: -0.01em
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
    letterSpacing: -0.01em
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 25px
    letterSpacing: 0em
  body-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 21px
    letterSpacing: 0em
  label-md:
    fontFamily: Spartan
    fontSize: 13px
    fontWeight: '500'
    lineHeight: 18px
    letterSpacing: 0.04em
  label-sm:
    fontFamily: Spartan
    fontSize: 11px
    fontWeight: '500'
    lineHeight: 14px
    letterSpacing: 0.06em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  gutter: 1.5rem
  gutter-mobile: 1rem
  margin: 3rem
  margin-mobile: 1.25rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2.5rem
---

## Brand & Style
This design system marries the disciplined typography and structured white space of high-end editorial publications with the dynamic energy of contemporary venture-backed software products. It targets modern developers, technical founders, and product teams who demand speed, visual gravitas, and pristine information design.

The visual language pairs an editorial light theme with a neon-accented dark theme. Micro-sparkle four-point star icons (`✦`) serve as visual anchors throughout badges, highlighted features, and interactive prompts.

## Colors
The color palette creates a vibrant and elegant hierarchy:
- **Cobalt Editorial Tech (light):** cobalt `#1D4ED8`, navy `#0F172A`, sky blue `#38BDF8`, and slate `#475569`.
- **Neon Jungle (dark):** neon green `#00FF87`, green `#059669`, emerald `#10B981`, and near-black `#080F0C`.
- Semantic color tokens and image tints are defined in `interactions.css`. The theme initially follows the device, and a navigation control saves a manual choice.
- The header uses `src/assets/logo_dark_mode.png` in dark mode and `src/assets/logo_light_mode.webp` in light mode.

## Typography
The system balances editorial precision with technical utility:
- **Headlines:** Set in `Spartan` with tight headline tracking.
- **Body & Continuous Text:** Handled by `Inter` for clarity across all device resolutions and optimal reading speed.
- Metadata, badges, and labels use `Spartan`, in uppercase or semi-spaced lowercase where appropriate.
- Micro-sparkle glyphs (`✦`) inherit the parent label color when highlighting product value propositions.

## Layout & Spacing
A fluid 12-column responsive grid on desktop adapts to an 8-column layout on tablet and a 4-column layout on mobile. Bento module containers snap cleanly across the grid, encouraging generous negative space around headlines and key metrics:
- **Canvas Margins:** Generous 48px (`3rem`) margins on desktop elevate the editorial ambiance; 20px (`1.25rem`) safe padding keeps mobile interactions contained.
- **Rhythm:** Spacing follows an 8px base grid. Layout sections favor `space-xl` and above to preserve an airy, unhurried atmosphere. Bento cells utilize `space-lg` internally for component padding.

## Elevation & Depth
Depth in this system avoids heavy, muddy drop shadows. Instead, it relies on crisp planar layering and soft optical displacement:
- **Bento Floating Elevation:** Light or dark elevated surfaces sit above the canvas with delicate ambient shadows.
- **Aura Ambient Backdrop:** Decorative ambient light rings and subtle blurred radial glows behind hardware frames or hero sections use the brand accents at 6% to 12% opacity with blur radii ranging between `60px` and `120px`.
- **Active / Interactive Lift:** Buttons and interactive cards use a subtle ambient shadow on hover.

## Shapes
Geometry is refined and structured. Standard components use a `0.5rem` (8px) radius, while bento cards, preview mockups, and focal panels scale to `rounded-lg` (16px) or `rounded-xl` (24px). Buttons and micro-badges leverage smooth pill-styling (`9999px`) where high-contrast visual tension is desired.

## Components

### Buttons
- **Primary:** Cobalt with white text in light mode; neon green with dark text in dark mode.
- **Secondary:** An elevated surface with contrasting theme text.

### Bento Cards & Surfaces
- Surfaces use light blue-white or deep green tones with rounded corners.
- Padding inside cards stays strict at `1.5rem` to `2.5rem`, keeping headers and metadata visually separated.

### Chips & Feature Badges
- Badges use `Spartan` with a subtle tinted background and brand-accent text.

### Input Fields
- Flat theme-aware containers with rounded corners and a visible focus ring.

### Checkboxes & Radios
- Crisp squared (`checkbox`) or circular (`radio`) elements use contrasting theme colors.

### Interactive Micro-Elements
- Star icons (`✦`) and directional chevrons remain micro-scaled (`12px` to `14px`) to ensure editorial typography takes priority while maintaining delightful technical finishes.
- The mobile navigation expands from a keyboard-accessible menu and links to the landing page sections. Section links account for the fixed header.
- Navigation and pricing cards have subtle hover feedback; section content animates into view when motion is allowed. Reduced-motion preferences disable these effects and smooth scrolling.