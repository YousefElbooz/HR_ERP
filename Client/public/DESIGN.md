---
name: Core Human Capital
colors:
  surface: '#faf8ff'
  surface-dim: '#d2d9f4'
  surface-bright: '#faf8ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f2f3ff'
  surface-container: '#eaedff'
  surface-container-high: '#e2e7ff'
  surface-container-highest: '#dae2fd'
  on-surface: '#131b2e'
  on-surface-variant: '#464555'
  inverse-surface: '#283044'
  inverse-on-surface: '#eef0ff'
  outline: '#777587'
  outline-variant: '#c7c4d8'
  surface-tint: '#4d44e3'
  primary: '#3525cd'
  on-primary: '#ffffff'
  primary-container: '#4f46e5'
  on-primary-container: '#dad7ff'
  inverse-primary: '#c3c0ff'
  secondary: '#006c49'
  on-secondary: '#ffffff'
  secondary-container: '#6cf8bb'
  on-secondary-container: '#00714d'
  tertiary: '#7e3000'
  on-tertiary: '#ffffff'
  tertiary-container: '#a44100'
  on-tertiary-container: '#ffd2be'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#e2dfff'
  primary-fixed-dim: '#c3c0ff'
  on-primary-fixed: '#0f0069'
  on-primary-fixed-variant: '#3323cc'
  secondary-fixed: '#6ffbbe'
  secondary-fixed-dim: '#4edea3'
  on-secondary-fixed: '#002113'
  on-secondary-fixed-variant: '#005236'
  tertiary-fixed: '#ffdbcc'
  tertiary-fixed-dim: '#ffb695'
  on-tertiary-fixed: '#351000'
  on-tertiary-fixed-variant: '#7b2f00'
  background: '#faf8ff'
  on-background: '#131b2e'
  surface-variant: '#dae2fd'
typography:
  headline-lg:
    fontFamily: Inter
    fontSize: 30px
    fontWeight: '600'
    lineHeight: 38px
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
    letterSpacing: -0.01em
  headline-sm:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
  body-lg:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  body-sm:
    fontFamily: Inter
    fontSize: 13px
    fontWeight: '400'
    lineHeight: 18px
  label-md:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.02em
  label-sm:
    fontFamily: Inter
    fontSize: 11px
    fontWeight: '700'
    lineHeight: 14px
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  sidebar-width: 260px
  container-padding: 24px
  stack-gap: 16px
  table-cell-padding-x: 12px
  table-cell-padding-y: 8px
  grid-gutter: 20px
---

## Brand & Style
The design system is engineered for high-performance enterprise resource management. It prioritizes clarity, data density, and professional utility over decorative elements. The style is **Corporate / Modern**, leaning heavily into a systematic, functional aesthetic that minimizes cognitive load for HR professionals and administrators. The interface utilizes a "high-precision" visual language—characterized by sharp alignment, subtle depth, and a restricted color palette—to ensure that complex workforce data remains the primary focus.

## Colors
The palette is rooted in a "Safe Professional" spectrum. The primary surface uses a cool slate tint to reduce screen glare during long working hours. 
- **Primary (Indigo):** Reserved for primary actions, focus states, and active navigation indicators.
- **Success (Emerald):** Used for positive status indicators, completion states, and growth metrics.
- **Neutral/Text:** A deep navy-slate provides high legibility for body text while maintaining a softer contrast than pure black.
- **Sidebar:** A persistent dark-themed sidebar creates a structural anchor, visually separating global navigation from the workspace.

## Typography
This design system utilizes **Inter** exclusively to leverage its exceptional legibility in data-heavy environments. 
- **Scale:** The type scale is compact to support high data density. 
- **Body-md (14px):** This is the standard size for most UI text, including table cells and form labels.
- **Labels:** Uppercase styles are used sparingly for category headers or small metadata tags to provide visual hierarchy without increasing font size.
- **Numbers:** Tabular lining figures should be enabled for all table data to ensure numerical alignment.

## Layout & Spacing
The layout follows a **Fixed Sidebar + Fluid Content** model. 
- **Sidebar:** A persistent 260px left-hand column.
- **Density:** To accommodate large datasets, internal component padding is reduced. Tables use a tight 8px vertical padding to maximize the number of rows visible above the fold.
- **Grid:** A standard 12-column grid is used for dashboard layouts, while forms generally follow a single or double-column structure within a max-width container of 800px for readability.
- **Breakpoints:**
  - Mobile (< 768px): Sidebar collapses into a drawer; container padding reduces to 16px.
  - Tablet (768px - 1024px): Sidebar persists; content area fluid.
  - Desktop (> 1024px): Standard layout.

## Elevation & Depth
Elevation is handled with extreme subtlety to maintain a "flat-professional" look. 
- **Z-0 (Base):** Surface `#F8FAFC`.
- **Z-1 (Cards/Content):** Background `#FFFFFF` with a 1px `#E2E8F0` border.
- **Shadows:** Only used on Z-1 and Z-2 (modals) elements. Shadows are "Ambient," using a 4px blur with only 2% opacity (#0F172A at 0.02) to create a soft separation rather than a distinct lift.
- **Active States:** Subtle tonal shifts rather than shadow increases are preferred for pressed or active states.

## Shapes
The shape language is disciplined and geometric. 
- **Standard (4px):** Applied to inputs, buttons, and checkboxes. This tight radius maintains a precise, serious tone.
- **Containers (8px):** Applied to cards, modals, and large surface blocks (defined as `rounded-lg` in this system). 
- **Interactive elements:** Should never exceed the 4px radius unless they are circular status indicators.

## Components
- **Buttons:** Primary buttons use solid Indigo with white text. Secondary buttons use a white background with a 1px border and Indigo text. Padding: 8px 16px.
- **Inputs:** 1px `#E2E8F0` border, 4px radius. Focus state uses a 1px Indigo border and a faint 2px Indigo outer glow (20% opacity).
- **Data Tables:** Headers have a light slate background (`#F1F5F9`) with `label-sm` typography. Rows use 1px bottom borders only. No alternating zebra stripes; use hover states (Slate-50) for row tracking.
- **Chips/Badges:** Small, 2px radius or pill-shaped. Used for status (e.g., "Active", "On Leave"). Use low-opacity background tints of the status color (e.g., Emerald at 10% for "Success" badges).
- **Cards:** White background, 8px radius, 1px border, and the faint 2% ambient shadow.
- **Sidebar Nav:** Dark background (`#0F172A`). Nav items use a transparent left-border (4px) that turns Indigo when active, with high-contrast white or light gray text.