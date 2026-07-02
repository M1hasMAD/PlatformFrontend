import React from 'react';
import Image from 'next/image';

import Text, { TEXT_VARIANTS, TEXT_COLORS } from '@/ui/Text';
import Heading from '@/ui/Heading';
import VideoPlayer from '@/ui/VideoPlayer';
import { useBrand } from '@/core/brand/BrandProvider';
import { useDate } from '@/core/dates';
import { useTranslation } from 'next-i18next';
import useIsInBrowserCheck from '@/utils/useIsInBrowserCheck';

import styles from './styles.module.css';

type Props = {
    url: string;
    date: string;
    timezoneId: string;
};

const Stream = ({ url, date, timezoneId }: Props) => {
    const {brand} = useBrand();
    const { t } = useTranslation('content');
    const { isDateInFuture } = useDate();
    const isInBrowser = useIsInBrowserCheck();
    const isStreamUnstarted = isDateInFuture(date, timezoneId);

    if (!isStreamUnstarted && isInBrowser) {
        return (
            <div className={styles.preview}>
                <Image src={`/${brand}/images/preview.svg`} alt={t('PREVIEW_TITLE_STREAM')} width={176} height={120} />

                <Heading level={4} className={styles.heading}>
                    {t('PREVIEW_TITLE_STREAM')}
                </Heading>
                <Text
                    variant={TEXT_VARIANTS.bodyBig}
                    color={TEXT_COLORS.secondary}
                >
                    {t('PREVIEW_SUBTITLE_STREAM')}
                </Text>
            </div>
        );
    }

    return <VideoPlayer url={url} />;
};

export default Stream;
