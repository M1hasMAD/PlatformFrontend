import React from 'react';
import classNames from 'classnames';

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
    faPen,
    faTrashCan,
    faArrowRight,
    faDownload,
    faFile,
    faChevronDown,
    faPlus,
    faCalendar,
    faClock,
    faCircleExclamation,
    faCircleCheck,
    faTriangleExclamation,
    faGripVertical,
    faSun,
    faMoon,
    faRightFromBracket,
    faCirclePlay,
    faEye,
    faEyeSlash,
    faLink,
    faBars,
    faClose
} from '@fortawesome/free-solid-svg-icons';
import { faDiscord } from '@fortawesome/free-brands-svg-icons';

import styles from './styles.module.css';

export const ICONS = {
    discord: faDiscord,
    arrowDown: faChevronDown,
    warning: faTriangleExclamation,
    success: faCircleCheck,
    error: faCircleExclamation,
    plus: faPlus,
    menu: faGripVertical,
    datepicker: faCalendar,
    timeclock: faClock,
    file: faFile,
    download: faDownload,
    arrowRight: faArrowRight,
    edit: faPen,
    trash: faTrashCan,
    sun: faSun,
    moon: faMoon,
    logout: faRightFromBracket,
    circlePlay: faCirclePlay,
    close: faClose,
    yey: faEye,
    yeySlash: faEyeSlash,
    link: faLink,
    bars: faBars
} as const;

export const ICONS_SIZES = {
    large: 'large',
    normal: 'normal',
    small: 'small',
    extraSmall: 'extraSmall',
} as const;

export type IconSizeType = keyof typeof ICONS_SIZES;
export type IconNameType = keyof typeof ICONS;

type Props = {
    name: IconNameType;
    className?: string;
    size?: IconSizeType;
};

const Icon = ({ name, size = ICONS_SIZES.normal, className }: Props) => {
    return <FontAwesomeIcon className={classNames(styles.icon, styles[size], className)} icon={ICONS[name]} />;
};

export default Icon;
