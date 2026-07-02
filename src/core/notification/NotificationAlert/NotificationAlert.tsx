import React from 'react';
import classNames from 'classnames';

import { NotificationVariantsType } from '@/core/notification/types';

import Icon from '@/ui/Icon';
import Text, {TEXT_COLORS} from '@/ui/Text';

import styles from './styles.module.css';

type Props = {
    variant: NotificationVariantsType;
    title: string;
    description: string;
};

const NotificationAlert = ({ variant, title, description }: Props) => {
    return (
        <div className={classNames(styles.notificationAlert, styles[variant])}>
            <Icon name={variant}/>
            <div className={styles.alertInfo}>
                <Text variant='subtitleBig' color={TEXT_COLORS.inherit}>{title}</Text>
                <Text variant='bodySmall' color={TEXT_COLORS.inherit}>{description}</Text>
            </div>
        </div>
    );
};

export default NotificationAlert;