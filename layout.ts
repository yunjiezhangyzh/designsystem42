// ── Space ─────────────────────────────────────────────────────────────────────
// Padding, gap, margin. Base unit = 4px.

export const space = {
   0:   0,
   2:   2,
   4:   4,
   6:   6,
   8:   8,
  10:  10,
  12:  12,
  14:  14,
  16:  16,
  20:  20,
  24:  24,
  28:  28,
  32:  32,
  40:  40,
  48:  48,
  56:  56,
  64:  64,
  80:  80,
  96:  96,
} as const;

// ── Size ──────────────────────────────────────────────────────────────────────
// Component heights/widths — buttons, inputs, icons, avatars.

export const size = {
  xs: 24,
  sm: 32,
  md: 40,
  lg: 48,
  xl: 56,
} as const;

// ── Radius ────────────────────────────────────────────────────────────────────

export const radius = {
  none:  0,
  sm:    4,
  md:    8,
  lg:   12,
  xl:   16,
  '2xl': 20,
  '3xl': 24,
  full:  9999,
} as const;

// ── Z-Index ───────────────────────────────────────────────────────────────────

const Z_INDEX_SUB  = -1;
const Z_INDEX_0    =  0;
const Z_INDEX_BUMP =  1;
const Z_INDEX_1    = 100;
const Z_INDEX_2    = 200;
const Z_INDEX_3    = 300;
const Z_INDEX_6    = 600;
const Z_INDEX_7    = 700;
const Z_INDEX_8    = 800;
const Z_INDEX_9    = 900;
const Z_INDEX_10   = 1000;
const Z_INDEX_11   = 1100;

export const zIndex = {
  sub:      Z_INDEX_SUB,   // below baseline
  base:     Z_INDEX_0,
  raised:   Z_INDEX_BUMP,  // hover states
  dropdown: Z_INDEX_1,
  sticky:   Z_INDEX_2,
  overlay:  Z_INDEX_3,
  modal:    Z_INDEX_6,
  toast:    Z_INDEX_7,
  tooltip:  Z_INDEX_8,
  top:      Z_INDEX_9,
  max:      Z_INDEX_11,
} as const;

export type Space  = typeof space;
export type Size   = typeof size;
export type Radius = typeof radius;
export type ZIndex = typeof zIndex;
