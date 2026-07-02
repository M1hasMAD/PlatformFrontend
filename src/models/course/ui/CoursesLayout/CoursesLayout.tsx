import React from 'react';

import GridContainer from '@/ui/GridContainer';
import GridItem from '@/ui/GridItem';

import styles from './styles.module.css';

type Props = {
    teaser: React.ReactNode;
    children: React.ReactNode;
};

const CoursesLayout = ({ teaser, children }: Props) => {
    return (
        <GridContainer>
            <GridItem span={12} className={styles.teaserWrap}>
                {teaser}
            </GridItem>
            
            <GridItem span={12} className={styles.coursesWrap}>
                {children}
            </GridItem>
        </GridContainer>
    );
};

export default CoursesLayout;