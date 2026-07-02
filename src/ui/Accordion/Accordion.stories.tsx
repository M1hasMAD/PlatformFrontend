import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import { faker } from '@faker-js/faker';

import Accordion from './Accordion';
import Text from '../Text/Text';

export default {
    title: 'Accordion',
    component: Accordion,
    parameters: {
        layout: 'fullscreen',
    },
} as Meta<typeof Accordion>;

const Template: StoryFn<typeof Accordion> = (args) => {
    const [isExpanded, setIsExpanded] = React.useState<boolean>(false);

    return (
        <Accordion 
            {...args}
            isExpanded={isExpanded}
            onChange={() => setIsExpanded(!isExpanded)}
        >
            <Text>{faker.lorem.paragraph()}</Text>
        </Accordion>
    );
};

export const AccordionSimpleComponent = Template.bind({});

AccordionSimpleComponent.args = {
    summary: <Text>{faker.lorem.sentence()}</Text>,
};

const TemplateSelected: StoryFn<typeof Accordion> = (args) => {
    const [expandedKey, setExpandedKey] = React.useState<number | null>(null);
    
    const accordionData = [
        {
            content: faker.lorem.paragraph()
        },
        {
            content: faker.lorem.paragraph()
        },
        {
            content: faker.lorem.paragraph()
        }
    ];

    const handleChange = (index: number) => {
        if (index === expandedKey) {
            setExpandedKey(null);
            return;
        } 
        setExpandedKey(index);
    };

    return (
        <>
            {accordionData.map((item, index) => (
                <Accordion
                    {...args}
                    key={index}
                    isExpanded={index === expandedKey}
                    onChange={() => handleChange(index)}
                >
                    <Text>{item.content}</Text>
                </Accordion>
            ))}
        </>
    );
};

export const AccordionSelectedComponent = TemplateSelected.bind({});
AccordionSelectedComponent.args = {
    summary: <Text>{faker.lorem.sentence()}</Text>
};