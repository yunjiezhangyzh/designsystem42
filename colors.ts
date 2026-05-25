// ── Brand Config ──────────────────────────────────────────────────────────────
// Edit only this block to rebrand.
// primary:   darkest brand color — drives all neutral surfaces, borders, and muted text.
// secondary: interactive/action color — links, focus rings, buttons, selected states.
// tertiary:  accent/illustrative color — charts, tags, decorative elements.

export const brand = {
  primary:   '#0C0F24',  // dark navy
  secondary: '#1B489B',  // royal blue
  tertiary:  '#6D071A',  // burgundy
} as const;

// ── Interfaces ─────────────────────────────────────────────────────────────────

export interface ColorScale {
  900: string; // 100%
  800: string; //  90%
  700: string; //  80%
  600: string; //  70%
  500: string; //  60%
  400: string; //  40%
  300: string; //  30%
  200: string; //  20%
  100: string; //  10%
   50: string; //   5%
   25: string; //   3%
    0?: string; //   0% (white — primary only)
}

// ── Status Colors ──────────────────────────────────────────────────────────────
// DEFAULT: base for icons/borders on white  ·  surface: alert bg  ·  text: WCAG AA on surface

export const statusColors = {

  /** Success / positive action */
  success: {
    DEFAULT: '#10B981',
    surface: '#E0FAF1',
    text:    '#0B6547',
  },

  /** Error / destructive */
  error: {
    DEFAULT: '#EF4444',
    surface: '#FEE7E7',
    text:    '#770D0D',
  },

  /** Warning / caution */
  warning: {
    DEFAULT: '#F59E0B',  // amber — clearly yellow rather than orange
    surface: '#FEF3C7',
    text:    '#78350F',
  },

} as const;

export type StatusColors = typeof statusColors;

// ── Color Scales ───────────────────────────────────────────────────────────────
// Each step = base color blended onto white at that opacity. Formula: round(base × α + 255 × (1−α))

export const colorScales = {

  // primary — dark navy (#0C0F24) — also the neutral/surface scale
  primary: {
    900: '#0C0F24', // 100% ← brand.primary
    800: '#24273A', //  90%
    700: '#3D3F50', //  80%
    600: '#555766', //  70%
    500: '#6D6F7C', //  60%
    400: '#9E9FA7', //  40%
    300: '#B6B7BD', //  30%
    200: '#CECFD3', //  20%
    100: '#E7E7E9', //  10%
     50: '#F3F3F4', //   5%
     25: '#F8F8F8', //   3%
      0: '#FFFFFF', //   0%
  } as ColorScale,

  // secondary — royal blue (#1B489B)
  secondary: {
    900: '#1B489B', // 100% ← brand.secondary
    800: '#325AA5', //  90%
    700: '#496DAF', //  80%
    600: '#5F7FB9', //  70%
    500: '#7691C3', //  60%
    400: '#A4B6D7', //  40%
    300: '#BBC8E1', //  30%
    200: '#D1DAEB', //  20%
    100: '#E8EDF5', //  10%
     50: '#F4F6FA', //   5%
     25: '#F8FAFC', //   3%
  } as ColorScale,

  // tertiary — burgundy (#6D071A)
  tertiary: {
    900: '#6D071A', // 100% ← brand.tertiary
    800: '#7C2031', //  90%
    700: '#8A3948', //  80%
    600: '#99515F', //  70%
    500: '#A76A76', //  60%
    400: '#C59CA3', //  40%
    300: '#D3B5BA', //  30%
    200: '#E2CDD1', //  20%
    100: '#F0E6E8', //  10%
     50: '#F8F3F4', //   5%
     25: '#FBF8F8', //   3%
  } as ColorScale,

} as const;

export type ColorScales = typeof colorScales;

// ── UI Tokens ──────────────────────────────────────────────────────────────────
// Named aliases into the scales. Components should use these, not raw scale steps.

export const tokens = {
  // Surfaces
  background:      colorScales.primary[0]!,    // #FFFFFF  — page / canvas
  surface:         colorScales.primary[50],    // #F3F3F4  — cards, inputs, panels
  surfaceHover:    colorScales.primary[100],   // #E7E7E9  — hover state
  surfaceActive:   colorScales.primary[200],   // #CECFD3  — selected / pressed state
  surfaceElevated: colorScales.primary[0]!,    // #FFFFFF  — modals, dropdowns

  // Borders
  border:          colorScales.primary[100],   // #E7E7E9  — default border
  borderStrong:    colorScales.primary[200],   // #CECFD3  — emphasized border
  borderFocus:     colorScales.secondary[900], // #1B489B  — focus ring (brand action color)

  // Text
  textPrimary:     colorScales.primary[900],   // #0C0F24  — body / headings
  textSecondary:   colorScales.primary[500],   // #6D6F7C  — supporting text
  textDisabled:    colorScales.primary[400],   // #9E9FA7  — placeholder / disabled
  textInverse:     colorScales.primary[0]!,    // #FFFFFF  — text on dark backgrounds
  textLink:        colorScales.secondary[900], // #1B489B  — links / interactive text
} as const;

export type Tokens = typeof tokens;

// ── Export ─────────────────────────────────────────────────────────────────────

export const colors = {
  ...colorScales,
  status: statusColors,
  tokens,
} as const;

export type Colors = typeof colors;
