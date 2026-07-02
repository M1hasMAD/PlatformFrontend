import React, { ReactElement } from 'react';
import Head from 'next/head';
import { useTranslation } from 'next-i18next';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';

import AuthLayout from '@/layouts/AuthLayout';
import Register from '@/components/Register';

const PageRegister = () => {
    const { t } = useTranslation('common');

    return (
        <>
            <Head>
                <title>{t('PAGE_TITLE')}</title>
            </Head>
            <Register />
        </>
    );
};

export const getStaticProps = async ({ locale }: { locale: string }) => {
    return {
        props: {
            ...(await serverSideTranslations(locale, ['common', 'register'])),
        },
    };
};

PageRegister.getLayout = (page: ReactElement) => <AuthLayout>{page}</AuthLayout>;
export default PageRegister;
