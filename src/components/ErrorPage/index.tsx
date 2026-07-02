import React from 'react';
import Image from 'next/image';
import { useBrand } from '@/core/brand/BrandProvider';
import Heading from '@/ui/Heading';
import Text, { TEXT_COLORS } from '@/ui/Text';
import useIsInBrowserCheck from '@/utils/useIsInBrowserCheck';

import styles from './styles.module.css';

const ErrorPage = ({ imageUrl, heading, text }: { imageUrl: string, heading: string, text: string }) => {
    const isInBrowser = useIsInBrowserCheck();
    const { brand } = useBrand();

    if (!isInBrowser) {
        return null;
    }

    return (
        <div className={styles.wrap}>
            <img src={`/${brand}${imageUrl}`} width={316} height={285} alt={''} />

            <Heading level={5} className={styles.title}>
                {heading}
            </Heading>

            <Text color={TEXT_COLORS.secondary} className={styles.description}>
                {text}
            </Text>
        </div>
    );
};

export default ErrorPage;