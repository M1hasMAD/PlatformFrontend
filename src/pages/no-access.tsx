import React from 'react';
import { useTranslation } from 'next-i18next';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';

import ErrorPage from '@/components/ErrorPage';

export const getStaticProps = async ({ locale }: { locale: string }) => {
    return {
        props: {
            ...(await serverSideTranslations(locale, ['error', 'common'])),
        },
    };
};

export default function Page() {
    const { t } = useTranslation('error');

    return <ErrorPage imageUrl='/images/no-access.png' heading={t('COURSE_NO_ACCESS_TITLE')} text={t('COURSE_NO_ACCESS_DESCRIPTION')} />;
}


