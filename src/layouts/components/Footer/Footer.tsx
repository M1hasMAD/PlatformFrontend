import React from 'react';
import { useTranslation } from 'next-i18next';

import Text, { TEXT_COLORS, TEXT_VARIANTS } from '@/ui/Text';
import Socials from '@/layouts/components/Socials';
import GridContainer from '@/ui/GridContainer';
import GridItem from '@/ui/GridItem';

import styles from './styles.module.css';

const Footer = () => {
    const { t } = useTranslation('common');

    return (
        <GridContainer className={styles.footer}>
            <GridItem span={9}>
                <Text 
                    variant={TEXT_VARIANTS.subtitleSmall}
                    color={TEXT_COLORS.tertiary}
                >
                    {t('RIGHTS_RESERVED_TEXT')}
                </Text>
            </GridItem>
            <GridItem span={3} alignX="right" alignY="center">
                <Socials/>
            </GridItem>
        </GridContainer>
    );
};

export default Footer;
