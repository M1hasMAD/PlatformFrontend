import React, { useEffect, useState } from 'react';
import dayjs from 'dayjs';
import Image from 'next/image';

import DatePicker from '@/ui/DatePicker/DatePicker';
import InputAutosize from '@/ui/InputAutosize';
import { DateType, TIMEZONES, useDate } from '@/core/dates';
import GridContainer from '@/ui/GridContainer';
import GridItem from '@/ui/GridItem';
import { Timezone } from '../liveStreamTool';
import Text, { TEXT_VARIANTS, TEXT_COLORS } from '@/ui/Text';
import Button, { BUTTON_VARIANTS, BUTTON_SIZES } from '@/ui/Button';
import Popover from '@/ui/Popover';
import Select from '@/ui/Select';
import Paper from '@/ui/Paper';
import VideoPlayer from '@/ui/VideoPlayer';

import styles from './styles.module.css';
import classNames from 'classnames';

type Props = {
    titleDefault: string;
    urlDefault: string;
    dateDefault: string;
    timezoneDefault: Timezone;
    onChangeTitle: (value: string) => void;
    onChangeUrl: (value: string) => void;
    onChangeDate: (value: string) => void;
    onChangeTimezone: (timezone: Timezone) => void;
};

const LiveStream = ({
    titleDefault,
    urlDefault,
    dateDefault,
    timezoneDefault,
    onChangeTitle,
    onChangeUrl,
    onChangeDate,
    onChangeTimezone,
}: Props) => {
    const { getFormatedDateISO, getFormatedDateWithTimezone } = useDate();

    const [popoverAnchorEl, setPopoverAnchorEl] = useState<HTMLElement | null>(
        null
    );
    const [title, setTitle] = useState('');
    const [url, setUrl] = useState('');
    const [date, setDate] = useState('');
    const [timezone, setTimezone] = useState<Timezone>({
        zoneId: '',
        alias: '',
    });

    useEffect(() => {
        if (title !== titleDefault) {
            setTitle(titleDefault);
        }
        if (url !== urlDefault) {
            setUrl(urlDefault);
        }
        if (date !== dateDefault) {
            setDate(dateDefault);
        }
        if (timezone.zoneId !== timezoneDefault.zoneId) {
            setTimezone(timezoneDefault);
        }
    }, []);

    const handleDatePickerOpen = (e: React.MouseEvent<HTMLElement>) => {
        setPopoverAnchorEl(e.currentTarget);
    };

    const handleDatePickerClose = () => {
        setPopoverAnchorEl(null);
    };

    const handleChangeTitle = (value: string) => {
        onChangeTitle(value);
        setTitle(value);
    };

    const handleChangeUrl = (value: string) => {
        onChangeUrl(value);
        setUrl(value);
    };

    const handleChangeDate = (value: DateType) => {
        onChangeDate(getFormatedDateISO(value));
        setDate(getFormatedDateISO(value));
    };

    const handleChangeTimezone = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const timezone = {
            zoneId: e.target.value,
            alias: e.target.options[e.target.selectedIndex].text,
        };
        setTimezone(timezone);
        onChangeTimezone(timezone);
    };

    const selectedDate =
        date && timezone.alias
            ? getFormatedDateWithTimezone(date, timezone.alias)
            : '';

    return (
        <div className={styles.liveStream}>
            <VideoPlayer url={url} />

            <Paper className={styles.paper}>
                <GridContainer className={styles.streamInputs}>
                    <GridItem span={8} className={styles.row}>
                        <Image alt="player" width="32" height="32" src="/icons/player.svg" />

                        <div className={classNames(styles.column, styles.gap)}>
                            <InputAutosize
                                value={title}
                                onChange={handleChangeTitle}
                                variant={TEXT_VARIANTS.bodyMedium}
                                placeholder="Enter stream title"
                            />
                            <InputAutosize
                                value={url}
                                onChange={handleChangeUrl}
                                variant={TEXT_VARIANTS.bodyBig}
                                placeholder="Enter youtube link here..."
                            />
                        </div>
                    </GridItem>
                    <GridItem span={4} alignX="right" className={styles.column}>
                        <div className={styles.row}>
                            <Select
                                value={timezone.zoneId}
                                defaultLabel="Locale"
                                onChange={handleChangeTimezone}
                                options={TIMEZONES}
                                className={styles.select}
                                labelName="alias"
                                valueName="zoneId"
                            />
                            <Button
                                text="Date"
                                onClick={handleDatePickerOpen}
                                variant={BUTTON_VARIANTS.secondary}
                                size={BUTTON_SIZES.small}
                                className={styles.button}
                            />
                        </div>

                        <Text
                            variant={TEXT_VARIANTS.little}
                            color={TEXT_COLORS.secondary}
                            className={styles.text}
                        >
                            {selectedDate}
                        </Text>
                    </GridItem>
                </GridContainer>
            </Paper>
            <Popover
                isOpen={Boolean(popoverAnchorEl)}
                anchorEl={popoverAnchorEl}
                onClose={handleDatePickerClose}
                anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
                transformOrigin={{ vertical: 'top', horizontal: 'right' }}
            >
                <DatePicker
                    defaultDate={dayjs(date)}
                    onChangeDate={handleChangeDate}
                />
            </Popover>
        </div>
    );
};
export default LiveStream;
