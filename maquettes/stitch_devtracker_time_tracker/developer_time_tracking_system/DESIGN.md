---
name: Developer Time Tracking System
colors:
  surface: '#111125'
  surface-dim: '#111125'
  surface-bright: '#37374d'
  surface-container-lowest: '#0c0c1f'
  surface-container-low: '#1a1a2e'
  surface-container: '#1e1e32'
  surface-container-high: '#28283d'
  surface-container-highest: '#333348'
  on-surface: '#e2e0fc'
  on-surface-variant: '#ccc3d8'
  inverse-surface: '#e2e0fc'
  inverse-on-surface: '#2f2e43'
  outline: '#958da1'
  outline-variant: '#4a4455'
  surface-tint: '#d2bbff'
  primary: '#d2bbff'
  on-primary: '#3f008e'
  primary-container: '#7c3aed'
  on-primary-container: '#ede0ff'
  inverse-primary: '#732ee4'
  secondary: '#ddb7ff'
  on-secondary: '#490080'
  secondary-container: '#6f00be'
  on-secondary-container: '#d6a9ff'
  tertiary: '#ffb784'
  on-tertiary: '#4f2500'
  tertiary-container: '#a15100'
  on-tertiary-container: '#ffe0cd'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#eaddff'
  primary-fixed-dim: '#d2bbff'
  on-primary-fixed: '#25005a'
  on-primary-fixed-variant: '#5a00c6'
  secondary-fixed: '#f0dbff'
  secondary-fixed-dim: '#ddb7ff'
  on-secondary-fixed: '#2c0051'
  on-secondary-fixed-variant: '#6900b3'
  tertiary-fixed: '#ffdcc6'
  tertiary-fixed-dim: '#ffb784'
  on-tertiary-fixed: '#301400'
  on-tertiary-fixed-variant: '#713700'
  background: '#111125'
  on-background: '#e2e0fc'
  surface-variant: '#333348'
typography:
  display:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
    letterSpacing: -0.02em
  h1:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
    letterSpacing: -0.01em
  h2:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '600'
    lineHeight: 24px
  body-lg:
    fontFamily: Inter
    fontSize: 15px
    fontWeight: '400'
    lineHeight: 24px
  body-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  label-md:
    fontFamily: Inter
    fontSize: 13px
    fontWeight: '500'
    lineHeight: 18px
  label-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0.02em
  code:
    fontFamily: monospace
    fontSize: 13px
    fontWeight: '400'
    lineHeight: 18px
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  base: 4px
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  gutter: 16px
  sidebar-width: 240px
---

## Brand & Style

This design system is engineered for the modern developer workflow, emphasizing precision, technical rigor, and deep focus. The target audience consists of software engineers and technical managers who value efficiency and high information density over decorative flourishes. 

The style is **Corporate / Modern** with a lean towards **Minimalism**. It utilizes a dark, low-fatigue color palette to reduce eye strain during long coding sessions. The aesthetic is "sharp" and "flat," relying on structural integrity and crisp borders rather than shadows or skeuomorphic depth to define hierarchy. The emotional response is one of reliability and "flow," ensuring the UI stays out of the way of the user's primary task: tracking and analyzing time.

## Colors

The palette is anchored in deep, "obsidian" navy tones to provide a stable foundation for a dark-mode-first experience. 

- **Surfaces:** A three-tier background system is used to create hierarchy. The sidebar uses the darkest shade (#111122) to anchor the navigation, while the main application canvas uses #1A1A2E. Individual cards and interactive surfaces use #252538 to "pop" against the canvas.
- **Accents:** The violet primary color (#7C3AED) is reserved for primary actions and active states (e.g., the running timer). The hover state (#A855F7) provides a subtle luminosity increase.
- **Content:** Typography is strictly bifurcated between pure white for readability and a muted gray (#9CA3AF) for metadata and inactive labels.
- **Borders:** All element separation is handled by a consistent border color (#2D2D44), maintaining the flat, high-density dashboard feel.

## Typography

This design system utilizes **Inter** exclusively for its utilitarian, neutral character and exceptional legibility at small sizes. The typographic scale is intentionally compact to support a high-density SaaS dashboard layout.

- **Headlines:** Used sparingly to maintain focus on the data. Weight is capped at 600 (Semi-bold) to avoid excessive visual weight.
- **Body:** The default interface size is 14px, optimized for data-rich tables and lists.
- **Labels:** Small caps or slightly tracked-out 12px labels are used for sidebar categories and table headers to provide clear distinction from user-generated content.
- **Monospace:** While not the primary font, a fallback monospace should be used for Project IDs or technical metadata to resonate with the developer persona.

## Layout & Spacing

The layout philosophy follows a **fixed-sidebar with a fluid content area**. The system is built on a strict 4px/8px baseline grid to ensure mathematical alignment across high-density data views.

- **Grid:** A 12-column fluid grid is used within the main content area for dashboard widgets, while time-entry lists utilize the full width of the container for maximum horizontal scanning of descriptions and tags.
- **Density:** Padding within list items and table rows should be kept tight (8px to 12px vertical padding) to allow as many entries as possible to be visible above the fold.
- **Margins:** A standard 24px margin is applied to the main content containers, providing breathing room against the sidebar and screen edges.

## Elevation & Depth

This design system rejects heavy shadows in favor of **Tonal Layering** and **Low-Contrast Outlines**. Depth is communicated through color luminance rather than physical simulation.

- **The Z-Axis:** The sidebar is the lowest layer (#111122), followed by the main background (#1A1A2E). Interactive components like cards, inputs, and the "running timer" bar occupy the top layer (#252538).
- **Outlines:** Every surface tier is defined by a 1px solid border (#2D2D44). This "ghost border" technique ensures that even in low-light environments, the structural grid of the application remains visible.
- **Modals & Overlays:** When an overlay is required (e.g., project selection), a subtle 10% black tint is applied to the background with a 1px border on the modal, ensuring it sits clearly atop the interface without requiring aggressive drop shadows.

## Shapes

The shape language is disciplined and professional. A consistent **6px corner radius** (defined as "Soft" in this system's logic) is applied to all primary UI elements including buttons, cards, input fields, and checkboxes.

- **Standard Radius:** 6px provides a modern feel while remaining "sharp" enough to fit the technical nature of a developer tool.
- **Interactive Elements:** Buttons and input fields should strictly adhere to this 6px rule. 
- **Icons:** Use linear icons with a 2px stroke width to match the weight of the 1px borders and the Inter typeface.

## Components

- **Buttons:** Primary buttons use the Violet accent (#7C3AED) with white text. Ghost buttons use the border color (#2D2D44) and secondary text color. State changes are indicated by moving to the Hover Accent (#A855F7).
- **Time Entry Card:** The core component. A horizontal bar with a 1px border (#2D2D44), background surface (#252538), and 6px radius. The "Play/Stop" button is the only high-contrast element.
- **Input Fields:** Filled style using #111122 (the darker surface color) to create an inset look, with a 6px radius and #2D2D44 border. Focus state triggers a 1px violet border.
- **Chips/Tags:** Small, 12px font labels with a 4px radius and a subtle background (#2D2D44 or a 10% opacity version of the project color).
- **Checkboxes:** Square with a 2px radius (tighter than the standard 6px) to maintain a precise, technical look.
- **The Timer Bar:** A persistent header or footer component using #252538. It should feel "docked" with a bottom or top border to distinguish it from the scrolling content.
- **Data Tables:** Border-collapse style with #2D2D44 dividers. Header rows should use the Label-sm typography with secondary text color (#9CA3AF).