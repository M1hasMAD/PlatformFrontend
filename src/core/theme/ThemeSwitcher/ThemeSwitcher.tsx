import React from 'react';

import Icon from '@/ui/Icon';

import { useTheme } from '../ThemeProvider';
import { THEMES } from '../themes';

import styles from './styles.module.css';

const ThemeSwitcher = () => {
    const { theme, setTheme } = useTheme();

    const handleChange = () => {
        const selectedTheme = theme === THEMES.light ? THEMES.dark : THEMES.light;
        setTheme(selectedTheme);
    };

    return (
        <div className={styles.container}>
            <input 
                type="checkbox"
                id="theme-switch"
                className={styles.checkbox}
                checked={theme === THEMES.dark}
                onChange={handleChange}
            />
            <label htmlFor="theme-switch" className={styles.checkboxLabel}>
                <Icon name='moon' size='extraSmall' className={styles.icon} />
                <Icon name='sun' size='extraSmall' className={styles.icon} />

                <span className={styles.ball}></span>
            </label>
        </div>
    );
};

export default ThemeSwitcher;