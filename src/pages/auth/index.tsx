import React, { ReactElement } from 'react';
import Head from 'next/head';
import { useTranslation } from 'next-i18next';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';

import AuthLayout from '@/layouts/AuthLayout';
import Auth from '@/components/Auth';

const PageAuth = () => {
    const { t } = useTranslation('common');

    return (
        <>
            <Head>
                <title>{t('PAGE_TITLE')}</title>
            </Head>
            <Auth />
        </>
    );
};

export const getStaticProps = async ({ locale }: { locale: string }) => {
    return {
        props: {
            ...(await serverSideTranslations(locale, ['common', 'auth'])),
        },
    };
};

PageAuth.getLayout = (page: ReactElement) => <AuthLayout>{page}</AuthLayout>;
export default PageAuth;
