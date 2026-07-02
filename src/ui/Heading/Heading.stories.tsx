import React from 'react';
import { Meta, StoryFn } from '@storybook/react';

import Heading from './Heading';
import { HeadingLevelType } from '@/ui/Heading/types';

export default {
    title: 'Typography/Heading',
    component: Heading,
    parameters: {
        layout: 'fullscreen',
    }
} as Meta<typeof Heading>;

type DataType = {
    level: HeadingLevelType,
    content: string,
}
const DATA_HEADING: Array<DataType> = [
    {
        content: 'Example Text heading level 1',
        level: 1
    },
    {
        content: 'Example Text heading level 2',
        level: 2
    },
    {
        content: 'Example Text heading level 3',
        level: 3
    },
    {
        content: 'Example Text heading level 4',
        level: 4
    },
    {
        content: 'Example Text heading level 5',
        level: 5
    },
];
const Template: StoryFn<typeof Heading> = (args) => <>
    {DATA_HEADING.map((obj, i) => <Heading {...args} level={obj.level} key={i}>{obj.content}</Heading>)}
</>;

export const HeadingComponent = Template.bind({});
HeadingComponent.args = {};
