import React from 'react';

import Icon, { IconNameType } from '@/ui/Icon';

import styles from './styles.module.css';

type Props = {
    attrs?: any;
    variant: Extract<IconNameType, 'plus' | 'menu'>;
    onClick: (e: React.MouseEvent<HTMLElement>) => void;
};

const ControlBtn = ({ variant, attrs, onClick }: Props) => {
    return (
        <div
            {...attrs}
            className={styles.controlBtn}
            onClick={(e) => onClick(e)}
        >
            <Icon size='extraSmall' name={variant} />
        </div>
    );
};

export default ControlBtn;
