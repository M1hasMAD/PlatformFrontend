import React from 'react';
import { Meta, Story } from '@storybook/react';
import Button from '@mui/material/Button';

import { useNotification } from '../NotificationProvider';
import { NOTIFICATION_VARIANTS, NotificationVariantsType } from '@/core/notification/types';

export default {
    title: 'Notification/Notification',
    argTypes: {
        variant: {
            options: [...Object.keys(NOTIFICATION_VARIANTS)],
            control: { type: 'radio' },
        },
    }
} as Meta;

type Props = {
    variant: NotificationVariantsType
}
const Template: Story<Props> = (args: Props) => {
    const { showNotification } = useNotification();

    const handleClick = () => {
        showNotification({
            variant: args.variant,
            title: 'Title',
            description: 'Hello ' + args.variant,
        });
    };

    return (
        <Button variant="outlined" onClick={handleClick}>
            Show notification
        </Button>
    );
};

export const Notification = Template.bind({});
Notification.args = {
    variant: NOTIFICATION_VARIANTS.success
};
