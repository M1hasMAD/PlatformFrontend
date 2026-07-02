import React from 'react';
import { StoryFn, Meta } from '@storybook/react';

import Tabs from './Tabs';

import StoryWrap from '../StoryWrap';

export default {
    title: 'Tabs',
    component: Tabs,
    parameters: {
        layout: 'fullscreen',
    },
} as Meta<typeof Tabs>;

const Template: StoryFn<typeof Tabs> = () => {
    const [activeIndex, setActiveIndex] = React.useState(0);

    const handleChange = (index: number) => {
        setActiveIndex(index);
    };

    return (
        <StoryWrap>
            <Tabs activeIndex={activeIndex} onChange={handleChange}>
                <Tabs.Tab index={0}> One </Tabs.Tab>
                <Tabs.Tab index={1}> Two </Tabs.Tab>
                <Tabs.Tab index={2}> Three </Tabs.Tab>
            </Tabs>
            <Tabs.TabContent activeIndex={activeIndex} index={0}>
                one
            </Tabs.TabContent>
            <Tabs.TabContent activeIndex={activeIndex} index={1}>
                two
            </Tabs.TabContent>
            <Tabs.TabContent activeIndex={activeIndex} index={2}>
                three
            </Tabs.TabContent>
        </StoryWrap>
    );
};

export const TabsComponent = Template.bind({});
TabsComponent.args = {};
