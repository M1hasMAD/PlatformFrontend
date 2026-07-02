import React from 'react';
import Link from 'next/link';

import Text, { TEXT_COLORS, TEXT_VARIANTS } from '../Text';
import Icon, { IconNameType, ICONS_SIZES } from '../Icon';

import {
    ButtonVariantsType,
    ButtonSizesType,
    BUTTON_SIZES,
    BUTTON_VARIANTS,
} from './types';

import classNames from 'classnames';
import styles from './styles.module.css';

const BUTTON_DEFAULT_PARAMS = {
    [BUTTON_SIZES.large]: {
        iconSize: ICONS_SIZES.normal,
        textStyle: TEXT_VARIANTS.subtitleBig,
    },
    [BUTTON_SIZES.medium]: {
        iconSize: ICONS_SIZES.small,
        textStyle: TEXT_VARIANTS.small,
    },
    [BUTTON_SIZES.small]: {
        iconSize: ICONS_SIZES.extraSmall,
        textStyle: TEXT_VARIANTS.little,
    },
};

type Props = {
    text: string;
    variant: ButtonVariantsType;
    size: ButtonSizesType;
    onClick?: (e: React.MouseEvent<HTMLElement>) => void;
    href?: string;
    startIcon?: IconNameType;
    endIcon?: IconNameType;
    isDisabled?: boolean;
    className?: string;
};

export const Button = ({
    text,
    variant = BUTTON_VARIANTS.primary,
    size = BUTTON_SIZES.medium,
    onClick,
    href,
    startIcon,
    endIcon,
    isDisabled,
    className,
}: Props) => {
    const { iconSize, textStyle } = BUTTON_DEFAULT_PARAMS[size];

    const buttonContent = (
        <>
            {startIcon && (
                <Icon
                    name={startIcon}
                    size={iconSize}
                    className={styles.startIcon}
                />
            )}
            <Text
                variant={textStyle}
                color={TEXT_COLORS.inherit}
                className={styles.text}
            >
                {text}
            </Text>
            {endIcon && (
                <Icon
                    name={endIcon}
                    size={iconSize}
                    className={styles.endIcon}
                />
            )}
        </>
    );
    
    const buttonStyle = {
        className: classNames(
            styles.button,
            styles[variant],
            styles[size],
            { [styles.disabled]: isDisabled },
            className
        ),
    };

    if (href) {
        return (
            <Link href={href as string} {...buttonStyle}>
                {buttonContent}
            </Link>
        );
    }

    return (
        <button onClick={onClick} disabled={isDisabled} {...buttonStyle}>
            {buttonContent}
        </button>
    );
};

export default Button;
