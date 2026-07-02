import React from 'react';
import { useTranslation } from 'next-i18next';
import { GetServerSideProps } from 'next';

import Heading from '@/ui/Heading';


const PageHome = () => {
    const { t } = useTranslation('common');

    return (
        <>
            <Heading level={2}>{t('GREETING')}</Heading>
        </>
    );
};

export const getServerSideProps: GetServerSideProps = async () => {
    return {
        redirect: {
            permanent: false,
            destination: '/courses'
        }
    };
};

export default PageHome;
