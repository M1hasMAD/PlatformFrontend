import React, { useEffect } from 'react';
import GridContainer from '@/ui/GridContainer';
import GridItem from '@/ui/GridItem';
import Icon from '@/ui/Icon';
import Logo from '@/ui/Logo';
import Container from '@/ui/Container';
import ThemeSwitcher from '@/core/theme/ThemeSwitcher';
import CurrentUserLogoutBtn from '@/models/currentUser/CurrentUserLogoutBtn';
import { useUserContext } from '@/models/currentUser/CurrentUserProvider';
import Avatar from '@/ui/Avatar';
import { CourseNavigationModel } from '@/models/course/CourseNavigation/CourseNavigationModel';

import classNames from 'classnames';
import styles from './styles.module.css';

type Props = {
    onClose: () => void;
    isOpen: boolean;
}
const BurgerMenu = ({ onClose, isOpen }: Props) => {
    const { name, avatarUrl } = useUserContext();

    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'auto';
        }

        return () => {
            document.body.style.overflow = 'auto';
        };
    }, [isOpen]);

    if (!name) {
        return null;
    }

    return (
        <Container className={classNames(styles.container, { [styles.closedModal]: !isOpen })}>
            <GridContainer className={styles.header}>
                <GridItem span={3} alignY='center' className={styles.headerLogoWrap}>
                    <Logo />
                    <ThemeSwitcher />
                </GridItem>

                <GridItem span={9} alignX='right' alignY='center' className={styles.headerUserWrap}>
                    <Avatar src={avatarUrl || undefined} name={name} />
                    <CurrentUserLogoutBtn size='small' />
                    <div className={styles.close} onClick={onClose}>
                        <Icon name='bars' size='large' className={styles.bars} />
                    </div>

                </GridItem>
            </GridContainer>
            <div className={styles.contentBox}>
                <CourseNavigationModel />
            </div>
        </Container>
    );
};

export default BurgerMenu;