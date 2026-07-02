import React from 'react';
import { useMediaQuery } from 'react-responsive';

import Heading from '@/ui/Heading';
import Text from '@/ui/Text';
import LessonHeaderLayout from '../../ui/LessonHeaderLayout';

import styles from './styles.module.css';

type Props = {
    title: string;
    description?: string | null;
};

const LessonHeaderView = ({ title, description }: Props) => {
    const isMobile = useMediaQuery({ query: '(max-width: 767px)' }); // @todo: move to custom hook
    const headingLevel = isMobile ? 4 : 1;

    return (
        <LessonHeaderLayout 
            title={<Heading level={headingLevel} className={styles.heading}>{title}</Heading>} 
            description={description && !isMobile && <Text variant={'bodyBig'}>{description}</Text>} 
        />
    );
};

export default LessonHeaderView;
