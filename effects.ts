// Edit shadowRgb to tint all shadows at once.
// Default is pure black — maintenance-free across rebrands.
// To tint: update shadowRgb and replace rgba(0,0,0, with rgba(<r>,<g>,<b>, below.

export const brand = {
  shadowRgb: '0, 0, 0',
} as const;

// xs → xl: elevation scale. sm–xl use two layers (ambient + key-light).
// sheet: upward shadow (negative y) for bottom sheets and drawers.

export const shadows = {
  xs:    '0 1px 2px rgba(0,0,0,0.03)',
  sm:    '0 1px 3px rgba(0,0,0,0.04), 0 1px 2px rgba(0,0,0,0.03)',
  md:    '0 4px 12px rgba(0,0,0,0.05), 0 2px 4px rgba(0,0,0,0.03)',
  lg:    '0 10px 25px rgba(0,0,0,0.06), 0 4px 8px rgba(0,0,0,0.04)',
  xl:    '0 20px 40px rgba(0,0,0,0.08), 0 8px 16px rgba(0,0,0,0.05)',
  sheet: '0 -12px 32px rgba(0,0,0,0.05)',
} as const;

// backdropBlur: raw px values — use as backdrop-filter: blur(${backdropBlur.md}px)

export const backdropBlur = {
  sm:  4,   // subtle — sticky headers, floating toolbars
  md:  8,   // frosted glass — side panels, bottom sheets
  lg:  16,  // heavy frost — modals, overlays
  xl:  24,  // maximum — full-screen overlays
} as const;

export const effects = { shadows, backdropBlur } as const;

export type Shadows      = typeof shadows;
export type BackdropBlur = typeof backdropBlur;
export type Effects      = typeof effects;
