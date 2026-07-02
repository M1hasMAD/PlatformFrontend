import React, { ReactNode } from 'react';
import classNames from 'classnames';

import styles from './styles.module.css';

type Props = {
    span: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12;
    alignX?: 'left' | 'center' | 'right';
    alignY?: 'top' | 'center' | 'bottom';
    children?: ReactNode;
    className?: string;
    onClick?: () => void;
};

const GridItem = ({ span, alignX, alignY, children, className, onClick }: Props) => {
    return (
        <div className={classNames(styles.gridItem, className, {
            [styles[`align-x-${alignX}`]]: alignX,
            [styles[`align-y-${alignY}`]]: alignY,
        })} style={{ gridColumn: `span ${span}` }} onClick={onClick}>
            {children}
        </div>
    );
};

export default GridItem;