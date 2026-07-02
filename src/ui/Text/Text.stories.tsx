import React from 'react';
import { Meta, StoryFn } from '@storybook/react';

import Text from '../Text/Text';
import { TEXT_COLORS, TEXT_VARIANTS, TextVariantsType } from './types';

export default {
    title: 'Typography/Text',
    component: Text,
    parameters: {
        layout: 'fullscreen',
    },
    argTypes: {
        color: {
            options: Object.keys(TEXT_COLORS),
            control: {
                type: 'select'
            }
        }
    },
} as Meta<typeof Text>;

type DataType = {
    content: string,
    variant: TextVariantsType
};

const TEXT_DATA: Array<DataType> = [
    {
        content: 'Example Text subtitleBig',
        variant: TEXT_VARIANTS.subtitleBig
    },
    {
        content: 'Example Text subtitleMedium',
        variant: TEXT_VARIANTS.subtitleMedium
    },
    {
        content: 'Example Text subtitleSmall',
        variant: TEXT_VARIANTS.subtitleSmall
    },
    {
        content: 'Example Text subtitleLittle',
        variant: TEXT_VARIANTS.subtitleLittle
    },
    {
        content: 'Example Text bodyLarge',
        variant: TEXT_VARIANTS.bodyLarge
    },
    {
        content: 'Example Text bodyBig',
        variant: TEXT_VARIANTS.bodyBig
    },
    {
        content: 'Example Text bodyMedium',
        variant: TEXT_VARIANTS.bodyMedium
    },
    {
        content: 'Example Text bodySmall',
        variant: TEXT_VARIANTS.bodySmall
    },
    {
        content: 'Example Button small ',
        variant: TEXT_VARIANTS.small
    },
    {
        content: 'Example Button little',
        variant: TEXT_VARIANTS.little
    },
];

const TemplateSelected: StoryFn<typeof Text> = (args) => {
    return (
        <>
            {TEXT_DATA.map((obj, i) => <Text variant={obj.variant} key={i} {...args} >{ obj.content }</Text>)}
        </>
    );
};

export const TextComponent = TemplateSelected.bind({});
TextComponent.args = {
    color: TEXT_COLORS.primary
};