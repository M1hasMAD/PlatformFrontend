import { useEffect } from 'react';
import dayjs, { ConfigType } from 'dayjs';
import { useTranslation } from 'next-i18next';
import 'dayjs/locale/ru';
import 'dayjs/locale/en';

import utc from 'dayjs/plugin/utc';
import timezone from 'dayjs/plugin/timezone';

dayjs.extend(utc);
dayjs.extend(timezone);

export type DateType = ConfigType;

type UseDate = {
    getFormatedDateWithoutTimezone: (date: DateType) => string;
    getFormatedDateWithTimezone: (date: DateType, alias: string) => string;
    getFormatedDateISO: (date: DateType) => string;
    isDateInFuture: (date: string | DateType, zoneId: string) => boolean;
}

export const useDate = (): UseDate => {
    const { i18n } = useTranslation('common');

    useEffect(() => {
        dayjs.locale(i18n.language);
    }, [i18n]);

    const getFormatedDateWithoutTimezone = (date: DateType): string => {
        return dayjs(date).format('D MMM, YYYY HH:mm');
    };

    const getFormatedDateWithTimezone = (date: DateType, alias: string): string => {
        const formatedDate = getFormatedDateWithoutTimezone(date);

        return `${formatedDate} ${alias}`;
    };

    const getFormatedDateISO = (date: DateType): string => {
        return dayjs(date).format('YYYY-MM-DDTHH:mm:ss');
    };

    const isDateInFuture = (date: string | DateType, zoneId: string): boolean => {
        const now = dayjs();
        return dayjs(date).tz(zoneId).isBefore(now);
    };

    return {
        getFormatedDateWithoutTimezone,
        getFormatedDateWithTimezone,
        getFormatedDateISO,
        isDateInFuture
    };
};