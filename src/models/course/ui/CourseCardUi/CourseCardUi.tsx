/* eslint-disable @next/next/no-img-element */
import React, { useEffect, useState } from 'react';
import { useTranslation } from 'next-i18next';
import { useMediaQuery } from 'react-responsive';

import Heading from '@/ui/Heading';
import Text, { TEXT_VARIANTS } from '@/ui/Text';
import Paper from '@/ui/Paper';
import Icon from '@/ui/Icon';

import styles from './styles.module.css';
import { useUserContext } from '@/models/currentUser/CurrentUserProvider';

type Props = {
    title: string;
    description?: string | null;
    thumbnail?: string | null;
    isEnrolled?: boolean;
    isFree?: boolean;
};

const CourseCardUi = ({ title, description, thumbnail, isEnrolled = false, isFree = false }: Props) => {
    const isMobile = useMediaQuery({ query: '(max-width: 767px)' });
    const { t } = useTranslation('course');

    const { isAdmin } = useUserContext();
    const [text, setText] = useState(isEnrolled ? t('COURSE_CONTINUE_TEXT') : t('COURSE_ENROLL_TEXT'));

    useEffect(() => {
        isAdmin && setText(t('COURSE_CONTINUE_TEXT'));
    }, [isAdmin]);
    
    if (isMobile) {
        return (
            <Paper className={styles.courseCardMobile}>
                <div className={styles.courseCardContentMobile}>
                    <Text variant={TEXT_VARIANTS.small} className={styles.courseCardTitle}>{title}</Text>
                    {thumbnail && <img src={thumbnail} className={styles.courseCardImageMobile} />}
                </div>
                <div className={styles.courseCardActionWrapMobile}>
                    <Icon name='circlePlay' className={styles.courseCardActionIcon} />
                    <Text variant={TEXT_VARIANTS.subtitleSmall}> {text} </Text>
                </div>
            </Paper>
        );
    }

    return (
        <Paper className={styles.courseCard}>
            <div className={styles.courseCardContent}>
                {isFree && (
                    <div className={styles.courseCardChip}>
                        <Text variant='subtitleSmall' color='orange'>
                            {t('COURSE_FREE_TEXT')}
                        </Text>
                    </div>
                )}

                <Heading level={2}>{title}</Heading>
                {description && <Text className={styles.courseCardDescription} >{description}</Text>}

                <div className={styles.courseCardActionWrap}>
                    <Icon name='circlePlay' className={styles.courseCardActionIcon} />
                    {text}
                </div>
            </div>
            <div className={styles.courseCardImageWrap} style={{ backgroundImage: `url(${thumbnail})` }} />
        </Paper>
    );
};

export default CourseCardUi;