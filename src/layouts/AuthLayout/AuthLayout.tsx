import React from 'react';
import { useTranslation } from 'next-i18next';
import { useMediaQuery } from 'react-responsive';

import Container from '@/ui/Container';
import GridItem from '@/ui/GridItem';
import GridContainer from '@/ui/GridContainer';
import Logo from '@/ui/Logo';
import Image from '@/ui/Image';
import useIsInBrowserCheck from '@/utils/useIsInBrowserCheck';
import ThemeSwitcher from '@/core/theme/ThemeSwitcher';
import { useBrand } from '@/core/brand/BrandProvider';
import { useTheme } from '@/core/theme/ThemeProvider';
import { THEMES } from '@/core/theme/themes';
import Footer from '../components/Footer';

import styles from './styles.module.css';

type Props = {
    children: React.ReactNode;
};

const AuthLayout = ({ children }: Props) => {
    const { t } = useTranslation('common');
    const isInBrowser = useIsInBrowserCheck();
    const isMobile = useMediaQuery({ query: '(max-width: 767px)' }); // @todo: move to custom hook
    const { brand } = useBrand();
    const { theme } = useTheme();

    if (!isInBrowser) {
        return null;
    }

    if (isMobile) {
        return (
            <div className={styles.authLayout}>
                <Container>
                    <GridContainer>
                        <GridItem span={12} className={styles.leftSide}>
                            <div className={styles.logoWrap}>
                                <Logo />
                                <ThemeSwitcher />
                            </div>
                            {children}
                            <Footer/>
                        </GridItem>
                    </GridContainer>
                </Container>
            </div>
        );
    }
    return (
        <div className={styles.authLayout}>
            <Container>
                <GridContainer>
                    <GridItem span={4} className={styles.leftSide}>
                        <div className={styles.logoWrap}>
                            <Logo />
                            <ThemeSwitcher />
                        </div>
                        {children}

                        <Footer/>
                    </GridItem>
                    <GridItem span={1} />
                    <GridItem span={7} className={styles.rightSide}>
                        <div className={styles.rightSideImageWrap}>
                            {theme === THEMES.light ? (
                                <Image
                                    src={`${brand}/images/authPreviewLight.png`}
                                    alt={'course-example'}
                                />
                            ) : (
                                <Image
                                    src={`${brand}/images/authPreviewDark.png`}
                                    alt={'course-example'}
                                />
                            )}
                        </div>
                    </GridItem>
                </GridContainer>
            </Container>
        </div>
    );
};

export default AuthLayout;
