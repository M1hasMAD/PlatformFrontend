import React from 'react';
import Image from 'next/image';
import classNames from 'classnames';

import styles from './styles.module.css';

type Props = {
    thumbnail?: string;
    children: React.ReactNode;
    wrapper?: (child: React.ReactNode) => React.ReactNode;
    controls?: React.ReactNode;
    isActive?: boolean;
    isPublished?: boolean;
    onClick?: () => void;
}

const CourseNavigationLessonItem = ({ thumbnail, children, wrapper, isActive, controls, isPublished = false, onClick }: Props) => {

    const markup = (
        <div
            className={classNames(styles.courseNavigationLessonItem, {
                [styles.active]: isActive,
                [styles.withControls]: controls,
                [styles.isUnpublished]: !isPublished,
                [styles.onClicable]: Boolean(onClick)
            })}
            onClick={onClick}
        >
            {thumbnail && (
                <div className={styles.thumbnailWrap}>
                    <Image src={thumbnail} alt='' width={28} height={28} />
                </div>
            )}
            <div className={styles.contentWrap}>
                {children}
            </div>
        </div>
    );


    return (
        <div className={styles.container}>
            {wrapper ? wrapper(markup) : markup}
            {controls && (
                <div className={styles.controlsWrap}>
                    {controls}
                </div>
            )}
        </div>
    );
};

export default CourseNavigationLessonItem;