import React from 'react';
import Image from 'next/image';

import Text, { TEXT_VARIANTS, TEXT_COLORS } from '@/ui/Text';
import Paper from '@/ui/Paper';
import { useDate } from '@/core/dates';
import Stream from './Stream';

import styles from './styles.module.css';

type Props = {
    url: string;
    title: string;
    date: string;
    timezoneId: string;
    timezoneAlias: string;
};

const BlockLiveStream = ({ url, title, date, timezoneId, timezoneAlias }: Props) => {
    const { getFormatedDateWithTimezone } = useDate();

    const streamStartDate = getFormatedDateWithTimezone(date, timezoneAlias);
    return (
        <div className={styles.liveStream}>
            <Stream url={url} date={date} timezoneId={timezoneId}/>
            <Paper className={styles.paper}>
                <div className={styles.title}>
                    <Image alt="player" width="32" height="32" src="/icons/player.svg" />
                    <Text
                        variant={TEXT_VARIANTS.bodyBig}
                        color={TEXT_COLORS.secondary}
                        className={styles.text}
                    >
                        {title}
                    </Text>
                </div>

                <div className={styles.timeBlock}>
                    <Text
                        variant={TEXT_VARIANTS.bodyMedium}
                        color={TEXT_COLORS.secondary}
                    >
                        {streamStartDate}
                    </Text>
                </div>
            </Paper>
        </div>
    );
};

export default BlockLiveStream;
