import React from 'react';
import { useTranslation } from 'next-i18next';
import Image from 'next/image';

import { useBrand } from '@/core/brand/BrandProvider';

// import { ReactComponent as WorkInProgress } from 'public/images/mobilePlug.svg';

import Logo from '@/ui/Logo';
import Heading from '@/ui/Heading';
import Text, { TEXT_COLORS, TEXT_VARIANTS } from '@/ui/Text';
import Socials from '../Socials';

import styles from './styles.module.css';

const MobilePlug = () => {
    const {brand} = useBrand();
    const { t } = useTranslation('common');

    return (
        <div className={styles.mobilePlug}>
            <Logo className={styles.logo} />

            <div className={styles.mobileWorkInProgress}>
                <Image src={`/${brand}/images/mobilePlug.svg`} width={317} height={217} alt={t('MOBILE_WORK_IN_PROGRESS_TITLE')} />

                <Heading level={5} className={styles.title}>
                    {t('MOBILE_WORK_IN_PROGRESS_TITLE')}
                </Heading>

                <Text
                    color={TEXT_COLORS.secondary}
                    className={styles.description}
                >
                    {t('MOBILE_WORK_IN_PROGRESS_SUBSCRIPTION')}
                </Text>
            </div>

            <div className={styles.footer}>
                <Socials/>
                <Text
                    variant={TEXT_VARIANTS.subtitleSmall}
                    color={TEXT_COLORS.tertiary}
                >
                    {t('RIGHTS_RESERVED_TEXT')}
                </Text>
            </div>
        </div>
    );
};

export default MobilePlug;
