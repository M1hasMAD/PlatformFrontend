export const BUTTON_VARIANTS = {
    primary: 'primary',
    secondary: 'secondary',
    critical: 'critical',
} as const;

export type ButtonVariantsType = keyof typeof BUTTON_VARIANTS;

export const BUTTON_SIZES = {
    large: 'large',
    medium: 'medium',
    small: 'small',
} as const;

export type ButtonSizesType = keyof typeof BUTTON_SIZES;