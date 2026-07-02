// heading uses the level<number> variable to determine which kind to use from h1, h2 ... h5.
// Input autosize requires a clear indication of the type of text used
export const HEADING_TYPES = {
    h1: 'h1',
    h2: 'h2',
    h3: 'h3',
    h4: 'h4',
    h5: 'h5'
} as const;

export type HeadingTypes = keyof typeof HEADING_TYPES;