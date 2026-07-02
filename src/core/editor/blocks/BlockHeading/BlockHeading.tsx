import React, { ReactNode } from 'react';

import Heading from '@/ui/Heading/Heading';
import { type HeadingLevelType } from '@/ui/Heading/types';

import styles from './styles.module.css';

type Props = {
    children: ReactNode;
    level: HeadingLevelType;
}

const BlockHeading = ({ children, level }: Props) => {
    return <Heading level={level} className={styles.heading}>{children}</Heading>;
};

export default BlockHeading;