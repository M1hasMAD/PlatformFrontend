import React from 'react';
import classNames from 'classnames';

import styles from './styles.module.css';

type Props = {
    isActive: boolean;
    controls?: React.ReactNode;
    children: React.ReactNode;
};

const EditingShell = ({ controls, children, isActive }: Props) => {
    return (
        <div className={classNames(styles.editingShell, { [styles['active']]: isActive })} >
            {controls && (<div className={styles.controls}>{controls}</div>)}
            {children}
        </div>
    );
};

export default EditingShell;
