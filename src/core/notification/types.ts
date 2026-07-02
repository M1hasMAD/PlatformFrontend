export const NOTIFICATION_VARIANTS = {
    success: 'success',
    warning: 'warning',
    error: 'error',
} as const;

export type NotificationVariantsType = keyof typeof NOTIFICATION_VARIANTS;
