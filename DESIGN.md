---
name: Premium Commerce Core
colors:
  surface: '#f7f9fb'
  surface-dim: '#d8dadc'
  surface-bright: '#f7f9fb'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f2f4f6'
  surface-container: '#eceef0'
  surface-container-high: '#e6e8ea'
  surface-container-highest: '#e0e3e5'
  on-surface: '#191c1e'
  on-surface-variant: '#434655'
  inverse-surface: '#2d3133'
  inverse-on-surface: '#eff1f3'
  outline: '#737686'
  outline-variant: '#c3c6d7'
  surface-tint: '#0053db'
  primary: '#004ac6'
  on-primary: '#ffffff'
  primary-container: '#2563eb'
  on-primary-container: '#eeefff'
  inverse-primary: '#b4c5ff'
  secondary: '#505f76'
  on-secondary: '#ffffff'
  secondary-container: '#d0e1fb'
  on-secondary-container: '#54647a'
  tertiary: '#943700'
  on-tertiary: '#ffffff'
  tertiary-container: '#bc4800'
  on-tertiary-container: '#ffede6'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#dbe1ff'
  primary-fixed-dim: '#b4c5ff'
  on-primary-fixed: '#00174b'
  on-primary-fixed-variant: '#003ea8'
  secondary-fixed: '#d3e4fe'
  secondary-fixed-dim: '#b7c8e1'
  on-secondary-fixed: '#0b1c30'
  on-secondary-fixed-variant: '#38485d'
  tertiary-fixed: '#ffdbcd'
  tertiary-fixed-dim: '#ffb596'
  on-tertiary-fixed: '#360f00'
  on-tertiary-fixed-variant: '#7d2d00'
  background: '#f7f9fb'
  on-background: '#191c1e'
  surface-variant: '#e0e3e5'
typography:
  display-lg:
    fontFamily: Inter
    fontSize: 36px
    fontWeight: '700'
    lineHeight: '1.2'
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.3'
    letterSpacing: -0.01em
  headline-sm:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: '600'
    lineHeight: '1.4'
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.5'
  label-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '500'
    lineHeight: '1.4'
    letterSpacing: 0.05em
  label-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '500'
    lineHeight: '1.4'
  headline-lg-mobile:
    fontFamily: Inter
    fontSize: 28px
    fontWeight: '700'
    lineHeight: '1.2'
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 4px
  unit-1: 4px
  unit-2: 8px
  unit-4: 16px
  unit-6: 24px
  unit-8: 32px
  unit-12: 48px
  container-max: 1200px
  gutter: 24px
---

## Brand & Style

The design system is anchored in a **Minimalist Modern** aesthetic, prioritizing clarity, breathability, and a high-end retail experience. The target audience values efficiency and visual calm during the high-intent phase of the purchasing journey. 

The UI should feel lightweight and unobtrusive, using generous whitespace to reduce cognitive load. By stripping away unnecessary ornamentation, we direct the user's focus toward product imagery and the final conversion action. The emotional response should be one of "effortless precision"—where every interaction feels deliberate and every piece of information is easy to digest.

## Colors

This design system utilizes a high-clarity palette focused on functional hierarchy.

- **Primary (Electric Blue):** Reserved exclusively for high-priority calls to action, such as "Checkout" or "Apply Code." It signifies progression.
- **Surface & Background:** Pure white (#ffffff) is the foundation for all primary containers to maintain a sterile, premium feel. 
- **Slate Grays:** Used in varying weights for text and structural borders. 
    - *Text Primary (#1e293b):* High contrast for readability.
    - *Text Secondary (#64748b):* For metadata and labels.
    - *Borders (#e2e8f0):* Soft definition that doesn't distract from the content.
- **Functional Accents:** Success and Error states should use desaturated versions of green and red to remain harmonious with the soft slate environment.

## Typography

The typography strategy relies on **Inter** for its exceptional legibility and systematic feel. 

- **Hierarchy:** Use font weight rather than dramatic size shifts to differentiate information. Headlines should use `SemiBold` (600) or `Bold` (700) to anchor the page sections.
- **Rhythm:** Maintain a tight line-height for headings and a more generous line-height for body copy to ensure long lists of line items remain readable.
- **Micro-copy:** Use `label-md` for structural elements like table headers or small category tags, utilizing a slight tracking increase for better scanning at small sizes.

## Layout & Spacing

The design system employs a **Fixed Grid** for desktop (12 columns) and a **Fluid Grid** for mobile devices. 

- **Rhythm:** A 4px baseline grid ensures consistent vertical rhythm. Standard padding for cards and cart items is set to 24px (`unit-6`) to provide a premium, spacious feel.
- **Mobile:** On devices under 768px, margins should shrink to 16px, and the 12-column grid collapses to a single-column stack.
- **The "Sidecart" Pattern:** For drawer-based carts, use a fixed width of 400px with internal padding of 32px to maintain a sense of luxury and focused space.

## Elevation & Depth

This design system uses **Ambient Shadows** and **Tonal Layers** to create a subtle 3D space.

- **Low Elevation:** Use a very soft, diffused shadow for product cards and the cart summary container (`0 4px 12px rgba(0,0,0,0.05)`). This creates a sense that the elements are slightly lifted off the white background.
- **Interaction Depth:** On hover, primary buttons should not increase shadow but rather darken slightly in color. This maintains the "flat-premium" aesthetic.
- **Layering:** Use the Neutral color (`#f8fafc`) for the page background and White (`#ffffff`) for the primary content containers. This "white-on-gray" approach provides clear containment without the need for heavy borders.

## Shapes

The shape language is consistently **Rounded**. 

- **Standard Elements:** Buttons, input fields, and small cards use an 8px radius.
- **Large Containers:** Checkout modules and the main cart container use a 12px-16px radius (`rounded-lg` or `rounded-xl`) to soften the overall composition.
- **Product Images:** Should always mirror the container's radius (8px) to feel integrated into the design. 
- **Icons:** Use a 1.5px or 2px stroke weight with rounded caps to match the typography and corner softness.

## Components

- **Buttons:** Primary buttons are Electric Blue with white text. Secondary buttons use a slate-gray border with no fill. All buttons have a minimum height of 48px for touch-accessibility.
- **Input Fields:** Use a subtle 1px border (#e2e8f0). On focus, the border transitions to Electric Blue with a faint blue glow (2px spread).
- **Cart Line Items:** Design with a clear horizontal layout. Product thumbnail (rounded 8px), followed by Name/Attributes, then Quantity Selector, and finally Price. Use "Soft Slate" for the remove/delete icon to keep it secondary.
- **Quantity Selector:** A pill-shaped component with distinct plus/minus icons. Avoid the standard browser "number" input; use a custom component for a tactile feel.
- **Progress Stepper:** Minimalist dots or a thin line at the top of the checkout flow, using Electric Blue to indicate the active state.
- **Summary Card:** Stickied to the right on desktop, using a 12px corner radius and a subtle shadow to separate it from the scrollable product list.