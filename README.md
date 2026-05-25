# Design System Tokens

Source files: [`typography.ts`](./typography.ts) · [`colors.ts`](./colors.ts) · [`effects.ts`](./effects.ts) · [`layout.ts`](./layout.ts)

---

## Rebranding

Each file has a `brand` block at the top. **Edit only that block** — all tokens derive from it automatically.

### Swap colors

```ts
// colors.ts
export const brand = {
  primary:   '#1A1209',  // warm espresso — drives all neutral surfaces + text
  secondary: '#C84B31',  // terracotta   — links, buttons, focus rings
  tertiary:  '#2E6B8A',  // ocean blue   — charts, tags, decorative
};
```

Scale steps recalculate via: `result = round(base × opacity + 255 × (1 − opacity))`

### Swap typography

```ts
// typography.ts
export const brand = {
  fontBody:         'DM Sans, system-ui, sans-serif',
  fontHeading:      'Frank Ruhl Libre, serif',
  headingTransform: 'none',      // 'none' | 'capitalize' | 'uppercase' | 'lowercase'
  headingWeight:    600,         // 400 | 450 | 500 | 600 | 700
};
```

All 15 presets (body + heading families) update from these four values.

### Tint shadows

Shadows default to pure black (`rgba(0,0,0,…)`) — no recalculation needed on rebrand. To tint:

```ts
// effects.ts
export const brand = { shadowRgb: '43, 26, 14' }; // e.g. warm espresso
// then replace rgba(0,0,0, → rgba(43,26,14, in the shadows object below
```

---

## Typography

Brand config in `typography.ts` — change `fontBody`, `fontHeading`, `headingTransform`, or `headingWeight` and all presets update automatically.

### Font Size

| Token | rem      | px |
|-------|----------|----|
| `2xs` | 0.5rem   |  8 |
| `xs`  | 0.625rem | 10 |
| `sm`  | 0.75rem  | 12 |
| `md`  | 0.875rem | 14 |
| `lg`  | 1rem     | 16 |
| `xl`  | 1.125rem | 18 |
| `2xl` | 1.25rem  | 20 |
| `3xl` | 1.5rem   | 24 |
| `4xl` | 1.875rem | 30 |
| `5xl` | 2.25rem  | 36 |
| `6xl` | 3rem     | 48 |
| `7xl` | 3.75rem  | 60 |

### Font Weight

| Token      | Value |
|------------|-------|
| `regular`  | 400   |
| `book`     | 450   |
| `medium`   | 500   |
| `semibold` | 600   |
| `bold`     | 700   |

### Line Height

| Token        | Value |
|--------------|-------|
| `compressed` | 0.9   |
| `none`       | 1.0   |
| `tight`      | 1.1   |
| `snug`       | 1.2   |
| `normal`     | 1.3   |
| `relaxed`    | 1.4   |
| `loose`      | 1.6   |

### Letter Spacing

| Token     | Value   |
|-----------|---------|
| `tight`   | -0.01em |
| `tighter` | -0.02em |

### Presets — Body Family

| Preset    | px | Weight  | Line Height  |
|-----------|----|---------|--------------|
| `micro`   |  8 | medium  | none (1.0)   |
| `fine`    | 10 | medium  | none (1.0)   |
| `caption` | 12 | medium  | relaxed (1.4)|
| `bodySm`  | 14 | regular | loose (1.6)  |
| `body`    | 16 | regular | loose (1.6)  |
| `labelSm` | 14 | medium  | normal (1.3) |
| `label`   | 16 | medium  | normal (1.3) |

### Presets — Heading Family

| Preset       | px | Line Height      | Letter Spacing |
|--------------|----|------------------|----------------|
| `titleSm`    | 16 | normal (1.3)     | —              |
| `title`      | 18 | normal (1.3)     | —              |
| `titleLg`    | 20 | normal (1.3)     | —              |
| `headlineSm` | 24 | snug (1.2)       | -0.01em        |
| `headline`   | 30 | snug (1.2)       | -0.01em        |
| `headlineLg` | 36 | tight (1.1)      | -0.01em        |
| `displaySm`  | 48 | compressed (0.9) | -0.02em        |
| `display`    | 60 | compressed (0.9) | -0.02em        |

---

## Color

Three-scale system (`primary` / `secondary` / `tertiary`). Each step = base color blended onto white at that opacity.

### Primary Scale — `#0C0F24` (dark navy · neutral/surface)

| Step |    Hex    | Opacity |
|------|-----------|---------|
| 900  | `#0C0F24` | 100%    |
| 800  | `#24273A` |  90%    |
| 700  | `#3D3F50` |  80%    |
| 600  | `#555766` |  70%    |
| 500  | `#6D6F7C` |  60%    |
| 400  | `#9E9FA7` |  40%    |
| 300  | `#B6B7BD` |  30%    |
| 200  | `#CECFD3` |  20%    |
| 100  | `#E7E7E9` |  10%    |
|  50  | `#F3F3F4` |   5%    |
|  25  | `#F8F8F8` |   3%    |
|   0  | `#FFFFFF` |   0%    |

### Secondary Scale — `#1B489B` (royal blue · action)

| Step |    Hex    | Opacity |
|------|-----------|---------|
| 900  | `#1B489B` | 100%    |
| 800  | `#325AA5` |  90%    |
| 700  | `#496DAF` |  80%    |
| 600  | `#5F7FB9` |  70%    |
| 500  | `#7691C3` |  60%    |
| 400  | `#A4B6D7` |  40%    |
| 300  | `#BBC8E1` |  30%    |
| 200  | `#D1DAEB` |  20%    |
| 100  | `#E8EDF5` |  10%    |
|  50  | `#F4F6FA` |   5%    |
|  25  | `#F8FAFC` |   3%    |

### Tertiary Scale — `#6D071A` (burgundy · accent)

| Step |    Hex    | Opacity |
|------|-----------|---------|
| 900  | `#6D071A` | 100%    |
| 800  | `#7C2031` |  90%    |
| 700  | `#8A3948` |  80%    |
| 600  | `#99515F` |  70%    |
| 500  | `#A76A76` |  60%    |
| 400  | `#C59CA3` |  40%    |
| 300  | `#D3B5BA` |  30%    |
| 200  | `#E2CDD1` |  20%    |
| 100  | `#F0E6E8` |  10%    |
|  50  | `#F8F3F4` |   5%    |
|  25  | `#FBF8F8` |   3%    |

### Status Colors

| Status    | Variant   |    Hex    |
|-----------|-----------|-----------|
| `success` | DEFAULT   | `#10B981` |
|           | surface   | `#E0FAF1` |
|           | text      | `#0B6547` |
| `error`   | DEFAULT   | `#EF4444` |
|           | surface   | `#FEE7E7` |
|           | text      | `#770D0D` |
| `warning` | DEFAULT   | `#F59E0B` |
|           | surface   | `#FEF3C7` |
|           | text      | `#78350F` |

### UI Tokens

Components import from `tokens`, not raw scale steps.

| Token             |    Hex    | Source          |
|-------------------|-----------|:---------------:|
| `background`      | `#FFFFFF` | primary · 0     |
| `surface`         | `#F3F3F4` | primary · 50    |
| `surfaceHover`    | `#E7E7E9` | primary · 100   |
| `surfaceActive`   | `#CECFD3` | primary · 200   |
| `surfaceElevated` | `#FFFFFF` | primary · 0     |
| `border`          | `#E7E7E9` | primary · 100   |
| `borderStrong`    | `#CECFD3` | primary · 200   |
| `borderFocus`     | `#1B489B` | secondary · 900 |
| `textPrimary`     | `#0C0F24` | primary · 900   |
| `textSecondary`   | `#6D6F7C` | primary · 500   |
| `textDisabled`    | `#9E9FA7` | primary · 400   |
| `textInverse`     | `#FFFFFF` | primary · 0     |
| `textLink`        | `#1B489B` | secondary · 900 |

---

## Effects

### Shadows

| Token   | CSS value |
|---------|-----------|
| `xs`    | `0 1px 2px rgba(0,0,0,0.04)` |
| `sm`    | `0 1px 3px rgba(0,0,0,0.06), 0 1px 2px rgba(0,0,0,0.04)` |
| `md`    | `0 4px 12px rgba(0,0,0,0.07), 0 2px 4px rgba(0,0,0,0.04)` |
| `lg`    | `0 10px 25px rgba(0,0,0,0.08), 0 4px 8px rgba(0,0,0,0.05)` |
| `xl`    | `0 20px 40px rgba(0,0,0,0.10), 0 8px 16px rgba(0,0,0,0.07)` |
| `sheet` | `0 -12px 32px rgba(0,0,0,0.06)` |

### Backdrop Blur

Use as `backdrop-filter: blur(${backdropBlur.md}px)`.

| Token | Value |
|-------|-------|
| `sm`  | 4px   |
| `md`  | 8px   |
| `lg`  | 16px  |
| `xl`  | 24px  |

---

## Layout

### Space

Base unit = 4px. Use for padding, gap, margin.

| Token | px |
|-------|----|
| `0`   |  0 |
| `2`   |  2 |
| `4`   |  4 |
| `6`   |  6 |
| `8`   |  8 |
| `10`  | 10 |
| `12`  | 12 |
| `14`  | 14 |
| `16`  | 16 |
| `20`  | 20 |
| `24`  | 24 |
| `28`  | 28 |
| `32`  | 32 |
| `40`  | 40 |
| `48`  | 48 |
| `56`  | 56 |
| `64`  | 64 |
| `80`  | 80 |
| `96`  | 96 |

### Size

Component heights/widths — buttons, inputs, icons, avatars.

| Token | px |
|-------|----|
| `xs`  | 24 |
| `sm`  | 32 |
| `md`  | 40 |
| `lg`  | 48 |
| `xl`  | 56 |

### Radius

| Token  | px   |
|--------|------|
| `none` |    0 |
| `sm`   |    4 |
| `md`   |    8 |
| `lg`   |   12 |
| `xl`   |   16 |
| `2xl`  |   20 |
| `3xl`  |   24 |
| `full` | 9999 |

### Z-Index

| Token      | Value |
|------------|-------|
| `sub`      |    -1 |
| `base`     |     0 |
| `raised`   |     1 |
| `dropdown` |   100 |
| `sticky`   |   200 |
| `overlay`  |   300 |
| `modal`    |   600 |
| `toast`    |   700 |
| `tooltip`  |   800 |
| `top`      |   900 |
| `max`      |  1100 |
