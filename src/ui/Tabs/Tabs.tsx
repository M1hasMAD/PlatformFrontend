import React from 'react';
import classNames from 'classnames';
import { default as MuiTabs } from '@mui/material/Tabs';
import { default as MuiTab } from '@mui/material/Tab';
import { useMediaQuery } from 'react-responsive';

import styles from './styles.module.css';

type TabsProps = {
    children: React.ReactNode;
    activeIndex: number;
    onChange: (index: number) => void;
    className?: string;
};

type TabProps = {
    children: React.ReactNode;
    index: number;
};

type TabContentProps = {
    children?: React.ReactNode;
    index: number;
    activeIndex: number;
};

const Tabs = ({ children, onChange, activeIndex, className }: TabsProps) => {
    const isMobile = useMediaQuery({ query: '(max-width: 767px)' });
    const handleChange = (
        _: React.SyntheticEvent,
        index: number
    ) => {
        onChange(index);
    };

    return (
        <MuiTabs
            value={activeIndex}
            onChange={handleChange}
            className={classNames(styles.tabs, className)}
            centered={isMobile}
            classes={{
                indicator: styles.indicator
            }}
        >
            {children}
        </MuiTabs>
    );
};

const Tab = ({ children, index, ...other }: TabProps) => {
    return (
        <MuiTab
            label={children}
            className={styles.tab}
            disableRipple
            id={`tab-${index}`}
            {...other}
        />
    );
};

const TabContent = ({ children, activeIndex, index }: TabContentProps) => {
    return (
        <div
            role="tabpanel"
            hidden={activeIndex !== index}
            id={`tab-content-${index}`}
        >
            {activeIndex === index && <>{children}</>}
        </div>
    );
};

Tabs.Tab = Tab;
Tabs.TabContent = TabContent;

export default Tabs;
