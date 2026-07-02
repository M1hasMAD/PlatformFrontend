import React, { useState } from 'react';

import Head from 'next/head';
import { NextPage } from 'next';
import type { AppProps } from 'next/app';
import { appWithTranslation } from 'next-i18next';
import { Roboto } from 'next/font/google';

import CurrentUserProvider from '@/models/currentUser/CurrentUserProvider';
import AppStateProvider from '@/core/AppStateProvider';
import MainLayout from '@/layouts/MainLayout';
import BrandProvider from '@/core/brand/BrandProvider';
import NotificationProvider from '@/core/notification/NotificationProvider';
import ThemeProvider from '@/core/theme/ThemeProvider';
import useAmlitude from '@/lib/amplitude/useAmplitude';

import { useBrand } from '@/core/brand/BrandProvider';

import(`../styles/${process.env.NEXT_PUBLIC_BRAND_ALIAS}-vars.css`);
import '@/styles/global.css';


import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { queryConfig } from '@/core/reactQuery/config';

const roboto = Roboto({
    weight: ['300', '400', '500', '700', '900'],
    subsets: ['latin', 'cyrillic'],
});

type NextPageWithLayoutType<P = object, IP = P> = NextPage<P, IP> & {
    getLayout?: (page: React.ReactElement) => React.ReactNode;
};

type AppPropsWithLayout = AppProps & {
    Component: NextPageWithLayoutType;
};

const App = ({ Component, pageProps }: AppPropsWithLayout) => {
    useAmlitude();
    const { brand } = useBrand();
    const getLayout =
        Component.getLayout ||
        ((page: React.ReactElement) => <MainLayout>{page}</MainLayout>);

    const [client] = useState(
        new QueryClient(queryConfig)
    );

    return (
        <main className={roboto.className}>
            <Head>
                <link rel="apple-touch-icon" sizes="180x180" href={`${brand}/favicon/apple-touch-icon.png`} />
                <link rel="icon" type="image/png" sizes="32x32" href={`${brand}/favicon/favicon-32x32.png`} />
                <link rel="icon" type="image/png" sizes="16x16" href={`${brand}/favicon/favicon-16x16.png`} />

                <meta name="viewport" content="initial-scale=1, width=device-width" />
            </Head>
            <QueryClientProvider client={client}>
                <BrandProvider>
                    <ThemeProvider>
                        <CurrentUserProvider>
                            <AppStateProvider>
                                <NotificationProvider>
                                    {getLayout(
                                        <Component {...pageProps} />
                                    )}
                                    <ReactQueryDevtools initialIsOpen={true} />
                                </NotificationProvider>
                            </AppStateProvider>
                        </CurrentUserProvider>
                    </ThemeProvider>
                </BrandProvider>
            </QueryClientProvider>
        </main>
    );
};

export default appWithTranslation(App);
