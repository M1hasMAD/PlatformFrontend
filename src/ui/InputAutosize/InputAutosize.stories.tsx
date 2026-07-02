import React from 'react';
import { Meta, StoryFn } from '@storybook/react';

import { TEXT_VARIANTS } from '@/ui/Text/types';
import { HEADING_TYPES } from '@/ui/InputAutosize/types';
import InputAutosize from './InputAutosize';

export default {
    title: 'InputAutosize',
    component: InputAutosize,
    argTypes: {
        isAutofocused: { control: 'boolean' },
        variant: {
            options: [...Object.keys(HEADING_TYPES), ...Object.keys(TEXT_VARIANTS)],
            control: { type: 'radio' },
        },
        value: { control: 'text' }
    }
} as Meta<typeof InputAutosize>;

const Template: StoryFn<typeof InputAutosize> = (args: any) => {
    const [value, setValue] = React.useState<string>(() => args.value);

    return (
        <InputAutosize {...args} value={value} onChange={(value: string) => setValue(value)}/>
    );
};

export const AutosizeComponent = Template.bind({});
AutosizeComponent.args = {
    value: 'Test inputAutosize',
    isAutofocused: true,
    variant: HEADING_TYPES.h1
};
