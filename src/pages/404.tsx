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

    return <ErrorPage imageUrl='/images/not-found.png' heading={t('NOT_FOUND_TITLE')} text={t('NOT_FOUND_DESCRIPTION')} />;
}