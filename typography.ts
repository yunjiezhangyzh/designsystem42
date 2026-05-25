// ── Brand Config ──────────────────────────────────────────────────────────────
// Edit only this block to rebrand.

export const brand = {
  fontBody:         'Manrope, sans-serif',
  fontHeading:      'Manrope, sans-serif',
  headingTransform: 'capitalize' as const, // 'none' | 'capitalize' | 'uppercase' | 'lowercase'
  headingWeight:    450,                   // book — swap to 500 (medium), 600 (semibold), or 700 (bold)
};

// ── Base Scales ────────────────────────────────────────────────────────────────

const base = {

  fontFamily: {
    body:    brand.fontBody,
    heading: brand.fontHeading,
  },

  // T-shirt scale, ~1.2× Minor Third
  // step:  2xs   xs    sm    md    lg    xl    2xl   3xl   4xl   4xl   6xl   7xl
  // px:      8   10    12    14    16    18    20    24    30    36    48    60
  fontSize: {
    '2xs': '0.5rem',    //  8px
    xs:    '0.625rem',  // 10px
    sm:    '0.75rem',   // 12px
    md:    '0.875rem',  // 14px
    lg:    '1rem',      // 16px
    xl:    '1.125rem',  // 18px
    '2xl': '1.25rem',   // 20px
    '3xl': '1.5rem',    // 24px
    '4xl': '1.875rem',  // 30px
    '5xl': '2.25rem',   // 36px
    '6xl': '3rem',      // 48px
    '7xl': '3.75rem',   // 60px
  },

  fontWeight: {
    regular:   400,
    book:      450, // optical variable weight — variable fonts only
    medium:    500,
    semibold:  600,
    bold:      700,
  },

  // 7 steps at 0.1 increments
  lineHeight: {
    compressed: 0.9,  // display text only
    none:       1,
    tight:      1.1,
    snug:       1.2,
    normal:     1.3,
    relaxed:    1.4,
    loose:      1.6,
  },

  letterSpacing: {
    tight:   '-0.01em',  // headline range (24–36px)
    tighter: '-0.02em',  // display range (48–60px)
  },

} as const;

// ── Text Style Interface ───────────────────────────────────────────────────────

export interface TextStyle {
  fontFamily:     string;
  fontSize:       string;
  fontWeight:     number;
  lineHeight:     number;
  letterSpacing?: string;
  textTransform?: string;
}

// ── Text Style Presets ─────────────────────────────────────────────────────────
// 15 presets: body family (fontBody, no transform) and heading family (fontHeading + headingTransform).

const textStylePresets = {

  // ── Body family ─────────────────────────────────────────────────────────────

  micro: {
    fontFamily: base.fontFamily.body,
    fontSize:   base.fontSize['2xs'],
    fontWeight: base.fontWeight.medium,
    lineHeight: base.lineHeight.none,
  } as TextStyle,

  fine: {
    fontFamily: base.fontFamily.body,
    fontSize:   base.fontSize.xs,
    fontWeight: base.fontWeight.medium,
    lineHeight: base.lineHeight.none,
  } as TextStyle,

  caption: {
    fontFamily: base.fontFamily.body,
    fontSize:   base.fontSize.sm,
    fontWeight: base.fontWeight.medium,
    lineHeight: base.lineHeight.relaxed,
  } as TextStyle,

  bodySm: {
    fontFamily: base.fontFamily.body,
    fontSize:   base.fontSize.md,
    fontWeight: base.fontWeight.regular,
    lineHeight: base.lineHeight.loose,
  } as TextStyle,

  body: {
    fontFamily: base.fontFamily.body,
    fontSize:   base.fontSize.lg,
    fontWeight: base.fontWeight.regular,
    lineHeight: base.lineHeight.loose,
  } as TextStyle,

  labelSm: {
    fontFamily: base.fontFamily.body,
    fontSize:   base.fontSize.md,
    fontWeight: base.fontWeight.medium,
    lineHeight: base.lineHeight.normal,
  } as TextStyle,

  label: {
    fontFamily: base.fontFamily.body,
    fontSize:   base.fontSize.lg,
    fontWeight: base.fontWeight.medium,
    lineHeight: base.lineHeight.normal,
  } as TextStyle,

  // ── Heading family ───────────────────────────────────────────────────────────

  titleSm: {
    fontFamily:    base.fontFamily.heading,
    fontSize:      base.fontSize.lg,
    fontWeight:    brand.headingWeight,
    lineHeight:    base.lineHeight.normal,
    textTransform: brand.headingTransform,
  } as TextStyle,

  title: {
    fontFamily:    base.fontFamily.heading,
    fontSize:      base.fontSize.xl,
    fontWeight:    brand.headingWeight,
    lineHeight:    base.lineHeight.normal,
    textTransform: brand.headingTransform,
  } as TextStyle,

  titleLg: {
    fontFamily:    base.fontFamily.heading,
    fontSize:      base.fontSize['2xl'],
    fontWeight:    brand.headingWeight,
    lineHeight:    base.lineHeight.normal,
    textTransform: brand.headingTransform,
  } as TextStyle,

  headlineSm: {
    fontFamily:    base.fontFamily.heading,
    fontSize:      base.fontSize['3xl'],
    fontWeight:    brand.headingWeight,
    lineHeight:    base.lineHeight.snug,
    letterSpacing: base.letterSpacing.tight,
    textTransform: brand.headingTransform,
  } as TextStyle,

  headline: {
    fontFamily:    base.fontFamily.heading,
    fontSize:      base.fontSize['4xl'],
    fontWeight:    brand.headingWeight,
    lineHeight:    base.lineHeight.snug,
    letterSpacing: base.letterSpacing.tight,
    textTransform: brand.headingTransform,
  } as TextStyle,

  headlineLg: {
    fontFamily:    base.fontFamily.heading,
    fontSize:      base.fontSize['5xl'],
    fontWeight:    brand.headingWeight,
    lineHeight:    base.lineHeight.tight,
    letterSpacing: base.letterSpacing.tight,
    textTransform: brand.headingTransform,
  } as TextStyle,

  displaySm: {
    fontFamily:    base.fontFamily.heading,
    fontSize:      base.fontSize['6xl'],
    fontWeight:    brand.headingWeight,
    lineHeight:    base.lineHeight.compressed,
    letterSpacing: base.letterSpacing.tighter,
    textTransform: brand.headingTransform,
  } as TextStyle,

  display: {
    fontFamily:    base.fontFamily.heading,
    fontSize:      base.fontSize['7xl'],
    fontWeight:    brand.headingWeight,
    lineHeight:    base.lineHeight.compressed,
    letterSpacing: base.letterSpacing.tighter,
    textTransform: brand.headingTransform,
  } as TextStyle,

} as const;

// ── Export ─────────────────────────────────────────────────────────────────────

export const typography = {
  ...base,
  presets: textStylePresets,
} as const;

export type Typography = typeof typography;
