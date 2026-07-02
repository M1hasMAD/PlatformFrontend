
export const LIST_STYLES = {
    ordered: 'ordered',
    unordered: 'unordered',
} as const;

export type ListStyleType = keyof typeof LIST_STYLES;