import React from 'react';

import styles from './styles.module.css';

type Props = {
    children: React.ReactNode;
};

const SocialsLayout = ({children}: Props) => {
    return <div className={styles.socialsLayout}>{children}</div>;
};

export default SocialsLayout;
