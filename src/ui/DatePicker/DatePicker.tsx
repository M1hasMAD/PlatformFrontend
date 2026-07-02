import React, { useState } from 'react';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { TimeClock } from '@mui/x-date-pickers/TimeClock';
import { StaticDatePicker } from '@mui/x-date-pickers';

import { DateType, useDate } from '@/core/dates';
import Text, { TEXT_VARIANTS, TEXT_COLORS } from '@/ui/Text';
import Tabs from '../Tabs';
import Icon from '../Icon';

import styles from './styles.module.css';

type Props = {
    defaultDate: DateType;
    onChangeDate: (value: DateType) => void;
};

const DatePicker = ({ defaultDate, onChangeDate }: Props) => {
    const [date, setDate] = useState<DateType>(defaultDate);
    const [activeIndex, setActiveIndex] = useState(0);

    const { getFormatedDateWithoutTimezone } = useDate();

    const handleChangeTab = (value: number) => {
        setActiveIndex(value);
    };
    const handleChangeDate = (value: DateType | null) => {
        if (value !== null) {
            onChangeDate(value);
            setDate(value);
        }
    };
    const handleChangeTime = (value: DateType | null) => {
        if (value !== null) {
            handleChangeDate(value);
            onChangeDate(value);
        }
    };

    const selectedDate = getFormatedDateWithoutTimezone(date);
    return (
        <LocalizationProvider dateAdapter={AdapterDayjs}>
            <Text
                variant={TEXT_VARIANTS.little}
                color={TEXT_COLORS.secondary}
                className={styles.text}
            >
                {selectedDate}
            </Text>
            <Tabs.TabContent activeIndex={activeIndex} index={0}>
                <StaticDatePicker
                    className={styles.staticDatePicker}
                    defaultValue={date}
                    onChange={handleChangeDate}
                    slotProps={{
                        toolbar: { hidden: true },
                        actionBar: { actions: [] },
                    }}
                />
            </Tabs.TabContent>
            <Tabs.TabContent activeIndex={activeIndex} index={1}>
                <TimeClock
                    defaultValue={date}
                    onChange={handleChangeTime}
                    ampm={false}
                />
            </Tabs.TabContent>
            <Tabs
                activeIndex={activeIndex}
                onChange={handleChangeTab}
                className={styles.tabs}
            >
                <Tabs.Tab index={0}>
                    <Icon name='datepicker' size='small' />
                </Tabs.Tab>
                <Tabs.Tab index={1}>
                    <Icon name='timeclock' size='small' />
                </Tabs.Tab>
            </Tabs>
        </LocalizationProvider>
    );
};

export default DatePicker;
