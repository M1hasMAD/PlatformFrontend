import React from 'react';
import { default as MuiPopover }  from '@mui/material/Popover';

import styles from './styles.module.css';

type positionOrigin = {
    vertical: 'bottom' | 'center' | 'top',
    horizontal: 'left' | 'center' | 'right',
}

type Props = {
    isOpen: boolean;
    children: React.ReactNode;
    anchorEl: HTMLElement | null;
    onClose: () => void;
    anchorOrigin?: positionOrigin;
    transformOrigin?: positionOrigin;
};

const Popover = ({ 
    children, 
    isOpen, 
    anchorEl, 
    onClose, 
    anchorOrigin = {
        vertical: 'bottom',
        horizontal: 'left',
    },
    transformOrigin = {
        vertical: 'top',
        horizontal: 'left',
    }
}: Props) => {
    return (
        <MuiPopover
            open={isOpen}
            anchorEl={anchorEl}
            anchorOrigin={anchorOrigin}
            transformOrigin={transformOrigin}
            className={styles.popover}
            onClose={onClose}
        >
            {children}
        </MuiPopover>
    );
};

export default Popover;
