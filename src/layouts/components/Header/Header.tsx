import React, { useContext, useEffect, useState } from 'react';
import { useMediaQuery } from 'react-responsive';

import CurrentUserChip from '@/models/currentUser/CurrentUserChip';
import Logo from '@/ui/Logo';
import GridContainer from '@/ui/GridContainer';
import GridItem from '@/ui/GridItem';
import ThemeSwitcher from '@/core/theme/ThemeSwitcher';
import CurrentUserLogoutBtn from '@/models/currentUser/CurrentUserLogoutBtn';
import Icon from '@/ui/Icon';
import BurgerMenu from '../BurgerMenu';
import MenuContext from '@/core/MenuContext';

import styles from './styles.module.css';
import { useRouter } from 'next/router';
import Avatar from '@/ui/Avatar';
import { useUserContext } from '@/models/currentUser/CurrentUserProvider';

type Props = {
    navigaton?: React.ReactNode;
};

const Header = ({ navigaton }: Props) => {
    const isMobile = useMediaQuery({ query: '(max-width: 767px)' });
    const { name, avatarUrl } = useUserContext();
    const { query } = useRouter();
    const isLessonPage = query?.course && query?.lesson;

    const { isOpen, toggleMenu } = useContext(MenuContext);
    const handleOpenMenu = () => toggleMenu();

    if (isMobile) {
        return (
            <>
                <BurgerMenu onClose={toggleMenu} isOpen={isOpen} />
                <GridContainer className={styles.header}>
                    <GridItem span={3} alignY="center" className={styles.headerLogoWrap}>
                        <Logo />
                        <ThemeSwitcher />
                    </GridItem>
                    {navigaton}
                    <GridItem span={9} alignX="right" alignY="center" className={styles.headerUserWrap}>
                        {isLessonPage ? (
                            <div onClick={handleOpenMenu}>
                                <Icon name='bars' size='large' className={styles.bars} />
                            </div>
                        ) : (
                            <>
                                <Avatar src={avatarUrl || undefined} name={name || ''} />
                                <CurrentUserLogoutBtn size='small' />
                            </>
                        )}

                    </GridItem>
                </GridContainer>
            </>
        );
    }
    return (
        <GridContainer className={styles.header}>
            <GridItem span={3} alignY="center" className={styles.headerLogoWrap}>
                <Logo />
                <ThemeSwitcher />
            </GridItem>
            <GridItem span={6}>
                {navigaton}
            </GridItem>
            <GridItem span={3} alignX="right" alignY="center" className={styles.headerUserWrap}>
                <CurrentUserChip />
                <CurrentUserLogoutBtn />
            </GridItem>
        </GridContainer>
    );
};

export default Header; 
