import React, {useEffect, useState} from 'react';
import { useTheme as useNextTheme } from 'next-themes';
import { ThemeProvider as NextThemeProvider } from 'next-themes';

import { THEMES } from '../themes';

type ThemeType = keyof typeof THEMES;

type Props = {
    children: React.ReactNode;
}

const ThemeProvider = ({children}: Props) => {
    return (
        <NextThemeProvider defaultTheme={THEMES.light} enableSystem={false}>
            {children}
        </NextThemeProvider>
    );
};

export const useTheme = () => {
    const nextTheme = useNextTheme();
    const [currentTheme, setCurrentTheme] = useState<ThemeType>(THEMES.light);

    useEffect(() => {
        setCurrentTheme(nextTheme.theme as ThemeType);
    }, [nextTheme.theme]);

    const setTheme = (value: ThemeType) => {
        nextTheme.setTheme(value);
        setCurrentTheme(value);
    };

    return {
        theme: currentTheme,
        setTheme: setTheme
    };
};

export default ThemeProvider;
