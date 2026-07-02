import React from 'react';
import { Meta, StoryFn } from '@storybook/react';

import Button from './Button';
import { BUTTON_SIZES, BUTTON_VARIANTS } from './types';

export default {
    title: 'Button',
    component: Button,
    parameters: {
        layout: 'fullscreen',
    },
    argTypes: {
        text: {},
        variant: {
            options: Object.keys(BUTTON_VARIANTS),
            control: {
                type: 'select',
            },
        },
        size: {
            options: Object.keys(BUTTON_SIZES),
            control: {
                type: 'select',
            },
        },
        href: {},
        isDisabled: {}
    },
} as Meta<typeof Button>;

const Template: StoryFn<typeof Button> = (args) => {
    return (
        <Button
            text={args.text}
            variant={args.variant}
            size={args.size}
            href={args.href}
            startIcon={args.startIcon}
            endIcon={args.endIcon}
            isDisabled={args.isDisabled}
        />
    );
};

export const ButtonComponent = Template.bind({});

ButtonComponent.args = {
    text: 'Continue to Discord',
    variant: BUTTON_VARIANTS.primary,
    size: BUTTON_SIZES.large,
    startIcon: undefined,
    endIcon: undefined,
    isDisabled: false,
    href: 'https//vk.com'
};
