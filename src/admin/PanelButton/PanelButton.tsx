import React from 'react';
import classNames from 'classnames';

import Text, {TEXT_VARIANTS} from '@/ui/Text';
import Icon, { IconNameType } from '@/ui/Icon';

import styles from './styles.module.css';

type Props = {
    variant: Extract<IconNameType, 'edit' | 'trash' | 'yey' | 'yeySlash'>;
    title: string;
    className?: string;
    onClick: () => void;
};

const PanelButton = ({variant, title, className, onClick}: Props) => {
    return (
        <button type="button" className={classNames(styles.panelButton, className)} onClick={onClick}>
            <Icon name={variant} size='extraSmall' className={styles.icon} />
            <Text variant={TEXT_VARIANTS.subtitleLittle}>{title}</Text>
        </button>
    );
};

export default PanelButton;