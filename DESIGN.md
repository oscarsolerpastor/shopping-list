---
name: Shopping List
colors:
  primary: "#2563eb"
  primary-hover: "#1d4ed8"
  success: "#10b981"
  danger: "#ef4444"
  text: "#1f2937"
  text-muted: "#6b7280"
  border: "#e5e7eb"
  background: "#f9fafb"
  white: "#ffffff"
  focus-ring: "rgba(37, 99, 235, 0.1)"
  selected-bg: "rgba(37, 99, 235, 0.08)"
  danger-hover-bg: "rgba(239, 68, 68, 0.1)"
typography:
  heading:
    fontFamily: "Inter"
    fontSize: "1.75rem"
    fontWeight: "600"
    lineHeight: "1.2"
  heading-lg:
    fontFamily: "Inter"
    fontSize: "2rem"
    fontWeight: "600"
    lineHeight: "1.2"
  body:
    fontFamily: "Inter"
    fontSize: "1rem"
    fontWeight: "400"
    lineHeight: "1.5"
  body-lg:
    fontFamily: "Inter"
    fontSize: "1.125rem"
    fontWeight: "500"
    lineHeight: "1.4"
  label:
    fontFamily: "Inter"
    fontSize: "0.875rem"
    fontWeight: "500"
    lineHeight: "1.5"
  label-sm:
    fontFamily: "Inter"
    fontSize: "0.75rem"
    fontWeight: "500"
    lineHeight: "1.5"
rounded:
  sm: "6px"
  md: "8px"
  lg: "12px"
  full: "9999px"
spacing:
  unit: "8px"
  xs: "4px"
  sm: "8px"
  md: "12px"
  lg: "16px"
  xl: "24px"
  xxl: "48px"
elevation:
  shadow-sm:
    value: "0 1px 2px rgba(0, 0, 0, 0.05)"
  shadow-md:
    value: "0 4px 6px -1px rgba(0, 0, 0, 0.1)"
motion:
  fast: "0.1s"
  base: "0.15s"
  slow: "0.2s"
components:
  app-container:
    maxWidth: "640px"
    padding: "24px 16px"
  app-container-lg:
    padding: "48px 24px"
  input:
    padding: "12px 16px"
    borderWidth: "2px"
    borderStyle: "solid"
    borderColor: "{colors.border}"
    borderRadius: "{rounded.lg}"
    backgroundColor: "{colors.white}"
  input-focus:
    borderColor: "{colors.primary}"
    boxShadow: "0 0 0 3px {colors.focus-ring}"
  button-primary:
    width: "48px"
    height: "48px"
    backgroundColor: "{colors.primary}"
    color: "{colors.white}"
    borderRadius: "{rounded.lg}"
  button-primary-hover:
    backgroundColor: "{colors.primary-hover}"
  button-primary-active:
    transform: "scale(0.95)"
  delete-button:
    width: "36px"
    height: "36px"
    borderRadius: "{rounded.sm}"
  product-item:
    padding: "14px 16px"
    backgroundColor: "{colors.white}"
    borderRadius: "{rounded.md}"
    boxShadow: "{elevation.shadow-sm}"
  checkbox:
    width: "20px"
    height: "20px"
    accentColor: "{colors.success}"
  clear-button:
    padding: "12px"
    borderRadius: "{rounded.md}"
    backgroundColor: "{colors.danger-hover-bg}"
    color: "{colors.danger}"
  badge:
    padding: "4px 12px"
    borderRadius: "{rounded.full}"
    backgroundColor: "{colors.border}"
    color: "{colors.text-muted}"
---

## Brand & Style

A utilitarian grocery-list app built for clarity and speed. The personality is clean, trustworthy, and focused — no visual noise, no distraction. Every element exists to reduce friction between "thinking of an item" and "having it on the list."

The aesthetic is **utilitarian-minimal**: white cards float on a cool gray background, a single blue drives all primary actions, semantic colors (green for done, red for danger) communicate state instantly. The interface feels like a well-designed native app — immediate, responsive, and respectful of the user's attention.

## Colors

- **Primary Blue** (#2563eb): The sole brand color. Used for the add button, input focus ring, and focus outlines on all interactive elements.
- **Success Green** (#10b981): Applied only to checkbox accent color — purchased items speak for themselves.
- **Danger Red** (#ef4444): Reserved exclusively for delete and clear actions. High contrast signals irreversibility.
- **Neutral Scale**: A near-white background (#f9fafb) with white (#ffffff) card surfaces creates subtle depth without shadows dominating the hierarchy.
- **Text**: Near-black (#1f2937) for content; muted gray (#6b7280) for secondary info, placeholders, and counts.

## Typography

**Inter** is the sole typeface, loaded from Google Fonts. Three weights are used:

- **600 (Semi-bold)**: Page title and empty-state headlines — needs to anchor the view.
- **500 (Medium)**: Product names, labels, and button text — medium weight maintains readability at small sizes without feeling heavy.
- **400 (Regular)**: Body copy and metadata.

Line heights are generous (1.5 for body, tighter 1.2 for headings) to support the vertical rhythm. Font size steps are 0.75rem → 0.875rem → 1rem → 1.125rem → 1.75rem → 2rem.

## Layout & Spacing

- **App container**: Single centered column, max-width 640px. On mobile it uses 24px vertical and 16px horizontal padding; on wider screens (≥640px) padding expands to 48px/24px.
- **Vertical rhythm**: 8px base unit. Product items stack with 8px gap; sections are separated by 16px (tight), 24px (normal), or 48px (open/empty-state).
- **Input row**: Input and button sit side-by-side with 8px gap. The button is a fixed 48×48 square — large enough for easy tapping on mobile.
- **Suggestion dropdown**: Anchored to the input's left edge, extends to 56px shy of the right (leaving room for the button), with a max-height of 240px and internal scroll.

## Elevation & Depth

Depth is understated. This is not a card-heavy design — only product items and the suggestion dropdown cast shadows.

- **Product items**: A subtle `shadow-sm` (0 1px 2px rgba(0,0,0,0.05)) lifts them off the background without drawing attention.
- **Suggestion dropdown**: A slightly heavier `shadow-md` (0 4px 6px -1px rgba(0,0,0,0.1)) helps it pop over content below.
- **No elevation on buttons or the input field**: flat appearance keeps the UI from feeling layered.

## Shapes

- **Buttons and inputs**: `rounded-lg` (12px) — friendly without being playful.
- **Product items and clear button**: `rounded-md` (8px) — slightly tighter, appropriate for list elements.
- **Delete button**: `rounded-sm` (6px) — small and unobtrusive.
- **Badges and category pills**: `rounded-full` (9999px) — pill shape for metadata.

## Motion

Interactions are quick and mechanical — this is a tool, not a toy.

- **Hover/focus transitions**: 0.15s for color and background changes — snappy but perceptible.
- **Active press**: 0.1s for the button scale-down (0.95) — near-instant tactile feedback.
- **Purchased fade**: 0.2s opacity transition when an item is marked done — slightly slower to signal a state change.

## Components

### Input Field

Text input with a 2px border. Unfocused state uses the border color. On focus, border shifts to primary blue and a 3px focus ring (10% primary alpha) surrounds the field. Placeholder text uses the muted gray.

### Primary Add Button

A square 48×48 button in primary blue with a plus icon. Hover darkens to primary-hover blue. Active press scales to 95%. Focus state uses a 2px primary outline with 2px offset.

### Suggestion Dropdown

Appears below the input when suggestions exist. White background, 1px border, `shadow-md`, 8px border-radius. Individual suggestion rows have hover and keyboard-selected states using an 8% primary tint background. The first and last items get rounded top/bottom corners.

### Product Item Card

White background, 8px radius, `shadow-sm`. Contains a 20×20 checkbox (green accent), product name, and a 36×36 delete button. When marked purchased, the entire card fades to 60% opacity and the name gets strikethrough + muted color.

### Delete Button

Square, transparent background, muted icon. On hover: icon turns danger red and background gains 10% danger tint. Focus uses a 2px danger-red outline.

### Clear Purchased Button

Full-width, danger-colored ghost button with a 12px padding. Uses 10% danger background normally, 15% on hover. Disabled when no purchased items exist (50% opacity, not-allowed cursor).

### Empty State

Centered column with a muted SVG icon, bold headline ("No hay productos"), and a lighter subline. 48px top padding separates it from the input area.

### Offline Badge

A small pill badge (0.75rem font) in border/muted colors, appearing below the title when the app is running in local-only mode.
