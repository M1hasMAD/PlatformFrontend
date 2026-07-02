export const TEXT_VARIANTS = {
    subtitleBig: 'subtitleBig',
    subtitleMedium: 'subtitleMedium',
    subtitleSmall: 'subtitleSmall',
    subtitleLittle: 'subtitleLittle',

    bodyLarge: 'bodyLarge',
    bodyBig: 'bodyBig',
    bodyMedium: 'bodyMedium',
    bodySmall: 'bodySmall',

    small: 'small',
    little: 'little',
} as const;

export type TextVariantsType = keyof typeof TEXT_VARIANTS;

export const TEXT_COLORS = {
    inherit: 'inherit',
    primary: 'primary',
    secondary: 'secondary',
    tertiary: 'tertiary',
    error: 'error',
    warning: 'warning',
    success: 'success',
    orange: 'orange',
} as const;

export type TextColorsType = keyof typeof TEXT_COLORS;
