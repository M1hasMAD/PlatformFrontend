import React, { useState } from 'react';
import { useMediaQuery } from 'react-responsive';

import GridContainer from '@/ui/GridContainer';
import GridItem from '@/ui/GridItem';
import Text, { TEXT_COLORS, TEXT_VARIANTS } from '@/ui/Text';
import ModalNavigation from '@/components/ModalNavigation';
import Icon from '@/ui/Icon';

import styles from './styles.module.css';
import classNames from 'classnames';

type Props = {
    header: React.ReactNode;
    tabs?: React.ReactNode;
    navigation: React.ReactNode | null;
    children: React.ReactNode;
    controls?: React.ReactNode;
    navigationTitle: string;
};

const LessonLayout = ({ navigationTitle, tabs, header, navigation, children, controls }: Props) => {
    const [isOpen, setIsOpen] = useState(false);
    const isMobile = useMediaQuery({ query: '(max-width: 767px)' });

    const onClose = () => setIsOpen(false);
    const onOpen = () => setIsOpen(true);

    if (isMobile) {
        return (
            <GridContainer className={styles.lessonLayout}>
                <GridItem span={11} alignX={'center'}>{header}</GridItem>
                {tabs && <GridItem span={12} className={styles.tabsWrap}>{tabs}</GridItem>}
                <GridItem span={12} className={styles.contentWrap}>
                    {children}
                    <div className={styles.controlsWrap}>{controls}</div>
                </GridItem>
            </GridContainer>
        );
    }
    return (
        <>
            <ModalNavigation isOpen={isOpen} onClose={onClose}>{navigation}</ModalNavigation>
            <GridContainer className={classNames(styles.lessonLayout, styles.customGridGap)}>
                <GridItem span={12}>{header}</GridItem>
                <GridItem span={9} className={classNames(styles.tabsWrap, styles.tabsMenuStickyPaper)}>{tabs}</GridItem>
                <GridItem onClick={onOpen} span={3} className={classNames(styles.tabsWrap, styles.navigationTitleWrap, styles.tabsMenuStickyPaper)}>
                    <Text variant={TEXT_VARIANTS.small} color={TEXT_COLORS.inherit}>{navigationTitle}</Text>
                    <Icon name='bars' size='extraSmall' className={styles.bars} />
                </GridItem>
                <GridItem span={12} className={styles.contentWrap}>
                    {children}
                    <div className={styles.controlsWrap}>{controls}</div>
                </GridItem>
            </GridContainer>
        </>
    );
};

export default LessonLayout;