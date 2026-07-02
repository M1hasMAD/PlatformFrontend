import React from 'react';
import { Snackbar } from '@mui/material';
import { NotificationVariantsType } from '@/core/notification/types';

import NotificationAlert from '../NotificationAlert';

type Props = {
    title: string;
    description: string;
    variant: NotificationVariantsType;
    onClose: () => void;
}
const NotificationBar = ({description, title, variant, onClose}: Props) => {

    return (
        <Snackbar
            open
            autoHideDuration={2500}
            onClose={onClose}
        >
            <div>
                <NotificationAlert variant={variant} title={title} description={description} />
            </div>
        </Snackbar>
    );
};

export default NotificationBar;
