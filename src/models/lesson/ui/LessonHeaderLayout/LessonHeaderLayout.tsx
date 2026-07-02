import React from 'react';

import GridContainer from '@/ui/GridContainer';
import GridItem from '@/ui/GridItem';

type Props = {
    title: React.ReactNode;
    description?: React.ReactNode;
};

const LessonHeaderLayout = ({ title, description }: Props) => {
    return (
        <GridContainer>
            <GridItem span={12}>
                { title }
                { description }
            </GridItem>
        </GridContainer>
    );
};

export default LessonHeaderLayout;