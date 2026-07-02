import React, { useContext, useEffect, useState } from 'react';
import { useMediaQuery } from 'react-responsive';

import Header from '@/layouts/components/Header';
import Footer from '@/layouts/components/Footer';
import Container from '@/ui/Container';
import useIsInBrowserCheck from '@/utils/useIsInBrowserCheck';

import styles from './styles.module.css';
import { MenuProvider } from '@/core/MenuContext';
import FireworksProvider from '@/core/FireworksContext';

type Props = {
    children: React.ReactNode;
}
const MainLayout = ({ children }: Props) => {
    const isInBrowser = useIsInBrowserCheck();

    if (!isInBrowser) {
        return null;
    }

    return (
        <MenuProvider>
            <FireworksProvider>
                <Container className={styles.container}>
                    <Header />
                    <div className={styles.contentBox}>
                        {children}
                    </div>
                    <Footer />
                </Container>
            </FireworksProvider>
        </MenuProvider>
    );
};

export default MainLayout;