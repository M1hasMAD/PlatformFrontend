/* eslint-disable @next/next/no-img-element */
import React from 'react';
import classNames from 'classnames';

import { useBrand, BRANDS } from '@/core/brand/BrandProvider';
import Heading from '@/ui/Heading';
import Text from '@/ui/Text';

import styles from './styles.module.css';

type Props = {
    title: string;
    description: string;
    image?: string;
};

const Teaser = ({ title, description, image }: Props) => {
    const {brand} = useBrand();
    const isFaang = brand === BRANDS.faang;

    return (
        <div className={classNames(styles.teaser, {[styles['faang']]: isFaang})}>
            <div className={classNames(styles.teaserContent, {[styles['faang']]: isFaang})}>
                <Heading level={2}>{title}</Heading>
                <Text color='inherit'>{description}</Text>
            </div>
            {image && <img src={image} className={styles.thumbnail} />}
        </div>
    );
};

export default Teaser;